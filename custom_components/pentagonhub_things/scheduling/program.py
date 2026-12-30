"""Validate the executable interval format without depending on a site schema."""

from __future__ import annotations

import re
from collections.abc import Callable, Mapping
from dataclasses import dataclass
from datetime import date, datetime, time
from math import isfinite

from .recurrence import Recurrence

Value = bool | int | float | str
_WEEK = ("MO", "TU", "WE", "TH", "FR", "SA", "SU")
_FREQUENCIES = ("DAILY", "WEEKLY", "MONTHLY", "YEARLY")
_REPEAT_KEYS = {
    "freq",
    "count",
    "until",
    "interval",
    "byday",
    "bymonthday",
    "bymonth",
    "bysetpos",
}
_RULE_KEYS = {
    "start",
    "end",
    "value",
    "enabled",
    "repeat",
    "start_date",
    "end_day_offset",
}


class ProgramError(ValueError):
    """Point to the offending property in the submitted program."""

    def __init__(self, path: str, message: str):
        self.path = path
        self.message = message
        super().__init__(f"{path}: {message}")


@dataclass(frozen=True, slots=True)
class Once:
    start: datetime
    end: datetime
    value: Value
    enabled: bool


@dataclass(frozen=True, slots=True)
class Repeating:
    start: time
    end: time
    offset: int
    repeat: Recurrence
    value: Value
    enabled: bool


@dataclass(frozen=True, slots=True)
class Program:
    default: Value
    rules: tuple[Once | Repeating, ...]


def _fields(raw, path, allowed):
    if not isinstance(raw, Mapping):
        raise ProgramError(path, "Expected an object")
    for key in raw:
        if key not in allowed:
            raise ProgramError(f"{path}.{key}", "Unsupported property")


def _parse(value, path, pattern, parse, expected):
    if isinstance(value, str) and re.fullmatch(pattern, value, re.ASCII):
        try:
            return parse(value)
        except ValueError:
            pass
    raise ProgramError(path, f"Expected {expected}")


def _day(value, path):
    return _parse(value, path, r"\d{4}-\d\d-\d\d", date.fromisoformat, "YYYY-MM-DD")


_CLOCK = r"(?:[01]\d|2[0-3]):[0-5]\d"


def _clock(value, path):
    return _parse(value, path, _CLOCK, time.fromisoformat, "HH:MM")


def _timestamp(value, path):
    return _parse(
        value,
        path,
        r"\d{4}-\d\d-\d\dT" + _CLOCK,
        datetime.fromisoformat,
        "local YYYY-MM-DDTHH:MM",
    )


def _positive(value, path):
    if type(value) is not int or value < 1:
        raise ProgramError(path, "Expected a positive integer")
    return value


def _repeat(raw, rule, path):
    key = path + ".repeat"
    _fields(raw, key, _REPEAT_KEYS)
    freq = raw.get("freq")
    if freq not in _FREQUENCIES:
        raise ProgramError(key + ".freq", "Expected DAILY, WEEKLY, MONTHLY or YEARLY")
    interval = _positive(raw.get("interval", 1), key + ".interval")
    count = _positive(raw["count"], key + ".count") if "count" in raw else None
    if count and "until" in raw:
        raise ProgramError(key + ".until", "Cannot combine count and until")
    until = _day(raw["until"], key + ".until") if "until" in raw else None

    def array(name):
        if name not in raw:
            return ()
        values = raw[name]
        if not isinstance(values, (tuple, list)) or not values:
            raise ProgramError(f"{key}.{name}", "Expected a nonempty array")
        return values

    def numbers(name, lo, hi):
        items = array(name)
        if any(type(n) is not int or n == 0 or not lo <= n <= hi for n in items):
            raise ProgramError(
                f"{key}.{name}", f"Expected nonzero integers from {lo} to {hi}"
            )
        return frozenset(items)

    months = numbers("bymonth", 1, 12)
    monthdays = numbers("bymonthday", -31, 31)
    if monthdays and freq == "WEEKLY":
        raise ProgramError(key + ".bymonthday", "Incompatible with WEEKLY")
    days = set()
    for part in array("byday"):
        match = isinstance(part, str) and re.fullmatch(
            r"([+-]?[0-9]{1,2})?(MO|TU|WE|TH|FR|SA|SU)", part
        )
        if not match:
            raise ProgramError(key + ".byday", "Expected weekday codes")
        ordinal = int(match[1] or 0)
        if match[1] and (
            freq not in ("MONTHLY", "YEARLY") or not 1 <= abs(ordinal) <= 53
        ):
            raise ProgramError(key + ".byday", "Invalid ordinal weekday")
        days.add((_WEEK.index(match[2]), ordinal))

    positions = numbers("bysetpos", -366, 366)
    if positions and not (days or months or monthdays):
        raise ProgramError(key + ".bysetpos", "Requires another by selector")
    lower = (
        _day(rule["start_date"], path + ".start_date") if "start_date" in rule else None
    )
    implicit = freq != "DAILY" and not days and not monthdays
    if lower is None and (interval > 1 or count or implicit):
        raise ProgramError(path + ".start_date", "Required to anchor this series")
    if implicit:
        if freq == "WEEKLY":
            days.add((lower.weekday(), 0))
        else:
            monthdays = frozenset([lower.day])
            if freq == "YEARLY" and not months:
                months = frozenset([lower.month])
    return Recurrence(
        freq,
        lower,
        until,
        interval,
        count,
        frozenset(days),
        monthdays,
        months,
        positions,
    )


def _value(value, accepts, path):
    if (
        type(value) not in (bool, int, float, str)
        or (type(value) is float and not isfinite(value))
        or not accepts(value)
    ):
        raise ProgramError(path, "Value does not match the schedule type")
    return value


def _rule(raw, accepts, path):
    _fields(raw, path, _RULE_KEYS)
    value = _value(raw.get("value"), accepts, path + ".value")
    enabled = raw.get("enabled", True)
    if type(enabled) is not bool:
        raise ProgramError(path + ".enabled", "Expected a boolean")
    if "repeat" not in raw:
        for key in ("start_date", "end_day_offset"):
            if key in raw:
                raise ProgramError(path + "." + key, "Only valid on repeating rules")
        start = _timestamp(raw.get("start"), path + ".start")
        end = _timestamp(raw.get("end"), path + ".end")
        if end <= start:
            raise ProgramError(path + ".end", "End must follow start")
        return Once(start, end, value, enabled)

    repeat = _repeat(raw["repeat"], raw, path)
    start = _clock(raw.get("start"), path + ".start")
    end = _clock(raw.get("end"), path + ".end")
    offset = raw.get("end_day_offset", int(end <= start))
    if type(offset) is not int or offset < 0 or (offset == 0 and end <= start):
        raise ProgramError(
            path + ".end_day_offset",
            "Expected a nonnegative day offset with end after start",
        )
    return Repeating(start, end, offset, repeat, value, enabled)


def compile_program(
    raw: Mapping, accepts: Callable[[Value], bool], *, path: str = "program"
) -> Program:
    """Compile a private immutable copy. The caller supplies the declared type check."""
    _fields(raw, path, {"default", "rules"})
    default = _value(raw.get("default"), accepts, path + ".default")
    rows = raw.get("rules")
    if not isinstance(rows, (tuple, list)):
        raise ProgramError(path + ".rules", "Expected an ordered list")
    return Program(
        default,
        tuple(_rule(row, accepts, f"{path}.rules[{i}]") for i, row in enumerate(rows)),
    )
