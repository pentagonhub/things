"""One UTC sweep for live values, bounded forecasts and finite previews."""

from __future__ import annotations

from collections.abc import Callable, Generator, Iterator
from dataclasses import dataclass, field
from datetime import UTC, date, datetime, tzinfo
from heapq import heappop, heappush

from .program import Once, Program, Repeating, Value
from .recurrence import LAST

_MIN = datetime.min.replace(tzinfo=UTC)
_MAX = datetime.max.replace(tzinfo=UTC)
_DEFAULT_BUDGET = 1000


@dataclass(frozen=True, slots=True)
class Change:
    at: datetime
    value: Value


@dataclass(frozen=True, slots=True)
class Span:
    start: datetime
    end: datetime
    value: Value


def _utc(at: datetime) -> datetime:
    if at.utcoffset() is None:
        raise ValueError("Expected an aware instant")
    return at.astimezone(UTC)


def _boundary(local: datetime, zone: tzinfo) -> datetime:
    # fold=0 takes the pre-gap offset and the first occurrence in a fold.
    try:
        return local.replace(tzinfo=zone, fold=0).astimezone(UTC)
    except OverflowError:
        # A local endpoint may lie outside the representable UTC calendar.
        return _MIN if local.year == 1 else _MAX


def _edges(
    rule: Once | Repeating, zone: tzinfo, since: datetime, through: datetime
) -> Iterator[tuple[datetime, bool | None]]:
    """One sorted stream per rule. None marks work without a boundary."""
    if isinstance(rule, Once):
        start = _boundary(rule.start, zone)
        end = _boundary(rule.end, zone)
        if start < end and start <= through and end > since:
            yield start, True
            yield end, False
        return

    # A local boundary can fall on either adjacent UTC day. A long shift
    # beginning before the requested window must contribute its end too.
    lower = rule.repeat.lookback(since.toordinal(), rule.offset)
    upper = min(LAST, through.toordinal() + 1)
    active_until = None
    for ordinal, selected in rule.repeat.starts(lower, upper):
        start = _boundary(datetime.combine(date.fromordinal(ordinal), rule.start), zone)
        if active_until is not None and start >= active_until:
            yield active_until, False
            active_until = None
        if start > through:
            break
        if not selected:
            yield start, None
            continue
        last = ordinal + rule.offset
        end = (
            _MAX
            if last > LAST
            else _boundary(datetime.combine(date.fromordinal(last), rule.end), zone)
        )
        if end <= start or end <= since:
            yield start, None
            continue
        # A rule can overlap itself. Keep only the farthest active end.
        yield start, True
        if active_until is None or end > active_until:
            active_until = end
    if active_until is not None and active_until < _MAX:
        yield active_until, False


def _steps(
    program: Program, zone: tzinfo, since: datetime, through: datetime
) -> Iterator[Change | None]:
    """Yield work checkpoints and the value after each complete batch of edges."""
    heap = []
    active = set()

    def enqueue(index, stream):
        edge = next(stream, None)
        if edge is not None and edge[0] <= through:
            heappush(heap, (edge[0], index, edge[1], stream))

    for index, rule in enumerate(program.rules):
        enqueue(index, _edges(rule, zone, since, through))
        yield None

    at = since
    while True:
        dirty = at == since
        while heap and heap[0][0] <= at:
            _, index, entering, stream = heappop(heap)
            if entering is True:
                active.add(index)
            elif entering is False:
                active.discard(index)
            dirty |= entering is not None
            enqueue(index, stream)
            yield None
        if dirty:
            value = program.rules[max(active)].value if active else program.default
            yield Change(at, value)
        if not heap:
            return
        at = heap[0][0]


def _changes(program, zone, since, through, project):
    if not program.rules:
        return
    previous = object()
    for step in _steps(program, zone, since, through):
        if step is not None:
            current = project(step.value) if project is not None else step.value
            if current != previous:
                previous = current
                yield Change(step.at, current)
                continue
        yield None


class Pending:
    """One caller-owned forecast cursor. Drop it on any change to its inputs."""

    __slots__ = ("_steps", "_since")

    def __init__(self, steps: Generator[Change | None, None, None], since: datetime):
        self._steps = steps
        self._since = since

    def resume(self, *, budget: int = _DEFAULT_BUDGET) -> Change | None | Pending:
        """Return the next change, exhaustion, or this cursor for a later pass."""
        if type(budget) is not int or budget < 1:
            raise ValueError("Expected a positive integer work budget")
        for _ in range(budget):
            try:
                change = next(self._steps)
            except StopIteration:
                return None
            if change is not None and change.at > self._since:
                self._steps.close()
                return change
        return self


@dataclass(frozen=True, slots=True)
class ScheduleEngine:
    """A validated program in a site time zone. Inputs are aware, results UTC."""

    program: Program
    zone: tzinfo
    _live: Program = field(init=False, repr=False, compare=False)

    def __post_init__(self):
        if not isinstance(self.zone, tzinfo):
            raise TypeError("Supply the site's time zone")
        rules = tuple(rule for rule in self.program.rules if rule.enabled)
        if all(rule.value == self.program.default for rule in rules):
            rules = ()
        object.__setattr__(self, "_live", Program(self.program.default, rules))

    def value_at(self, at: datetime) -> Value:
        instant = _utc(at)
        return next(
            step.value
            for step in _steps(self._live, self.zone, instant, instant)
            if step is not None
        )

    def next_change(
        self,
        at: datetime,
        *,
        budget: int = _DEFAULT_BUDGET,
        project: Callable[[Value], Value] | None = None,
    ) -> Change | None | Pending:
        """Compare projected values, counting work even for hidden edges."""
        since = _utc(at)
        steps = _changes(self._live, self.zone, since, _MAX, project)
        return Pending(steps, since).resume(budget=budget)

    def timeline(self, start: datetime, end: datetime) -> tuple[Span, ...]:
        """Partition [start, end) into contiguous spans of constant raw value."""
        start, end = _utc(start), _utc(end)
        if end <= start:
            raise ValueError("Expected end after start")
        if not self._live.rules:
            return (Span(start, end, self.program.default),)
        spans = []
        previous = None
        for change in _changes(self._live, self.zone, start, end, None):
            if change is None or change.at >= end:
                continue
            if previous is not None:
                spans.append(Span(previous.at, change.at, previous.value))
            previous = change
        spans.append(Span(previous.at, end, previous.value))
        return tuple(spans)
