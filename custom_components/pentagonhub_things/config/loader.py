"""Build complete, independent site definitions without activating a runtime."""

from __future__ import annotations

from collections.abc import Mapping
from pathlib import Path

from ..domain.contracts import ModelError, Sites, identifier, mapping
from ..domain.definition import ModelDefinition, NodeDefinition
from ..domain.intervals import INTERVAL_SCHEMA
from ..domain.types import resolve_types
from .includes import assemble
from .profiles import Profiles
from .source import Declaration, origins, read, read_file
from .validation import normalize_marker, validate_site


def _presets(raw, path):
    if not isinstance(raw, list):
        raise ModelError(path, "Expected ordered settings presets")
    result = {}
    for index, item in enumerate(raw):
        where = (*path, str(index))
        mapping(item, where, ("id", "name"))
        key = identifier(item.get("id"), (*where, "id"))
        if (
            key in result
            or not isinstance(item.get("name"), str)
            or not item["name"].strip()
        ):
            raise ModelError(where, "Expected a unique named preset")
        result[key] = item["name"]
    return result


def _node(raw, key, kind, path, parent_id):
    if "name" in raw and not isinstance(raw["name"], str):
        raise ModelError((*path, "name"), "Expected text")
    endpoints, max_age = {}, {}
    groups = ()
    if kind == "thing":
        groups = raw.get("groups", [])
        if not isinstance(groups, list):
            raise ModelError((*path, "groups"), "Expected a list of semantic groups")
        for group in groups:
            identifier(group, (*path, "groups"))
        if len(set(groups)) != len(groups):
            raise ModelError((*path, "groups"), "Duplicate semantic membership")
        for role, ref in raw.section("children", path).items():
            where = (*path, "children", role)
            identifier(role, where)
            if isinstance(ref, Declaration):
                ref.check(where, ("entity_id", "max_age"))
                if "max_age" in ref:
                    max_age[role] = ref["max_age"]
                ref = ref.get("entity_id")
            if not isinstance(ref, str):
                raise ModelError(where, "Expected an HA entity ID")
            endpoints[role] = ref
    return NodeDefinition(
        id=key,
        name=raw.get("name"),
        kind=kind,
        path=path,
        parent_id=parent_id,
        groups=groups,
        endpoints=endpoints,
        max_age=max_age,
        marker=normalize_marker(raw["marker"], (*path, "marker")) if "marker" in raw else {},
        geometry={
            k: raw[k]
            for k in ("plan", "placements", "point", "polygon", "icon")
            if k in raw
        },
        **{
            section: raw.section(section, path)
            for section in ("local", "context", "report", "commands")
        },
    )


def _site(site_id, data, types, sources, version):
    path = ("sites", site_id)
    if version == INTERVAL_SCHEMA and "settings_presets" in data:
        raise ModelError((*path, "settings_presets"), "Use memory.by")
    root = _node(data, site_id, "site", path, None)
    nodes = {}

    def visit(owner, owner_path, section, kind, parent=None):
        for key, raw in owner.get(section, {}).items():
            where = (*owner_path, section, key)
            if key in nodes:
                first = nodes[key].path
                raise ModelError(
                    where,
                    f"Duplicate node ID, first at {'.'.join(first)} ({sources[first]})",
                )
            nodes[key] = _node(raw, key, kind, where, parent)
            if kind in ("group", "space"):
                visit(raw, where, "children", kind, key)
            if kind == "space":
                visit(raw, where, "things", "thing", key)

    visit(data, path, "spaces", "space")
    visit(data, path, "groups", "group")
    visit(data, path, "things", "thing")
    model = ModelDefinition(
        schema_version=version,
        root=root,
        nodes=nodes,
        types=types,
        origins=sources,
        indicators=data.get("indicators", {}),
        schedules=data.get("schedules", {}),
        presets=_presets(data.get("settings_presets", []), (*path, "settings_presets")),
    )
    validate_site(model)
    return model


def _located(error, sources):
    path = error.path
    while path and path not in sources:
        path = path[:-1]
    return ModelError(error.path, error.message, error.origin or sources.get(path))


def _definitions(data, file=None, *, expected_version=None):
    assemble(data, file, expected_version=expected_version)
    types = data.section("types", ())
    type_sources = dict(origins(types, ("types",)))
    try:
        named = resolve_types(types)
    except ModelError as exc:
        raise _located(exc, type_sources) from exc
    profiles = Profiles(data.section("profiles", ()))
    sites = data.section("sites", ())
    sites.check(("sites",))
    if "sites" not in data:
        raise ModelError(("sites",), "Missing sites mapping")
    models = {}
    for key, raw in sites.items():
        path = ("sites", key)
        expanded = profiles.expand(raw, "sites", path)
        sources = {path: sites.sources[key], **type_sources}
        sources.update(origins(expanded, path))
        try:
            models[key] = _site(key, expanded, named, sources, data["schema_version"])
        except ModelError as exc:
            raise _located(exc, sources) from exc
    return Sites(models, data["schema_version"])


def parse_definitions(
    text: str, *, source: str = "<string>"
) -> Mapping[str, ModelDefinition]:
    """Read a self-contained V5 configuration. No file lookups are permitted."""
    return _definitions(read(text, source))


def load_definitions(
    path: Path | str, *, expected_version=None
) -> Mapping[str, ModelDefinition]:
    """Resolve a root file and its explicit fragments as one candidate."""
    file = Path(path).resolve()
    return _definitions(read_file(file), file, expected_version=expected_version)
