"""Per-site active interval consumers. No timers, disk writes or HA callbacks here."""

from dataclasses import dataclass, field
from datetime import UTC, datetime, timedelta

from ..domain.intervals import compatible
from ..execution.settings import token_for
from ..formulas import Unknown, Value
from ..scheduling import Change, Pending, ScheduleEngine
from . import preferences as prefs


def aware(at):
    return at if at.tzinfo else at.replace(tzinfo=UTC)


@dataclass(slots=True)
class Forecast:
    definition: object
    value: object
    change: Change | Pending | None
    deadline: datetime | None


class Minute:
    """Build a new active set, sharing a clock result across identical projections."""

    def __init__(self, at, previous=None, *, resume=False, budget=24):
        at = aware(at)
        self.zone = at.tzinfo
        self.at = at.astimezone(UTC)
        self.deadline = None
        self.entries = {}
        self.evaluations = 0
        self.checks = 0
        self._values = {}
        self._previous = (
            previous.entries
            if previous and self.zone == previous.zone and self.at >= previous.at
            else {}
        )
        self._budget = budget
        self._resume = resume
        self._remaining = 24000

    def due(self, at):
        now = aware(at)
        utc = now.astimezone(UTC)
        return (
            now.tzinfo != self.zone
            or utc < self.at
            or self.deadline is not None
            and utc >= self.deadline
        )

    def read(self, name, definition, limits=None):
        key = (name, limits)
        if key in self.entries:
            return self.entries[key]
        self.checks += 1
        entry = self._previous.get(key)
        if (
            not entry
            or entry.definition != definition
            or entry.deadline is not None
            and entry.deadline <= self.at
        ):
            engine = ScheduleEngine(definition.program, self.zone)
            if name not in self._values:
                # An unprojected forecast is exact at its boundary. Late callbacks
                # still resolve the actual instant rather than replaying edges.
                exact = (
                    limits is None
                    and entry
                    and entry.definition == definition
                    and isinstance(entry.change, Change)
                    and entry.change.at == self.at
                )
                self._values[name] = (
                    entry.change.value if exact else engine.value_at(self.at)
                )
                self.evaluations += 1
            project = (lambda x: limits.restore(x, None)) if limits else None
            raw = self._values[name]
            value = project(raw) if project else raw
            budget = max(1, min(self._budget, self._remaining))
            self._remaining -= budget
            if (
                self._resume
                and entry
                and entry.definition == definition
                and entry.value == value
                and isinstance(entry.change, Pending)
            ):
                change = entry.change.resume(budget=budget)
                if isinstance(change, Change) and change.at <= self.at:
                    change = engine.next_change(self.at, project=project, budget=budget)
            else:
                change = engine.next_change(self.at, project=project, budget=budget)
            deadline = None
            if isinstance(change, Change):
                deadline = change.at
            elif isinstance(change, Pending):
                deadline = self.at.replace(second=0, microsecond=0) + timedelta(
                    minutes=1
                )
            entry = Forecast(definition, value, change, deadline)
        self.entries[key] = entry
        if entry.deadline is not None and (
            self.deadline is None or entry.deadline < self.deadline
        ):
            self.deadline = entry.deadline
        return entry

    def finish(self):
        self._previous = {}
        self._values = {}


@dataclass
class Inputs:
    clock: Minute
    types: dict
    definitions: dict
    options: dict = field(default_factory=dict)
    destinations: dict = field(default_factory=dict)
    values: dict = field(default_factory=dict)
    blocked: dict = field(default_factory=dict)
    schedules: dict = field(default_factory=dict)
    conflicts: set = field(default_factory=set)
    resolved: dict = field(default_factory=dict)
    origins: dict = field(default_factory=dict)


def output(row, kind, definitions, clock, limits):
    """Used by execution, inactive reads and explicit removal at the instant of the action."""
    name = row["schedule_id"]
    value = row["value"]
    summary = {"active": name is not None}
    if name is not None:
        definition = definitions[name]
        fits = compatible(definition.type, kind)
        summary.update(id=name, compatible=fits, next_change=None, next_value=None)
        if fits and limits is not None:
            forecast = clock.read(
                name, definition, limits if kind.primitive == "number" else None
            )
            value = forecast.value
            if isinstance(change := forecast.change, Change):
                summary.update(
                    next_change=change.at.astimezone(clock.zone).isoformat(),
                    next_value=change.value,
                )
    if kind.primitive == "number" and limits is not None:
        value = limits.restore(value, None)
    return value, summary


def calculate(session, cfg, at, observations, *, seed=False, tick=False):
    previous = getattr(session, "inputs", None)
    model = session.model
    p = model.program
    clock = Minute(at, previous.clock if previous else None, resume=tick)
    types = prefs.effective_types(model, cfg)
    definitions = dict(model.schedules)
    for name, item in cfg["schedules"].items():
        if previous and session.document["settings"]["schedules"].get(name) == item:
            definitions[name] = previous.definitions[name]
        else:
            definitions[name] = prefs.validated(item["definition"])[0]
    result = Inputs(clock, types, definitions)
    result.options = {
        k: cfg["options"][token_for(k)]
        for k in model.settings
        if p.fields[k].editable_options
    }
    for name, key in p.schedule_inputs.items():
        result.resolved[key] = Value(clock.read(name, definitions[name]).value)

    # Evaluate selector dependencies against the same private inputs as this turn.
    # The reducer receives only the final set of resolved graph inputs.
    snapshot = session.state.snapshot if previous else None
    memo = session.reducer.readings(observations, snapshot)
    # Follow only selector reads that actually contributed a forwarded option.
    sources = {}

    def read(key):
        if key in result.resolved:
            return result.resolved[key]
        if key in memo:
            return memo[key]
        if key in p.bindings:
            used = {}

            def track(dep):
                value = read(dep)
                used.update(sources.get(dep, {}))
                return value

            outcome = p.bindings[key].compute(track)
            if isinstance(outcome, Value):
                sources[key] = {k: v for k, v in used.items() if v == outcome.value}
        elif key in p.fields and "const" in p.fields[key].spec:
            raw = p.fields[key].spec["const"]
            outcome = Value(raw) if raw is not None else Unknown()
        elif snapshot is not None:
            outcome = snapshot[key]
        elif key in p.problems.values():
            outcome = Value(False)
        else:
            outcome = Unknown()
        memo[key] = outcome
        return outcome

    for key, binding in model.settings.items():
        if binding.schedulable:
            result.schedules[key] = {"active": False}
        dest = binding.resolve(read)
        if dest is None:
            result.blocked[key] = result.resolved[key] = Unknown("unresolved selector")
            continue
        result.destinations[key] = dest
        kind = types[key]
        origins = {
            name: value
            for selector, _ in dest.memory
            if selector not in result.options
            for name, value in sources.get(selector, {}).items()
        }
        if origins:
            result.origins[key] = origins
        row = prefs.record(cfg, binding, dest, create=seed, origins=origins)
        if not kind.accepts(row["value"]):
            row = {**row, "value": kind.options[0]}
        limits = session.controls.common(key, kind)
        value, summary = output(row, kind, definitions, clock, limits)
        if binding.schedulable:
            result.schedules[key] = summary
        if limits is None:
            result.conflicts.add(key)
            result.blocked[key] = result.resolved[key] = Unknown("incompatible limits")
        else:
            result.values[key] = value
            result.resolved[key] = Value(value)
            if key in result.options:
                sources[key] = {token_for(key): value}
    clock.finish()
    if seed:
        prefs.sync_snapshots(model, cfg)
    return result
