"""Immutable site inputs, independent of file layout and runtime state."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from typing import Literal

from ..formulas.values import freeze
from .contracts import Declarations, ModelError, Origin, Path, mapping
from .intervals import INTERVAL_SCHEMA, ScheduleDefinition, compile_interval
from .types import ValueType


@dataclass(frozen=True, slots=True, kw_only=True)
class NodeDefinition:
    id: str
    kind: Literal["site", "space", "group", "thing"]
    path: Path = field(compare=False)
    name: str | None = None
    # None on a descendant means directly under the site. No synthetic root ID.
    parent_id: str | None = None
    groups: tuple[str, ...] = ()
    endpoints: Mapping[str, str] = field(default_factory=dict)
    max_age: Declarations = field(default_factory=dict)
    local: Declarations = field(default_factory=dict)
    context: Declarations = field(default_factory=dict)
    report: Declarations = field(default_factory=dict)
    commands: Declarations = field(default_factory=dict)
    geometry: Declarations = field(default_factory=dict)
    marker: Declarations = field(default_factory=dict)

    def __post_init__(self):
        object.__setattr__(self, "groups", tuple(self.groups))
        for key in (
            "endpoints",
            "max_age",
            "local",
            "context",
            "report",
            "commands",
            "geometry",
            "marker",
        ):
            object.__setattr__(self, key, freeze(getattr(self, key)))


@dataclass(frozen=True, slots=True, kw_only=True)
class ModelDefinition:
    """One root and a single namespace for the three descendant categories."""

    root: NodeDefinition
    nodes: Mapping[str, NodeDefinition]
    schema_version: int = 5
    types: Mapping[str, ValueType] = field(default_factory=dict)
    indicators: Declarations = field(default_factory=dict)
    schedules: Declarations = field(default_factory=dict)
    intervals: Mapping[str, ScheduleDefinition] = field(init=False, repr=False)
    presets: Mapping[str, str] = field(default_factory=dict)
    origins: Mapping[Path, Origin] = field(
        default_factory=dict, compare=False, repr=False
    )

    def __post_init__(self):
        for key in ("nodes", "types", "indicators", "schedules", "presets", "origins"):
            object.__setattr__(self, key, freeze(getattr(self, key)))
        intervals = {}
        if self.schema_version == INTERVAL_SCHEMA:
            if self.presets:
                raise ModelError((*self.root.path, "settings_presets"), "Use memory.by")
            path = (*self.root.path, "schedules")
            for key, raw in mapping(self.schedules, path).items():
                intervals[key] = compile_interval(raw, self.types, (*path, key))
        elif self.schema_version != 5:
            raise ModelError(("schema_version",), "Unknown site schema")
        object.__setattr__(self, "intervals", freeze(intervals))

    @property
    def id(self) -> str:
        return self.root.id

    def locate(self, path: Path) -> Origin | None:
        while path:
            if path in self.origins:
                return self.origins[path]
            path = path[:-1]
        return None
