"""Read plain YAML and carry the source of every property through assembly."""

from __future__ import annotations

from pathlib import Path
from math import isfinite

import yaml

from ..domain.contracts import ModelError, Origin, identifier


class Declaration(dict):
    """Temporary mapping. Its children can be shared during profile expansion."""

    def __init__(self):
        super().__init__()
        self.sources = {}

    def put(self, key, value, source):
        self[key] = value
        self.sources[key] = source

    def section(self, key, path):
        raw = self.get(key)
        if key not in self:
            return Declaration()
        if not isinstance(raw, Declaration):
            raise ModelError((*path, key), "Expected a mapping", self.sources[key])
        return raw

    def check(self, path, allowed=None):
        for key, source in self.sources.items():
            if allowed is not None and key not in allowed:
                raise ModelError((*path, key), "Unexpected property", source)
            try:
                identifier(key, (*path, key))
            except ModelError as exc:
                raise ModelError(exc.path, exc.message, source) from exc


def origins(data, path=()):
    if isinstance(data, Declaration):
        for key, value in data.items():
            yield (*path, key), data.sources[key]
            yield from origins(value, (*path, key))
    elif isinstance(data, list):
        for index, value in enumerate(data):
            yield from origins(value, (*path, str(index)))


def read(text: str, source: str, *, section: str | None = None) -> Declaration:
    loader = yaml.SafeLoader(text)
    active = set()

    def location(node, path):
        mark = node.start_mark
        return Origin(source, path, mark.line + 1, mark.column + 1)

    def decode(node, path):
        if node in active:
            raise ModelError(path, "Recursive YAML alias", location(node, path))
        active.add(node)
        try:
            if node.tag == "tag:yaml.org,2002:map" and isinstance(
                node, yaml.MappingNode
            ):
                result = Declaration()
                # Preserve HA modes such as off/on under YAML 1.1, including
                # files included directly into a site's indicator collection.
                state_keys = path[-1:] == ("states",) and (
                    path[-3:-2] == ("indicators",)
                    or (section == "indicators" and len(path) == 2)
                )
                for k, v in node.value:
                    if isinstance(k, yaml.ScalarNode) and k.tag == "tag:yaml.org,2002:str":
                        key = k.value
                    elif state_keys and isinstance(k, yaml.ScalarNode) and k.tag == "tag:yaml.org,2002:bool":
                        key = k.value.lower()
                    else:
                        raise ModelError(
                            path, "Expected a string key", location(k, path)
                        )
                    where = (*path, key)
                    if key in result:
                        raise ModelError(
                            where,
                            f"Duplicate key, first at {result.sources[key]}",
                            location(k, where),
                        )
                    result.put(key, decode(v, where), location(k, where))
                return result
            if node.tag == "tag:yaml.org,2002:seq" and isinstance(
                node, yaml.SequenceNode
            ):
                return [decode(v, (*path, str(i))) for i, v in enumerate(node.value)]
            if isinstance(node, yaml.ScalarNode):
                value = loader.construct_object(node)
                if (
                    value is None
                    or isinstance(value, (str, bool, int))
                    or (isinstance(value, float) and isfinite(value))
                ):
                    return value
            raise ModelError(path, "Expected a plain YAML value", location(node, path))
        finally:
            active.remove(node)

    try:
        node = loader.get_single_node()
        data = decode(node, ()) if node else None
        if not isinstance(data, Declaration):
            raise ModelError((), f"{source} expects a YAML mapping")
        return data
    except ModelError:
        raise
    except (yaml.YAMLError, ValueError, OverflowError, RecursionError) as exc:
        raise ModelError((), f"{source}: {exc}") from exc
    finally:
        loader.dispose()


def read_file(path: Path, *, section: str | None = None) -> Declaration:
    try:
        return read(path.read_text(encoding="utf-8-sig"), str(path), section=section)
    except (OSError, UnicodeError) as exc:
        raise ModelError((), f"Cannot read {path}: {exc}") from exc
