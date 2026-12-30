"""Select nominal start dates in calendar periods. No clocks or time zones."""

from __future__ import annotations

from calendar import monthrange
from collections.abc import Iterator
from dataclasses import dataclass
from datetime import date

LAST = date.max.toordinal()
# Gregorian dates and their weekdays repeat every 400 years.
_CYCLE = {"DAILY": 146097, "WEEKLY": 20871, "MONTHLY": 4800, "YEARLY": 400}


def _period(freq: str, day: date) -> int:
    if freq == "DAILY":
        return day.toordinal() - 1
    if freq == "WEEKLY":
        return (day.toordinal() - 1) // 7  # 0001-01-01 was a Monday.
    if freq == "MONTHLY":
        return (day.year - 1) * 12 + day.month - 1
    return day.year - 1


def _first_day(freq: str, index: int) -> int:
    if freq == "DAILY":
        return index + 1
    if freq == "WEEKLY":
        return 7 * index + 1
    if freq == "MONTHLY":
        year, month = divmod(index, 12)
        return date(year + 1, month + 1, 1).toordinal()
    return date(index + 1, 1, 1).toordinal()


def _weekdays(first: int, length: int, days: frozenset[tuple[int, int]]) -> set[int]:
    """Expand plain and ordinal weekdays relative to one month or year."""
    result = set()
    stop = first + length
    for weekday, pos in days:
        start = first + (weekday - (first - 1)) % 7
        matches = range(start, stop, 7)
        if pos == 0:
            result.update(matches)
        elif abs(pos) <= len(matches):
            result.add(matches[pos - 1 if pos > 0 else pos])
    return result


@dataclass(frozen=True, slots=True)
class Recurrence:
    freq: str
    lower: date | None
    until: date | None
    interval: int
    count: int | None
    days: frozenset[tuple[int, int]]
    monthdays: frozenset[int]
    months: frozenset[int]
    positions: frozenset[int]

    def lookback(self, instant_day: int, offset: int) -> int:
        """Earliest start worth checking, allowing for both adjacent UTC dates."""
        lower = max(1, instant_day - offset - 1)
        if (
            self.freq in ("DAILY", "WEEKLY")
            and not self.months
            and not self.monthdays
            and self.count is None
        ):
            # The same weekdays recur in every seven strides. On very long
            # shifts the most recent start already covers any earlier overlap.
            last = min(instant_day - 2, self.until.toordinal() if self.until else LAST)
            lower = max(lower, last - 7 * self.interval)
        return lower

    def _calendar_days(self, first: int) -> list[int]:
        day = date.fromordinal(first)
        if self.freq == "YEARLY" and self.days and not self.months:
            length = date(day.year, 12, 31).toordinal() - first + 1
            days = _weekdays(first, length, self.days)
            if not self.monthdays:
                return sorted(days)
            return sorted(d for d in days if self._monthday(date.fromordinal(d)))

        months = (
            (day.month,)
            if self.freq == "MONTHLY"
            else sorted(self.months or range(1, 13))
        )
        result = []
        for month in months:
            if self.months and month not in self.months:
                continue
            base = date(day.year, month, 1).toordinal()
            length = monthrange(day.year, month)[1]
            if self.monthdays:
                candidates = {
                    base + (n - 1 if n > 0 else length + n)
                    for n in self.monthdays
                    if abs(n) <= length
                }
                if self.days:
                    candidates &= _weekdays(base, length, self.days)
            else:
                candidates = _weekdays(base, length, self.days)
            result.extend(sorted(candidates))
        return result

    def _monthday(self, day: date) -> bool:
        return (
            not self.monthdays
            or day.day in self.monthdays
            or day.day - monthrange(day.year, day.month)[1] - 1 in self.monthdays
        )

    def _select(self, first: int) -> list[int]:
        """Filter a complete period before BYSETPOS, even in the first partial period."""
        if self.freq == "DAILY":
            day = date.fromordinal(first)
            matches = (
                [first]
                if (
                    (not self.months or day.month in self.months)
                    and (not self.days or (day.weekday(), 0) in self.days)
                    and self._monthday(day)
                )
                else []
            )
        elif self.freq == "WEEKLY":
            matches = [
                first + weekday
                for weekday, _ in self.days
                if first + weekday <= LAST
                and (
                    not self.months
                    or date.fromordinal(first + weekday).month in self.months
                )
            ]
            matches.sort()
        else:
            matches = self._calendar_days(first)
        if not self.positions:
            return matches
        return sorted(
            {
                matches[p - 1 if p > 0 else p]
                for p in self.positions
                if abs(p) <= len(matches)
            }
        )

    def starts(self, lower: int, upper: int) -> Iterator[tuple[int, bool]]:
        """Yield (ordinal, match). Empty periods expose progress to bounded searches."""
        start = self.lower.toordinal() if self.lower else 1
        lower = max(start, lower)
        upper = min(upper, self.until.toordinal() if self.until else LAST)
        if upper < lower:
            return
        target = _period(self.freq, date.fromordinal(lower))
        final = _period(self.freq, date.fromordinal(upper))
        remaining = self.count
        # With no phase or count, only the requested periods matter.
        index = (
            target
            if self.interval == 1 and remaining is None
            else _period(self.freq, self.lower)
        )
        anchored = False
        empty = 0
        while index <= final:
            first = _first_day(self.freq, index)
            selected = [d for d in self._select(first) if start <= d <= upper]
            if not selected:
                yield first, False
                empty += 1
                if empty > _CYCLE[self.freq]:
                    return
                index += self.interval if anchored else 1
                continue

            anchored = True
            empty = 0
            if remaining is not None:
                selected = selected[:remaining]
                remaining -= len(selected)
            if index >= target:
                for d in selected:
                    if d >= lower:
                        yield d, True
            else:
                yield first, False
            if remaining == 0:
                return
            index += self.interval
            # Seek from the first match, never from the saved lower bound.
            if index < target:
                skip = (target - index + self.interval - 1) // self.interval
                if remaining is None:
                    index += skip * self.interval
                elif (
                    self.freq in ("DAILY", "WEEKLY")
                    and not self.months
                    and not self.monthdays
                ):
                    # Complete weeks have a fixed number of selected days. Daily
                    # strides with BYDAY always repeat after seven sampled days.
                    if self.freq == "DAILY" and self.days:
                        weeks, tail = divmod(skip, 7)
                        remaining -= sum(
                            weeks + (i < tail)
                            for i in range(7)
                            if ((index + i * self.interval) % 7, 0) in self.days
                        )
                    else:
                        remaining -= (
                            len(self._select(_first_day(self.freq, index))) * skip
                        )
                    if remaining <= 0:
                        return
                    index += skip * self.interval
