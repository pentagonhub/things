"""Resolve reusable types once. A field overrides only the constraints it supplies."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from fractions import Fraction
from graphlib import CycleError, TopologicalSorter
from math import isfinite

from .contracts import ModelError, Path, mapping

NUMERIC = ("min", "max", "step", "unit")
CONSTRAINTS = (*NUMERIC, "options")
PRIMITIVES = {"number", "boolean", "enum"}


def number(value):
    return type(value) is int or (type(value) is float and isfinite(value))


@dataclass(frozen=True, slots=True)
class ValueType:
    primitive: str
    min: int | float | None = None
    max: int | float | None = None
    step: int | float | None = None
    unit: str | None = None
    options: tuple[str, ...] = ()

    def accepts(self, value) -> bool:
        return self.rejection(value) is None

    def rejection(self, value) -> str | None:
        if self.primitive == "boolean":
            return None if type(value) is bool else "wrong_type"
        if self.primitive == "enum":
            if not isinstance(value, str):
                return "wrong_type"
            return None if value in self.options else "unknown_option"
        if not number(value):
            return "wrong_type"
        if (self.min is not None and value < self.min) or (
            self.max is not None and value > self.max
        ):
            return "out_of_range"
        if self.step is not None:
            distance = Fraction(str(value)) - Fraction(str(self.min or 0))
            if distance % Fraction(str(self.step)):
                return "off_step"
        return None

    def fits_field(self, field: ValueType) -> bool:
        """A schedule can emit any declared option, including a disabled point."""
        return self.primitive == field.primitive and (
            self.primitive == "boolean"
            or self.primitive == "enum"
            and set(self.options) <= set(field.options)
        )

    def restore(self, value, initial):
        reason = self.rejection(value)
        if not reason:
            return value
        if reason not in ("off_step", "out_of_range"):
            return initial
        if self.step is None:
            return self.min if self.min is not None and value < self.min else self.max
        base, step = Fraction(str(self.min or 0)), Fraction(str(self.step))
        index, remainder = divmod(Fraction(str(value)) - base, step)
        if remainder * 2 > step:
            index += 1
        if self.min is not None:
            index = max(0, index)
        if self.max is not None:
            index = min(index, (Fraction(str(self.max)) - base) // step)
        exact = base + index * step
        restored = int(exact) if exact.denominator == 1 else float(exact)
        if not self.accepts(restored):
            raise ValueError("Cannot represent restored setting")
        return restored

    def compatible(self, other: ValueType) -> bool:
        if self.primitive == "enum" and other.primitive == "enum":
            return set(self.options) == set(other.options)
        return self == other


def resolve_type(
    raw: Mapping, named: Mapping[str, ValueType], path: Path, default=None
) -> ValueType:
    name = raw.get("type", default)
    if not isinstance(name, str) or (name not in PRIMITIVES and name not in named):
        raise ModelError((*path, "type"), f"Unknown or missing type {name!r}")
    base = named.get(name)
    primitive = base.primitive if base else name
    allowed = {"number": NUMERIC, "enum": ("options",), "boolean": ()}[primitive]
    args = {k: getattr(base, k) for k in allowed} if base else {}
    for key in CONSTRAINTS:
        if key not in raw:
            continue
        value = raw[key]
        if key not in allowed or value is None:
            raise ModelError((*path, key), f"Invalid constraint for {primitive}")
        if key == "options":
            if (
                not isinstance(value, (list, tuple))
                or not value
                or not all(isinstance(v, str) and v for v in value)
                or len(set(value)) != len(value)
            ):
                raise ModelError(
                    (*path, key), "Expected a nonempty list of unique option IDs"
                )
            value = tuple(value)
        elif key == "unit":
            if not isinstance(value, str) or not value:
                raise ModelError((*path, key), "Expected a unit string")
        elif not number(value) or (key == "step" and value <= 0):
            raise ModelError((*path, key), "Invalid numeric constraint")
        args[key] = value
    result = ValueType(primitive, **args)
    if primitive == "enum" and not result.options:
        raise ModelError((*path, "options"), "Missing enum options")
    if result.min is not None and result.max is not None and result.min > result.max:
        raise ModelError((*path, "max" if "max" in raw else "min"), "Inverted bounds")
    return result


def resolve_types(types: Mapping) -> dict[str, ValueType]:
    graph = TopologicalSorter()
    for name, raw in mapping(types, ("types",)).items():
        path = ("types", name)
        if name in PRIMITIVES:
            raise ModelError(path, "Cannot redefine a primitive")
        base = mapping(raw, path, ("type", *CONSTRAINTS)).get("type")
        if not isinstance(base, str) or (base not in types and base not in PRIMITIVES):
            raise ModelError((*path, "type"), f"Unknown base type {base!r}")
        graph.add(name, *([base] if base in types else []))
    result = {}
    try:
        for name in graph.static_order():
            result[name] = resolve_type(types[name], result, ("types", name))
    except CycleError as exc:
        cycle = list(reversed(exc.args[1]))
        chain = " -> ".join(f"types.{key}.type" for key in cycle)
        raise ModelError(("types", cycle[0], "type"), f"Type cycle {chain}") from exc
    return result
