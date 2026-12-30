"""Compile dependencies once. Each call works on an independent snapshot."""

from __future__ import annotations

from collections import defaultdict
from collections.abc import Callable, Hashable, Iterable, Mapping
from dataclasses import dataclass, field
from graphlib import TopologicalSorter
from types import MappingProxyType
from typing import Generic, TypeVar

K = TypeVar("K", bound=Hashable)


class DependencyError(ValueError):
    """A calculation refers to a key missing from the graph."""

    def __init__(self, field: Hashable, dependency: Hashable):
        self.field = field
        self.dependency = dependency
        super().__init__(f"Unknown dependency {dependency!r} for {field!r}")


class UndeclaredDependencyError(RuntimeError):
    """Executed code and the compiled graph disagree."""

    def __init__(self, field: Hashable, dependency: Hashable):
        self.field = field
        self.dependency = dependency
        super().__init__(f"{field!r} read undeclared dependency {dependency!r}")


class InputError(ValueError):
    """Input validation failed before evaluating any calculation."""

    def __init__(self, missing: Iterable[Hashable], unexpected: Iterable[Hashable]):
        self.missing = frozenset(missing)
        self.unexpected = frozenset(unexpected)
        super().__init__(
            f"Missing inputs {self.missing!r}, unexpected inputs {self.unexpected!r}"
        )


@dataclass(frozen=True, slots=True)
class Calculation(Generic[K]):
    dependencies: frozenset[K]
    compute: Callable[[Callable[[K], object]], object]

    def __init__(
        self,
        dependencies: Iterable[K],
        compute: Callable[[Callable[[K], object]], object],
    ):
        object.__setattr__(self, "dependencies", frozenset(dependencies))
        object.__setattr__(self, "compute", compute)


@dataclass(frozen=True, slots=True)
class ChangeSet(Generic[K]):
    changed: frozenset[K] = frozenset()
    recalculated: frozenset[K] = frozenset()

    def __post_init__(self):
        object.__setattr__(self, "changed", frozenset(self.changed))
        object.__setattr__(self, "recalculated", frozenset(self.recalculated))


def _capture(value: object) -> object:
    """Capture built-in containers. Domain-specific records must be immutable."""
    if isinstance(value, (str, bytes, bool, int, float, type(None))):
        return value
    if isinstance(value, Mapping):
        return MappingProxyType({k: _capture(v) for k, v in value.items()})
    if isinstance(value, (list, tuple)):
        return tuple(_capture(v) for v in value)
    if isinstance(value, (set, frozenset)):
        return frozenset(_capture(v) for v in value)
    if isinstance(value, bytearray):
        return bytes(value)
    return value


def _equal(a: object, b: object) -> bool:
    if a is b:
        return True
    if type(a) is not type(b):
        return False
    if isinstance(a, tuple):
        return len(a) == len(b) and all(_equal(x, y) for x, y in zip(a, b))
    if isinstance(a, Mapping):
        return a.keys() == b.keys() and all(_equal(a[k], b[k]) for k in a)
    return a == b


@dataclass(frozen=True, slots=True, init=False)
class ReactiveState(Generic[K]):
    """Created by the engine. An update never mutates an existing state."""

    revision: int
    values: Mapping[K, object]
    _graph: object = field(repr=False)

    def __init__(self):
        raise TypeError("Use ReactiveEngine.initialize() to build a snapshot")

    @classmethod
    def _take(
        cls, graph: object, revision: int, owned: dict[K, object]
    ) -> ReactiveState[K]:
        # The only writer relinquishes the dictionary after all callbacks finish.
        state = object.__new__(cls)
        object.__setattr__(state, "_graph", graph)
        object.__setattr__(state, "revision", revision)
        object.__setattr__(state, "values", MappingProxyType(owned))
        return state

    def __getitem__(self, key: K) -> object:
        return self.values[key]


class _Reader(Generic[K]):
    """A single calculation's short-lived view into the current batch."""

    __slots__ = ("_field", "_allowed", "_lookup")

    def __init__(self, key: K, allowed: frozenset[K], lookup: Callable[[K], object]):
        self._field = key
        self._allowed = allowed
        self._lookup: Callable[[K], object] | None = lookup

    def __call__(self, key: K) -> object:
        if self._lookup is None:
            raise RuntimeError("This calculation has finished")
        if key not in self._allowed:
            raise UndeclaredDependencyError(self._field, key)
        return self._lookup(key)

    def close(self) -> None:
        self._lookup = None


class ReactiveEngine(Generic[K]):
    """Reusable graph with no notion of a current value, model or revision.

    Keys must have stable hash and equality. Callbacks are synchronous, pure
    functions of their declared inputs. Cycles raise graphlib.CycleError.
    """

    def __init__(
        self,
        inputs: Iterable[K],
        calculations: Mapping[K, Calculation[K]],
        *,
        equivalent: Callable[[object, object], bool] = _equal,
    ):
        self._graph = object()
        self._inputs = frozenset(inputs)
        self._calculations = dict(calculations)
        self._equivalent = equivalent
        overlap = self._inputs.intersection(self._calculations)
        if overlap:
            raise ValueError(
                f"Keys declared as both input and calculation: {overlap!r}"
            )

        reverse = defaultdict(list)
        sorter = TopologicalSorter()
        for key, calc in self._calculations.items():
            for dep in calc.dependencies:
                if dep not in self._inputs and dep not in self._calculations:
                    raise DependencyError(key, dep)
                reverse[dep].append(key)
            sorter.add(key, *calc.dependencies)
        self._order = tuple(k for k in sorter.static_order() if k in self._calculations)
        self._rank = {k: i for i, k in enumerate(self._order)}
        self._dependents = {k: tuple(v) for k, v in reverse.items()}

    def _evaluate(self, keys: Iterable[K], working: dict[K, object]) -> None:
        lookup = MappingProxyType(working).__getitem__
        for key in keys:
            calc = self._calculations[key]
            read = _Reader(key, calc.dependencies, lookup)
            try:
                working[key] = _capture(calc.compute(read))
            finally:
                read.close()

    def initialize(self, inputs: Mapping[K, object]) -> ReactiveState[K]:
        """Evaluate every calculation, including those with no dependencies."""
        missing = self._inputs.difference(inputs)
        unexpected = inputs.keys() - self._inputs
        if missing or unexpected:
            raise InputError(missing, unexpected)
        working = {k: _capture(v) for k, v in inputs.items()}
        self._evaluate(self._order, working)
        return ReactiveState._take(self._graph, 0, working)

    def _affected(self, changed: Iterable[K]) -> set[K]:
        pending = list(changed)
        affected = set()
        while pending:
            for key in self._dependents.get(pending.pop(), ()):
                if key not in affected:
                    affected.add(key)
                    pending.append(key)
        return affected

    def owns(self, state: ReactiveState[K]) -> bool:
        """Check instance identity without evaluating a batch or exposing the graph token."""
        return isinstance(state, ReactiveState) and state._graph is self._graph

    def update(
        self, base: ReactiveState[K], inputs: Mapping[K, object]
    ) -> tuple[ReactiveState[K], ChangeSet[K]]:
        """Compare inputs, then follow all reachable edges, even past equal results."""
        if not self.owns(base):
            raise ValueError("Expected a snapshot from this graph")
        unexpected = inputs.keys() - self._inputs
        if unexpected:
            raise InputError((), unexpected)
        edits = {}
        for key, value in inputs.items():
            value = _capture(value)
            if not self._equivalent(base[key], value):
                edits[key] = value
        if not edits:
            return base, ChangeSet()

        affected = self._affected(edits)
        # mappingproxy.copy() makes a single shallow dict copy.
        working = base.values.copy()
        working.update(edits)
        order = (
            self._order
            if len(affected) == len(self._order)
            else sorted(affected, key=self._rank.__getitem__)
        )
        self._evaluate(order, working)
        changed = set(edits)
        changed.update(k for k in affected if not self._equivalent(base[k], working[k]))
        changes = ChangeSet(changed, affected)
        return ReactiveState._take(self._graph, base.revision + 1, working), changes
