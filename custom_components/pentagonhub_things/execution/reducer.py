"""Decide one batch atomically without executing it or owning the current state."""

from __future__ import annotations

from collections import defaultdict
from collections.abc import Mapping
from dataclasses import dataclass, field
from types import MappingProxyType

from ..formulas import Absent, Error, Unknown, Value
from ..formulas.values import freeze
from ..reactive import ChangeSet, ReactiveState
from ..domain.contracts import FieldKey
from ..domain.fields import EndpointField
from ..domain.fields import READABLE
from ..domain.types import number
from .capabilities import supports


@dataclass(frozen=True, slots=True)
class Event:
    resolved: Mapping[FieldKey, object] = field(default_factory=dict, kw_only=True)
    writes: Mapping[FieldKey, object] = field(default_factory=dict)
    observations: Mapping[EndpointField, object] = field(default_factory=dict)
    rejected: Mapping[FieldKey, int] = field(default_factory=dict)
    retry: frozenset[FieldKey] = frozenset()
    blocked: Mapping[FieldKey, Unknown | Error] = field(default_factory=dict)
    stale_confirmations: frozenset[EndpointField] = frozenset()
    limits: Mapping[str, Mapping] = field(default_factory=dict)
    limits_changed: frozenset[str] = frozenset()
    dispatched: Mapping[EndpointField, int] = field(default_factory=dict)
    correlated_echoes: Mapping[EndpointField, int] = field(default_factory=dict)

    def __post_init__(self):
        for name in (
            "writes",
            "observations",
            "rejected",
            "blocked",
            "dispatched",
            "limits",
            "correlated_echoes",
            "resolved",
        ):
            object.__setattr__(self, name, freeze(getattr(self, name)))
        object.__setattr__(self, "limits_changed", frozenset(self.limits_changed))
        object.__setattr__(self, "retry", frozenset(self.retry))
        object.__setattr__(
            self, "stale_confirmations", frozenset(self.stale_confirmations)
        )


@dataclass(frozen=True, slots=True)
class Send:
    key: FieldKey
    address: EndpointField
    target: Value
    revision: int


@dataclass(frozen=True, slots=True)
class RuntimeState:
    snapshot: ReactiveState[FieldKey]
    revision: int = 0
    pending: Mapping[FieldKey, Send] = field(default_factory=dict)
    failed: Mapping[FieldKey, Send] = field(default_factory=dict)
    unsupported: frozenset[FieldKey] = frozenset()

    def __post_init__(self):
        for name in ("pending", "failed"):
            object.__setattr__(self, name, MappingProxyType(dict(getattr(self, name))))


@dataclass(frozen=True, slots=True)
class Transition:
    state: RuntimeState
    changes: ChangeSet[FieldKey]
    effects: tuple[Send, ...]


def _reading(address, value):
    if isinstance(value, (Unknown, Error, Absent)):
        return value
    if isinstance(value, Value):
        value = value.value
    if value is None:
        return Unknown()
    domain = address.entity_id.split(".")[0]
    primitive = (
        "boolean" if address.field == "available" else READABLE[domain][address.field]
    )
    valid = {
        "boolean": type(value) is bool,
        "number": number(value),
        "enum": isinstance(value, str),
    }
    return Value(value) if valid[primitive] else Unknown("invalid observation")


def matches(actual, target):
    """Numerically identical samples can have different JSON number representations."""
    if (
        isinstance(actual, Value)
        and isinstance(target, Value)
        and number(actual.value)
        and number(target.value)
    ):
        return actual.value == target.value
    return actual == target


class Reducer:
    """Reusable decisions for one compiled definition. All live data is caller-owned."""

    def __init__(self, model, policies, *, retain_command_on_outage=False):
        self.policies = policies
        self.model = model
        self.retain_command_on_outage = retain_command_on_outage
        by_entity = defaultdict(list)
        for address in model.observations:
            by_entity[address.entity_id].append(address)
        self._by_entity = {k: tuple(v) for k, v in by_entity.items()}
        on_availability = defaultdict(list)
        self._confirmation = {}
        self._commands_by_entity = defaultdict(list)
        self._order = {}
        self._policy_inputs = defaultdict(list)
        for key, binding in policies.mismatch.items():
            for dep in binding.dependencies:
                self._policy_inputs[dep].append(key)
        for i, (key, route) in enumerate(model.routes.items()):
            on_availability[route.available].append(key)
            self._confirmation[route.address] = key
            self._commands_by_entity[route.address.entity_id].append(key)
            self._order[key] = i
        self._on_availability = {k: tuple(v) for k, v in on_availability.items()}

    def _affected_commands(self, changes, event):
        keys = set(event.retry).union(event.rejected)
        for entity in event.limits_changed:
            keys.update(self._commands_by_entity.get(entity, ()))
        for changed in changes.changed:
            if changed in self.model.routes:
                keys.add(changed)
            keys.update(self._on_availability.get(changed, ()))
            keys.update(self._policy_inputs.get(changed, ()))
        for address in event.observations:
            if address in self._confirmation:
                keys.add(self._confirmation[address])
        return sorted(keys, key=self._order.__getitem__)

    def readings(self, observations, base=None):
        return self._inputs(Event(observations=observations), base)

    def _inputs(self, event, base=None):
        edits = {}
        if event.resolved:
            inputs = set(self.model.schedule_inputs.values())
            for key, outcome in event.resolved.items():
                if (
                    key not in self.model.initial and key not in inputs
                ) or not isinstance(outcome, (Unknown, Error, Value)):
                    raise ValueError(f"Invalid resolved input: {key}")
                edits[key] = outcome
        for key, value in event.writes.items():
            if key not in self.model.initial:
                raise ValueError(f"Not a setting: {key}")
            if not self.model.fields[key].type.accepts(value):
                raise ValueError(f"Invalid setting: {key}")
            edits[key] = Value(value)
        for key, issue in event.blocked.items():
            if (
                key not in self.model.initial
                or not isinstance(issue, (Error, Unknown))
                or key in edits
            ):
                raise ValueError("Invalid blocked setting")
            edits[key] = issue
        touched = set()
        for address, value in event.observations.items():
            if address not in self.model.observations:
                raise ValueError(f"Unknown endpoint field: {address}")
            entity, field = address
            touched.add(entity)
            address = EndpointField(entity, field)
            reading = _reading(address, value)
            for key in self.model.observations[address]:
                edits[key] = reading
        # An explicit outage invalidates even cached readings in other fields.
        for entity in touched:
            ready = self.model.observations[EndpointField(entity, "available")][0]
            status = edits.get(ready, base[ready] if base is not None else None)
            if status == Value(False) or (ready in edits and status != Value(True)):
                for address in self._by_entity[entity]:
                    if address.field != "available":
                        for key in self.model.observations[address]:
                            edits[key] = Unknown("unavailable")
        return edits

    def initialize(
        self, *, saved=None, observations=None, blocked=None, resolved=None
    ) -> RuntimeState:
        """Build an initial snapshot. Initialization alone never dispatches or plans I/O."""
        inputs = dict(self.model.initial)
        inputs.update({k: Value(False) for k in self.model.problems.values()})
        for keys in self.model.observations.values():
            for key in keys:
                inputs[key] = Unknown("not observed")
        inputs.update(
            self._inputs(
                Event(
                    writes=saved or {},
                    resolved=resolved or {},
                    observations=observations or {},
                    blocked=blocked or {},
                )
            )
        )
        return RuntimeState(self.model.graph.initialize(inputs))

    def reduce(self, base: RuntimeState, event: Event) -> Transition:
        unknown = (event.retry | event.rejected.keys()) - self.model.routes.keys()
        if unknown:
            raise ValueError(f"Unknown command keys: {unknown!r}")
        edits = self._inputs(event, base.snapshot)
        snapshot, changes = self.model.graph.update(base.snapshot, edits)
        pending = dict(base.pending)
        failed = dict(base.failed)
        effects = []
        revision = base.revision
        affected = self._affected_commands(changes, event)
        unsupported = set(base.unsupported)
        for key in affected:
            route = self.model.routes[key]
            target = snapshot[key]
            current = pending.get(key)
            address = route.address
            was_blocked = key in unsupported
            unsupported.discard(key)
            if isinstance(target, Value) and not supports(
                event.limits.get(address.entity_id, {}), address.field, target.value
            ):
                unsupported.add(key)
                pending.pop(key, None)
                failed.pop(key, None)
                continue
            if not isinstance(target, Value):
                pending.pop(key, None)
                failed.pop(key, None)
                continue
            if snapshot[route.available] != Value(True):
                if self.retain_command_on_outage:
                    # Only a send that reached the dispatcher owns a confirmation deadline.
                    if (
                        current is not None
                        and event.dispatched.get(address) == current.revision
                        and matches(current.target, target)
                    ):
                        if event.rejected.get(key) == current.revision:
                            failed[key] = pending.pop(key)
                        continue
                    if key in failed and matches(failed[key].target, target):
                        continue
                pending.pop(key, None)
                failed.pop(key, None)
                continue
            # An outstanding opposite send may still arrive after the observation.
            superseding = current is not None and not matches(current.target, target)
            # A cached reading can avoid a new send. It cannot confirm pending work.
            fresh = (
                route.address in event.observations
                and route.address not in event.stale_confirmations
            )
            if (
                not superseding
                and (fresh or (current is None and key not in failed))
                and matches(snapshot[route.confirmation], target)
            ):
                pending.pop(key, None)
                failed.pop(key, None)
                continue
            if current and event.rejected.get(key) == current.revision:
                failed[key] = pending.pop(key)
            if (
                self.retain_command_on_outage
                and route.available in changes.changed
                and key in failed
                and matches(failed[key].target, target)
                and key not in event.retry
            ):
                # A failed dispatch stays terminal on reconnect unless confirmed above.
                continue
            policy = self.policies.mismatch.get(key)
            echo = event.correlated_echoes.get(address)
            # Recovery may have seen the requested value before an earlier send took effect.
            correct_late_echo = (
                current is None
                and key not in failed
                and echo is not None
                and echo == event.dispatched.get(address)
                and isinstance(snapshot[route.confirmation], Value)
                and not matches(snapshot[route.confirmation], target)
            )
            correct = (
                current is None
                and policy is not None
                and (
                    (fresh and route.confirmation in changes.changed)
                    or not policy.dependencies.isdisjoint(changes.changed)
                )
                and isinstance(snapshot[route.confirmation], Value)
                and policy.compute(snapshot.__getitem__) == Value("enforce")
            )
            if (
                not correct
                and not correct_late_echo
                and not was_blocked
                and key not in changes.changed
                and key not in event.retry
                and route.available not in changes.changed
            ):
                continue
            if current and not superseding and key in pending:
                continue
            revision += 1
            command = Send(key, route.address, target, revision)
            pending[key] = command
            failed.pop(key, None)
            effects.append(command)
        # Only the final snapshot is published. Diagnostic dependencies cannot
        # feed targets or mismatch policies, so one follow-up pass suffices.
        flags = {}
        for key in affected:
            route = self.model.routes[key]
            target = snapshot[key]
            actual = snapshot[route.confirmation]
            mismatch = (
                key not in pending
                and key not in unsupported
                and snapshot[route.available] == Value(True)
                and isinstance(target, Value)
                and isinstance(actual, Value)
                and not matches(actual, target)
            )
            flag = self.model.problems[key]
            retrying = (
                key in pending
                and matches(base.snapshot[key], target)
                and base.snapshot[flag] == Value(True)
                and (key in base.failed or key in base.pending)
            )
            status = Value(key in failed or mismatch or retrying)
            if snapshot[flag] != status:
                flags[flag] = status
        if flags:
            # Rebase both sets of inputs on the committed version so queries see
            # exactly one revision and no temporary change to a combined report.
            snapshot, changes = self.model.graph.update(base.snapshot, edits | flags)
        return Transition(
            RuntimeState(snapshot, revision, pending, failed, frozenset(unsupported)),
            changes,
            tuple(effects),
        )
