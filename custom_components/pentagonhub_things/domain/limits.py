"""Legal numeric settings shared by the declared field and its physical receiver."""

from __future__ import annotations

from fractions import Fraction
from math import ceil, floor, gcd, lcm

from .types import ValueType


def _grid(left: ValueType, right: ValueType) -> tuple[Fraction, Fraction] | None:
    """Intersect two decimal step grids exactly, including different origins."""
    a, b, x, y = (
        Fraction(str(v)) for v in (left.min or 0, right.min or 0, left.step, right.step)
    )
    scale = lcm(*(n.denominator for n in (a, b, x, y)))
    base, other, step, stride = (int(n * scale) for n in (a, b, x, y))
    common = gcd(step, stride)
    delta, remainder = divmod(other - base, common)
    if remainder:
        return None
    # Solve base + index * step = other (mod stride) on the integer grid.
    period = stride // common
    index = delta * pow(step // common, -1, period) % period
    return Fraction(base + index * step, scale), Fraction(period * step, scale)


def _number(exact):
    if exact is None:
        return None
    return int(exact) if exact.denominator == 1 else float(exact)


def common_limits(field: ValueType, device: ValueType | None) -> ValueType | None:
    """Return a range usable by accepts/restore, or None if no setting is legal.

    Inputs use the same physical unit. A missing observation adds no constraint.
    Schedule eligibility is a separate comparison of authored units and bounds.
    """
    if (
        field.primitive != "number"
        or device is not None
        and device.primitive != "number"
    ):
        raise TypeError("Expected numeric constraints")
    if device is None:
        return field
    lo = max((x for x in (field.min, device.min) if x is not None), default=None)
    hi = min((x for x in (field.max, device.max) if x is not None), default=None)
    if lo is not None and hi is not None and hi < lo:
        return None
    if field.step is None and device.step is None:
        return ValueType("number", lo, hi, unit=field.unit)
    if field.step is not None and device.step is not None:
        grid = _grid(field, device)
        if grid is None:
            return None
        base, step = grid
    else:
        source = field if field.step is not None else device
        base, step = Fraction(str(source.min or 0)), Fraction(str(source.step))
    if lo is not None:
        lo = base + ceil((Fraction(str(lo)) - base) / step) * step
    if hi is not None:
        hi = base + floor((Fraction(str(hi)) - base) / step) * step
    if lo is not None and hi is not None and hi < lo:
        return None
    return ValueType("number", _number(lo), _number(hi), _number(step), field.unit)
