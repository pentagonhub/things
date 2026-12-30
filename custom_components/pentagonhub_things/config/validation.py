"""Check resolved declarations. Graph and formula compilation belong to the compiler."""

from __future__ import annotations

import re
from collections.abc import Mapping

from ..domain.contracts import ModelError, identifier, mapping
from ..domain.definition import ModelDefinition
from ..domain.fields import declarations, endpoint_fields
from ..domain.intervals import INTERVAL_SCHEMA, initial_assignment
from ..domain.schedules import compile_week, schedule_options


def _view(raw, path):
    if not isinstance(raw.get("expr"), str) or not raw["expr"].strip():
        raise ModelError((*path, "expr"), "Expected a Jinja expression")
    if "format" in raw and raw["format"] != "range":
        raise ModelError((*path, "format"), "Unsupported indicator format")


def _style(raw, path):
    for key in ("label", "unit", "icon", "color"):
        if key in raw and (not isinstance(raw[key], str) or not raw[key].strip()):
            raise ModelError((*path, key), "Expected nonempty text")
    if "color" in raw and not re.fullmatch(r"[a-zA-Z][a-zA-Z0-9-]*|#(?:[a-fA-F0-9]{3}|[a-fA-F0-9]{6})", raw["color"]):
        raise ModelError((*path, "color"), "Expected a color name or hex color")


def normalize_marker(raw, path):
    mapping(raw, path, ("indicators",))
    path = (*path, "indicators")
    values = raw.get("indicators")
    if not isinstance(values, list) or not values:
        raise ModelError(path, "Expected a nonempty ordered indicator list")
    rows = []
    for index, entry in enumerate(values):
        where = (*path, str(index))
        row = {"id": entry} if isinstance(entry, str) else entry
        mapping(row, where, ("id", "icon", "label"))
        identifier(row.get("id"), (*where, "id"))
        if "label" in row and not isinstance(row["label"], str):
            raise ModelError((*where, "label"), "Expected text")
        if "icon" in row:
            icon = row["icon"]
            if isinstance(icon, Mapping):
                mapping(icon, (*where, "icon"), ("source",))
                identifier(icon.get("source"), (*where, "icon", "source"))
            elif not isinstance(icon, str) or not icon.strip():
                raise ModelError((*where, "icon"), "Expected an icon or indicator source")
        rows.append(row)
    return {"indicators": rows}


def _indicator(raw, path):
    _style(raw, path)
    if "states" in raw:
        states = raw["states"]
        if not isinstance(states, Mapping) or not states:
            raise ModelError((*path, "states"), "Expected a nonempty state mapping")
        for name, state in states.items():
            where = (*path, "states", name)
            if not name.strip() or not mapping(state, where, ("label", "icon", "color")):
                raise ModelError(where, "Expected a named state with presentation properties")
            _style(state, where)
    if "views" not in raw:
        _view(raw, path)
        return
    if "expr" in raw or "format" in raw:
        raise ModelError(path, "Use either expr or views")
    views = mapping(raw["views"], (*path, "views"))
    if not views:
        raise ModelError((*path, "views"), "Expected at least one view")
    for key, spec in views.items():
        where = (*path, "views", key)
        mapping(spec, where, ("expr", "label", "format"))
        _view(spec, where)


def _schedule(field, tables):
    path = (*field.path, "schedule")
    if "initial" not in field.spec or field.type.primitive == "number":
        raise ModelError(path, "Only boolean or enum settings support schedules")
    options = schedule_options(field.spec["schedule"], path)
    for key in ("initial", "fixed"):
        if key in options:
            name = identifier(options[key], path)
            if name not in tables or not tables[name].type.fits_field(field.type):
                raise ModelError(path, f"Missing or incompatible schedule {name}")


def validate_site(model: ModelDefinition):
    path = model.root.path
    for name, raw in model.indicators.items():
        _indicator(raw, (*path, "indicators", name))
    intervals = model.schema_version == INTERVAL_SCHEMA
    tables = (
        model.intervals
        if intervals
        else {
            name: compile_week(raw, model.types, (*path, "schedules", name))
            for name, raw in mapping(model.schedules, (*path, "schedules")).items()
        }
    )
    for node in (model.root, *model.nodes.values()):
        for index, row in enumerate(node.marker.get("indicators", ())):
            where = (*node.path, "marker", "indicators", str(index))
            if row["id"] not in model.indicators:
                raise ModelError((*where, "id"), f"Unknown indicator {row['id']!r}")
            icon = row.get("icon")
            if isinstance(icon, Mapping) and icon["source"] not in model.indicators:
                raise ModelError((*where, "icon", "source"), f"Unknown indicator {icon['source']!r}")
        for group in node.groups:
            if group not in model.nodes or model.nodes[group].kind != "group":
                raise ModelError(
                    (*node.path, "groups"),
                    f"Unknown semantic group {group!r} in site {model.id}",
                )
        # Validate all endpoints, even those referenced only by a report formula.
        for _ in endpoint_fields(node, base=node.path):
            pass
        for _, field in declarations(
            node, model.types, base=node.path, intervals=intervals
        ):
            if "schedule" in field.spec:
                if intervals:
                    initial_assignment(field, tables)
                else:
                    _schedule(field, tables)
