"""Indicator declarations and the model-specific operations allowed in their formulas."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from types import MappingProxyType

from ..formulas import (
    Cause,
    EvaluationFailure,
    Formula,
    FormulaEngine,
    FormulaError,
    Projection,
    ReductionGroup,
    field_argument,
)
from ..formulas import Item, items, omitted
from ..domain.contracts import FieldKey, ModelError, NodeId, Path, mapping


@dataclass(frozen=True, slots=True)
class RecordSource:
    node_id: NodeId
    paths: tuple[tuple[NodeId, ...], ...]
    group: bool


@dataclass(frozen=True, slots=True)
class Publication:
    key: FieldKey
    source: RecordSource


def _readings(records, field):
    """Keep missing slots out of the selection. Never read an unselected value."""

    def stream():
        for item in items(records):
            try:
                row = item.read()
            except EvaluationFailure as exc:
                yield Item.failed(item.source, exc.cause)
                continue
            if not isinstance(row, Mapping) or not isinstance(
                item.source, RecordSource
            ):
                if omitted(row):
                    continue
                raise EvaluationFailure(
                    Cause("invalid_record", "Expected a report collection", True)
                )
            if field in row:
                key = FieldKey(item.source.node_id, ("report", field))
                item = Item(Publication(key, item.source), lambda row=row: row[field])
                # Memoize below the trace wrapper. Both branch results then
                # point to the same publication, including on a repeated read.
                yield _shared(item) if len(item.source.source.paths) > 1 else item

    return Projection.from_items(stream())


def _shared(item):
    """An overlapping membership votes in each branch but reads the field once."""
    result = []

    def read():
        if not result:
            try:
                result.append(item.read())
            except EvaluationFailure as exc:
                result.append(Item.failed(item.source, exc.cause))
        value = result[0]
        return value.read() if isinstance(value, Item) else value

    return Item(item.source, read)


def _by_groups(values):
    # A group owns its own publication alongside the direct members and
    # child groups. Only paths from this query's root reach this tree.
    groups = {}
    direct = {}
    for item in items(values):
        if not isinstance(item.source, Publication):
            raise EvaluationFailure(
                Cause("invalid_group_input", "Expected projected readings", True)
            )
        record = item.source.source
        for path in record.paths:
            branch = path if record.group else path[:-1]
            for i, name in enumerate(branch):
                groups.setdefault(branch[:i], {})[name] = branch[: i + 1]
            direct.setdefault(branch, []).append(item)

    built = {}
    for path in sorted(direct.keys() | groups.keys(), key=len, reverse=True):
        children = tuple(built[p] for p in groups.get(path, {}).values())
        built[path] = ReductionGroup(path, (*direct.get(path, ()), *children))
    # The root group's own reduction is the final filter, without an extra vote.
    if () not in direct and len(groups.get((), {})) == 1:
        return built[next(iter(groups[()].values()))]
    return built.get((), ReductionGroup((), ()))


@dataclass(frozen=True, slots=True)
class View:
    id: str | None
    label: str
    formula: Formula
    format: str | None


@dataclass(frozen=True, slots=True)
class Indicator:
    id: str
    label: str
    views: tuple[View, ...]
    icon: str | None
    unit: str | None
    map: Mapping | None
    color: str | None
    states: Mapping

    def select(self, view_id=None):
        if view_id is None:
            return self.views[0]
        for view in self.views:
            if view.id == view_id:
                return view
        raise KeyError(f"Unknown view {self.id}.{view_id}")


@dataclass(frozen=True, slots=True)
class IndicatorWarning:
    path: Path
    field: str


def _label(raw, key, path):
    label = raw.get("label", key)
    if not isinstance(label, str) or not label.strip():
        raise ModelError((*path, "label"), "Expected a nonempty label")
    return label


def _compile_view(engine, cache, path, spec, name, label, fields, warnings):
    text = spec.get("expr")
    if not isinstance(text, str):
        raise ModelError((*path, "expr"), "Expected a Jinja expression")
    if "format" in spec and spec["format"] != "range":
        raise ModelError((*path, "format"), "Unsupported indicator format")
    try:
        if text not in cache:
            cache[text] = engine.compile(text)
        formula = cache[text]
    except FormulaError as exc:
        raise ModelError((*path, "expr"), str(exc)) from exc
    for dep in formula.input_paths:
        if dep == ("reports",) or (
            dep[0] == "report" and len(dep) == 2 and isinstance(dep[1], str)
        ):
            continue
        raise ModelError(
            (*path, "expr"), "Use report.<field> or the reports collection"
        )
    for dep in sorted(formula.dependencies, key=str):
        if dep[0] == "hierarchy" or len(dep) == 1:
            continue
        if not all(isinstance(k, str) for k in dep) or any(
            k != "reports" for k in dep[1:-1]
        ):
            raise ModelError((*path, "expr"), "Expected a flat report field")
        if dep[-1] not in fields and dep[-1] != "reports":
            warnings.append(IndicatorWarning((*path, "expr"), dep[-1]))
    return View(name, _label(spec, label, path), formula, spec.get("format"))


def _map_style(raw, path):
    mapping(raw, path, ("position", "display"))
    position = raw.get("position", {})
    mapping(position, (*path, "position"), ("x", "y"))
    x, y = position.get("x", "left"), position.get("y", "bottom")
    if x not in ("left", "center", "right"):
        raise ModelError((*path, "position", "x"), "Expected left, center or right")
    if y not in ("top", "center", "bottom"):
        raise ModelError((*path, "position", "y"), "Expected top, center or bottom")
    display = raw.get("display", "value")
    if display not in ("value", "state", "alert"):
        raise ModelError((*path, "display"), "Expected value, state or alert")
    return MappingProxyType({"x": x, "y": y, "display": display})


def compile_indicators(indicators, nodes, base):
    env = FormulaEngine(("report", "reports"))
    env.register_filter("readings", _readings, dependencies=field_argument(0))
    env.register_filter(
        "by_groups", _by_groups, dependencies=lambda call: {("hierarchy",)}
    )
    fields = {name for node in nodes for name in node.report}
    result, cache, warnings = {}, {}, []
    for key, raw in mapping(indicators, base).items():
        path = (*base, key)
        mapping(raw, path, ("expr", "views", "label", "format", "icon", "unit", "map", "color", "states"))
        label = _label(raw, key, path)
        for field in ("icon", "unit"):
            if field in raw and (
                not isinstance(raw[field], str) or not raw[field].strip()
            ):
                raise ModelError((*path, field), "Expected nonempty text")
        style = _map_style(raw["map"], (*path, "map")) if "map" in raw else None
        if "views" in raw:
            if "expr" in raw or "format" in raw:
                raise ModelError(path, "Use either expr or views")
            views = mapping(raw["views"], (*path, "views"))
            if not views:
                raise ModelError((*path, "views"), "Expected at least one view")
            for name, spec in views.items():
                mapping(spec, (*path, "views", name), ("expr", "label", "format"))
            choices = tuple(
                _compile_view(
                    env,
                    cache,
                    (*path, "views", name),
                    spec,
                    name,
                    name,
                    fields,
                    warnings,
                )
                for name, spec in views.items()
            )
        else:
            choices = (
                _compile_view(env, cache, path, raw, None, label, fields, warnings),
            )
        result[key] = Indicator(
            key, label, choices, raw.get("icon"), raw.get("unit"), style,
            raw.get("color"), raw.get("states", MappingProxyType({})),
        )
    return MappingProxyType(result), tuple(warnings)
