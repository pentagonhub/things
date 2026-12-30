"""Public value and diagnostic contracts. No template engine state is retained."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from types import MappingProxyType
from typing import Protocol

Path = tuple[str | int, ...]


@dataclass(frozen=True, slots=True)
class SourceLocation:
    line: int
    source: str | None = None
    # A stable operation index distinguishes reads on the same line.
    index: int = 0


@dataclass(frozen=True, slots=True)
class Cause:
    code: str
    message: str
    recoverable: bool
    location: SourceLocation | None = None
    cause: Cause | None = None


@dataclass(frozen=True, slots=True)
class Error:
    cause: Cause


@dataclass(frozen=True, slots=True)
class Unknown:
    reason: str | None = None


@dataclass(frozen=True, slots=True)
class Absent:
    pass


def freeze(value: object) -> object:
    if isinstance(value, (str, bytes, int, float, type(None))):
        return value
    if isinstance(value, Mapping):
        return MappingProxyType({k: freeze(v) for k, v in value.items()})
    if isinstance(value, (list, tuple)):
        return tuple(freeze(v) for v in value)
    if isinstance(value, (set, frozenset)):
        return frozenset(freeze(v) for v in value)
    if isinstance(value, bytearray):
        return bytes(value)
    return value


def typed_equal(left: object, right: object) -> bool:
    """Compare snapshots without collapsing false, zero and floating-point zero."""
    if type(left) is not type(right):
        return False
    if isinstance(left, (tuple, list)):
        return len(left) == len(right) and all(
            typed_equal(a, b) for a, b in zip(left, right)
        )
    if isinstance(left, Mapping):
        return left.keys() == right.keys() and all(
            typed_equal(left[k], right[k]) for k in left
        )
    return left == right


@dataclass(frozen=True, slots=True, eq=False)
class Value:
    value: object

    def __post_init__(self):
        object.__setattr__(self, "value", freeze(self.value))

    def __eq__(self, other):
        if not isinstance(other, Value):
            return NotImplemented
        return typed_equal(self.value, other.value)


Outcome = Value | Unknown | Absent | Error


class EvaluationFailure(Exception):
    """The only exception handled by on_error and the evaluation boundary."""

    def __init__(self, cause: Cause):
        self.cause = cause
        super().__init__(cause.message)


class FormulaError(ValueError):
    """A rejected formula, before evaluation."""

    def __init__(self, message: str, location: SourceLocation):
        self.location = location
        super().__init__(f"{location.source or 'formula'}:{location.line}: {message}")


class Resolver(Protocol):
    def resolve(self, path: Path) -> object:
        """Read this path once. Return plain data or a typed outcome."""
        ...


def lookup(record: object, key: str | int) -> object:
    """Only declared data is visible. No method or Python attribute lookup."""
    if isinstance(record, Value):
        record = record.value
    if isinstance(record, Error):
        return record
    if isinstance(record, Mapping):
        try:
            return record[key]
        except KeyError:
            return Absent()
    if isinstance(record, (tuple, list, str)) and isinstance(key, int):
        try:
            return record[key]
        except IndexError:
            pass
    return Absent()


@dataclass(frozen=True, slots=True)
class DictResolver:
    data: Mapping

    def resolve(self, path: Path) -> object:
        value = self.data
        for part in path:
            value = lookup(value, part)
        return value


@dataclass(frozen=True, slots=True)
class TraceStep:
    """One executed operation. Operand indices link into the same trace."""

    operation: str
    location: SourceLocation
    operands: tuple[int, ...]
    outcome: Outcome | None
    path: Path = ()
    source: object = None
    branch: str | None = None


@dataclass(frozen=True, slots=True)
class EvaluationTrace:
    steps: tuple[TraceStep, ...]
    result: int

    @property
    def reads(self) -> tuple[Path, ...]:
        return tuple(s.path for s in self.steps if s.operation == "read")


@dataclass(frozen=True, slots=True)
class Evaluation:
    outcome: Outcome
    trace: EvaluationTrace | None = None
