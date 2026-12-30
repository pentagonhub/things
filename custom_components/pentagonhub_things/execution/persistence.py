"""Confirmation protocol for complete JSON documents. No HA or filesystem dependencies."""

from __future__ import annotations

from collections.abc import Mapping
from enum import Enum, auto
from typing import Protocol

from ..domain.schedules import compile_week


class Save(Enum):
    SAVED = auto()
    FAILED = auto()
    UNCERTAIN = auto()


class ModelStorage(Protocol):
    async def load(self) -> dict | None: ...
    async def save(self, document: dict) -> Save: ...
    async def remove(self) -> None: ...


class Unverified(RuntimeError):
    """No further writes or ordinary sessions until explicit recovery."""


def identical(a, b):
    if type(a) is not type(b):
        return False
    if isinstance(a, Mapping):
        return a.keys() == b.keys() and all(identical(a[k], b[k]) for k in a)
    if isinstance(a, (list, tuple)):
        return len(a) == len(b) and all(identical(x, y) for x, y in zip(a, b))
    return a == b


async def confirm(storage, before, after):
    if identical(before, after):
        return
    result = await storage.save(after)
    if result is Save.SAVED:
        return
    if result is Save.FAILED:
        raise OSError("Settings write failed")
    try:
        actual = await storage.load()
        if identical(actual, after):
            if await storage.save(after) is Save.SAVED:
                return
        elif identical(actual, before):
            raise FileUnchanged
    except FileUnchanged:
        raise OSError("Previous settings retained") from None
    except Exception as exc:
        raise Unverified("Cannot verify storage") from exc
    raise Unverified("Unconfirmed model document")


class FileUnchanged(Exception):
    pass


def valid_settings(cfg):
    settings = (
        isinstance(cfg, dict)
        and type(cfg.get("revision")) is int
        and cfg["revision"] >= 0
        and all(
            isinstance(cfg.get(k), dict)
            for k in ("values", "presets", "selected", "tables", "choices", "snapshots")
        )
    )
    if settings:
        settings = all(
            isinstance(k, str)
            and isinstance(v, dict)
            and "manual" in v
            and isinstance(v.get("memory"), dict)
            for k, v in cfg["values"].items()
        )
        settings &= all(
            isinstance(k, str) and isinstance(v, str) for k, v in cfg["presets"].items()
        )
        settings &= all(
            isinstance(k, str) and v in cfg["presets"]
            for k, v in cfg["selected"].items()
            if isinstance(v, str)
        ) and all(isinstance(v, str) for v in cfg["selected"].values())
        settings &= all(
            isinstance(v, dict)
            and isinstance(v.get("copies"), dict)
            and type(v.get("active")) is bool
            and (v.get("selected") is None or isinstance(v["selected"], str))
            and all(isinstance(rules, dict) for rules in v["copies"].values())
            for v in cfg["choices"].values()
        )
        if settings:
            try:
                for section in ("tables", "snapshots"):
                    for name, table in cfg[section].items():
                        compile_week(table, {}, (section, name))
            except (TypeError, ValueError):
                settings = False
    return settings


def revise(previous, candidate):
    for key in ("settings", "access"):
        if key not in previous and key not in candidate:
            continue
        if not identical(previous[key], candidate[key]):
            candidate[key]["revision"] = previous[key]["revision"] + 1
    return candidate
