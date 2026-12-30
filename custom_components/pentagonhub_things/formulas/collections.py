"""Lazy projection of independent items and strict, single-pass reductions."""

from __future__ import annotations

from collections.abc import Callable, Iterable, Iterator
from dataclasses import dataclass
from statistics import fmean

from jinja2 import Undefined

from .values import (
    Absent,
    Cause,
    Error,
    EvaluationFailure,
    SourceLocation,
    Unknown,
    Value,
    typed_equal,
)


def omitted(value: object) -> bool:
    """Identify a slot skipped by a lazy selector."""
    return isinstance(value, Undefined)


def native(value: object, location: SourceLocation | None = None) -> object:
    if isinstance(value, Value):
        return value.value
    if isinstance(value, Unknown):
        return None
    if isinstance(value, Absent):
        return Undefined()
    if isinstance(value, Error):
        cause = value.cause
        raise EvaluationFailure(
            Cause(
                "dependency_error",
                "Read of a failed input",
                cause.recoverable,
                location,
                cause,
            )
        )
    return value


def recover(attempt: Callable, fallback: Callable) -> object:
    try:
        return attempt()
    except EvaluationFailure as failure:
        if not failure.cause.recoverable:
            raise
    return fallback()


@dataclass(frozen=True, slots=True)
class Item:
    """Delaying one read lets a consumer continue after an individual failure."""

    source: object
    read: Callable[[], object]

    @classmethod
    def failed(cls, source: object, cause: Cause) -> Item:
        # Preserve the failure as an item for a subsequent handler or reduction.
        # Do not close over the exception or retain its traceback.
        def fail():
            raise EvaluationFailure(cause)

        return cls(source, fail)


class Sourced:
    """Optional identity for records retained through list and map filters."""

    source: object


@dataclass(frozen=True, slots=True)
class ReductionGroup:
    """A caller supplies the shape. The next reduction supplies the operation."""

    source: object
    members: tuple[Item | ReductionGroup, ...]
    known_only: bool = False


def items(values: Iterable, location: SourceLocation | None = None) -> Iterator[Item]:
    if isinstance(values, Projection):
        yield from values.items()
        return
    if not isinstance(values, Iterable):
        raise EvaluationFailure(
            Cause("invalid_collection", "Expected an iterable", True, location)
        )
    for i, value in enumerate(values):
        source = value.source if isinstance(value, Sourced) else i
        yield Item(source, lambda value=value: native(value, location))


class Projection:
    """A lazy sequence with independent operations and optional source IDs.

    A registered selector can return Projection(rows, select, source=identify).
    Transformations keep the item boundary through nested map calls. An absent
    selection creates no output slot. A present None creates one unknown slot.
    """

    def __init__(
        self,
        values: Iterable,
        operation: Callable,
        *,
        source: Callable | None = None,
        location: SourceLocation | None = None,
    ):
        def project():
            for item in items(values, location):

                def read(item=item):
                    row = item.read()
                    if isinstance(row, Undefined):
                        return row
                    return operation(row)

                if source is None:
                    yield Item(item.source, read)
                else:
                    # Read the row once, without touching any projected field.
                    try:
                        row = item.read()
                    except EvaluationFailure as exc:
                        yield Item.failed(item.source, exc.cause)
                        continue
                    if not isinstance(row, Undefined):
                        yield Item(source(row), lambda row=row: operation(row))

        self._items = project()

    @classmethod
    def from_items(cls, stream: Iterable[Item]) -> Projection:
        result = cls.__new__(cls)
        result._items = iter(stream)
        return result

    def items(self) -> Iterator[Item]:
        return self._items

    def __iter__(self):
        for item in self.items():
            value = native(item.read())
            if not isinstance(value, Undefined):
                yield value


def flatten(values: Iterable, location: SourceLocation) -> Projection:
    def walk():
        for group in items(values, location):
            try:
                row = group.read()
            except EvaluationFailure as exc:
                yield Item.failed(group.source, exc.cause)
                continue
            if not isinstance(row, Undefined):
                yield from items(row, location)

    return Projection.from_items(walk())


def reduce_values(
    name: str, values: Iterable, location: SourceLocation, *, omit_empty=False
) -> object:
    """A protected failure outranks every partial answer, even a decisive bool."""
    first_error = None
    selected = []
    unknown = False
    for item in items(values, location):
        try:
            value = native(item.read(), location)
        except EvaluationFailure as exc:
            if not exc.cause.recoverable:
                raise
            if first_error is None:
                first_error = exc.cause
            continue
        if value is None:
            unknown = True
        elif not isinstance(value, Undefined):
            selected.append(value)
    if first_error is not None:
        raise EvaluationFailure(first_error)
    if omit_empty and not selected and not unknown:
        return Undefined()
    if name in ("any", "all"):
        if any(type(x) is not bool for x in selected):
            raise EvaluationFailure(
                Cause("invalid_operand", f"{name} requires booleans", True, location)
            )
        if name == "any":
            return True if any(selected) else (None if unknown else False)
        return False if not all(selected) else (None if unknown else True)
    if unknown or not selected:
        return None
    if name == "common":
        return (
            selected[0] if all(typed_equal(v, selected[0]) for v in selected) else None
        )
    if any(type(x) not in (int, float) for x in selected):
        raise EvaluationFailure(
            Cause("invalid_operand", f"{name} requires numbers", True, location)
        )
    return {"mean": fmean, "min": min, "max": max}[name](selected)
