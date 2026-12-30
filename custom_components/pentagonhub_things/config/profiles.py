"""Resolve category-qualified profile references and ordered, recursive overrides."""

from __future__ import annotations

from graphlib import CycleError, TopologicalSorter

from ..domain.contracts import ModelError
from .includes import BRANCHES
from .source import Declaration

COMMON = ("extends", "local", "context", "report")
NODE = (*COMMON, "name", "icon")
ALLOWED = {
    "nodes": COMMON,
    "sites": (
        *NODE,
        "groups",
        "spaces",
        "things",
        "plan",
        "placements",
        "indicators",
        "schedules",
        "settings_presets",
    ),
    "spaces": (*NODE, "children", "things", "plan", "point", "polygon"),
    "groups": (*NODE, "children"),
    "things": (*NODE, "children", "groups", "commands", "point", "polygon", "marker"),
    "indicators": (
        "extends",
        "label",
        "expr",
        "views",
        "unit",
        "format",
        "icon",
        "color",
        "states",
        "map",
    ),
}


def _merge(left, right, *, composing=False):
    result = Declaration()
    for data in (left, right):
        for key, value in data.items():
            if composing and key == "extends":
                continue
            if isinstance(result.get(key), Declaration) and isinstance(
                value, Declaration
            ):
                value = _merge(result[key], value)
            result.put(key, value, data.sources[key])
    return result


class Profiles:
    def __init__(self, catalog: Declaration):
        for category, entries in catalog.items():
            entries.check(("profiles", category))
        self._templates = {
            (category, key): entries[key]
            for category, entries in catalog.items()
            for key in entries
        }
        self._resolved = {}
        graph = TopologicalSorter()
        for ref, raw in self._templates.items():
            category, _ = ref
            path = ("profiles", *ref)
            graph.add(ref, *self._dependencies(raw, category, path))
        try:
            for ref in graph.static_order():
                self._resolved[ref] = self._compose(
                    self._templates[ref], ref[0], ("profiles", *ref)
                )
        except CycleError as exc:
            cycle = exc.args[1]
            ref = cycle[0]
            source = (
                self._templates[ref].sources.get("extends")
                or catalog[ref[0]].sources[ref[1]]
            )
            chain = " -> ".join(".".join(key) for key in cycle)
            raise ModelError(
                ("profiles", *ref), f"Profile cycle: {chain}", source
            ) from exc

    def _bases(self, raw, category, path):
        refs = raw.get("extends", [])
        if isinstance(refs, str):
            refs = [refs]
        source = raw.sources.get("extends")
        if not isinstance(refs, list) or not all(isinstance(k, str) for k in refs):
            raise ModelError(
                (*path, "extends"), "Expected a profile name or list", source
            )
        for name in refs:
            if category != "indicators" and name.startswith("nodes."):
                ref = ("nodes", name.removeprefix("nodes."))
            else:
                ref = (category, name)
            if ref not in self._templates:
                raise ModelError(
                    (*path, "extends"),
                    f"Unknown profile {name!r} in profiles.{ref[0]}",
                    source,
                )
            yield ref

    def _dependencies(self, raw, category, path):
        """Check unused definitions too, including inheritance inside their branches."""
        raw.check(path, ALLOWED[category])
        for section in ("local", "context", "report", "commands", "views"):
            fields = raw.section(section, path)
            fields.check((*path, section))
            for key in fields:
                fields.section(key, (*path, section))
        yield from self._bases(raw, category, path)
        for key, child_category in BRANCHES.get(category, {}).items():
            entries = raw.section(key, path)
            entries.check((*path, key))
            for name, child in entries.items():
                yield from self._dependencies(child, child_category, (*path, key, name))

    def _compose(self, raw, category, path):
        result = Declaration()
        for ref in self._bases(raw, category, path):
            result = _merge(result, self._resolved[ref], composing=True)
        return _merge(result, raw, composing=True)

    def expand(self, raw, category, path):
        # Merge the containing node first. Its override may replace a child's bases.
        raw.check(path, ALLOWED[category])
        result = self._compose(raw, category, path)
        for key, child_category in BRANCHES.get(category, {}).items():
            if key not in result:
                continue
            entries = result.section(key, path)
            children = Declaration()
            entries.check((*path, key))
            for name, child in entries.items():
                expanded = self.expand(child, child_category, (*path, key, name))
                children.put(name, expanded, entries.sources[name])
            result.put(key, children, result.sources[key])
        return result
