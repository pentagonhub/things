"""Shared identifiers, value paths and declaration diagnostics."""

from __future__ import annotations

import re
from collections.abc import Mapping
from dataclasses import dataclass


Path = tuple[str, ...]
NodeKey = tuple[str] | tuple[str, str]
NodeId = NodeKey | str
Declarations = Mapping[str, object]


class Sites(Mapping):
    """Retain the document version even after removing the final site."""

    def __init__(self, entries, schema_version):
        from types import MappingProxyType

        self._entries = MappingProxyType(entries)
        self.schema_version = schema_version

    def __getitem__(self, key):
        return self._entries[key]

    def __iter__(self):
        return iter(self._entries)

    def __len__(self):
        return len(self._entries)


ID = re.compile(r"[a-z][a-z0-9_]*")


@dataclass(frozen=True, slots=True)
class Origin:
    source: str
    path: Path
    line: int
    column: int

    def __str__(self):
        return f"{self.source}:{self.line}:{self.column} ({'.'.join(self.path)})"


class ModelError(ValueError):
    """A logical path is always available, even for in-memory models."""

    def __init__(self, path: Path, message: str, origin: Origin | None = None):
        self.path = path
        self.origin = origin
        self.message = message
        where = f"{origin} -> " if origin else ""
        super().__init__(f"{where}{'.'.join(map(str, path))}: {message}")


def identifier(value: str, path: Path) -> str:
    if not isinstance(value, str) or not ID.fullmatch(value):
        raise ModelError(path, f"Invalid ID {value!r}")
    return value


def mapping(value, path: Path, allowed=None) -> Mapping:
    if not isinstance(value, Mapping):
        raise ModelError(path, "Expected a mapping")
    for key in value:
        identifier(key, path)
        if allowed is not None and key not in allowed:
            raise ModelError((*path, key), "Unexpected property")
    return value


@dataclass(frozen=True, slots=True)
class FieldKey:
    node_id: NodeId
    path: Path

    def __post_init__(self):
        object.__setattr__(self, "path", tuple(self.path))

    def __str__(self):
        parts = (self.node_id,) if isinstance(self.node_id, str) else self.node_id
        return ".".join((*parts, *self.path))
