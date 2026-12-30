"""Weekly schedules and field binding options shared by site schemas."""

import re
from dataclasses import dataclass
from datetime import datetime

from .contracts import ModelError, mapping
from .types import ValueType, resolve_type

DAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")


@dataclass(frozen=True, slots=True)
class Week:
    type: ValueType
    points: tuple

    def at(self, now: datetime):
        minute = now.weekday() * 1440 + now.hour * 60 + now.minute
        if self.points:
            return next(
                (v for t, v in reversed(self.points) if t <= minute), self.points[-1][1]
            )
        return None


def compile_week(data, named, path):
    mapping(data, path, ("name", "type", "options", "rules"))
    kind = resolve_type(data, named, path)
    if kind.primitive == "number":
        raise ModelError(path, "Expected boolean or enum schedule")
    points = {}
    for name, rule in mapping(data.get("rules", {}), (*path, "rules")).items():
        p = (*path, "rules", name)
        mapping(rule, p, ("weekdays", "time", "value", "enabled"))
        if (
            not kind.accepts(rule.get("value"))
            or type(rule.get("enabled", True)) is not bool
        ):
            raise ModelError(p, "Invalid schedule point")
        days = rule.get("weekdays", "*")
        if days == "*":
            days = DAYS
        time = rule.get("time")
        if not isinstance(time, str) or not re.fullmatch(
            r"(?:[01]\d|2[0-3]):[0-5]\d", time
        ):
            raise ModelError(p, "Expected local HH:MM")
        if (
            not isinstance(days, (tuple, list))
            or not days
            or any(d not in DAYS for d in days)
        ):
            raise ModelError(p, "Expected weekdays mon through sun")
        for day in days:
            minute = DAYS.index(day) * 1440 + int(time[:2]) * 60 + int(time[3:])
            if rule.get("enabled", True):
                if minute in points:
                    raise ModelError(p, "Duplicate schedule point")
                points[minute] = rule["value"]
    return Week(kind, tuple(sorted(points.items())))


def schedule_options(raw, path):
    if raw is True:
        return {"editable": True}
    if isinstance(raw, str):
        return {"fixed": raw}
    opts = mapping(raw, path, ("initial", "expr", "editable"))
    if (
        "initial" in opts
        and "expr" in opts
        or type(opts.get("editable", False)) is not bool
    ):
        raise ModelError(path, "Invalid schedule binding")
    return opts
