"""Resolve metric drawings independently of the renderer and semantic paths."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from math import dist, isfinite, ulp
from types import MappingProxyType

from ..domain.contracts import ModelError, NodeKey, mapping
from ..domain.types import number
from .hierarchy import Hierarchy

Point = tuple[float, float]
Bounds = tuple[float, float, float, float]


@dataclass(frozen=True, slots=True)
class Level:
    name: str
    image: str | None = None


@dataclass(frozen=True, slots=True)
class Marker:
    """Position and outline in the enclosing drawing, including for plan owners."""

    plan: NodeKey
    point: Point
    polygon: tuple[Point, ...]


@dataclass(frozen=True, slots=True)
class Plan:
    image: str | None
    levels: tuple[Level, ...]
    bounds: Bounds | None
    markers: tuple[NodeKey, ...]
    previews: Mapping[NodeKey, Bounds]


@dataclass(frozen=True, slots=True)
class Geometry:
    placements: Mapping
    plans: Mapping[NodeKey, Plan]
    markers: Mapping[NodeKey, Marker]


def coincident(left: Point, right: Point) -> bool:
    """Only compare markers in the same metric frame. Guard the exact 1 cm edge."""
    separation = dist(left, right)
    error = max(ulp(x) for x in (*left, *right))
    return separation == 0 or separation < 0.01 - error


def _metric(value, path):
    try:
        if number(value) and isfinite(value):
            return float(value)
    except OverflowError:
        pass
    raise ModelError(path, "Expected a finite distance in metres")


def _point(raw, path):
    if not isinstance(raw, tuple) or len(raw) != 2:
        raise ModelError(path, "Expected [x, y] in metres")
    return (_metric(raw[0], path), _metric(raw[1], path))


def _add(origin, offset, path):
    return _point((origin[0] + offset[0], origin[1] + offset[1]), path)


def _text(value, path):
    if not isinstance(value, str) or not value.strip():
        raise ModelError(path, "Expected nonempty text")
    return value


def _placements(site):
    base = (*site.path, "placements")
    maps = mapping(site.geometry.get("placements", {}), base)
    for name, spec in maps.items():
        path = (*base, name)
        mapping(spec, path, ("point", "latitude", "longitude"))
        if "point" in spec:
            if name == "default" or len(spec) != 1:
                raise ModelError(path, "Use a point only on a named illustration")
            _point(spec["point"], (*path, "point"))
        else:
            for axis, limit in (("latitude", 90), ("longitude", 180)):
                value = spec.get(axis)
                if not number(value) or not -limit <= value <= limit:
                    raise ModelError(
                        (*path, axis), f"Expected degrees in [-{limit}, {limit}]"
                    )
    return MappingProxyType(dict(maps))


def _image_plan(raw, path, markers):
    mapping(raw, path, ("image", "coordinates", "levels"))
    image = _text(raw.get("image"), (*path, "image"))
    size_path = (*path, "coordinates")
    size = mapping(raw.get("coordinates"), size_path, ("width", "height"))
    width = _metric(size.get("width"), (*size_path, "width"))
    height = _metric(size.get("height"), (*size_path, "height"))
    if width <= 0 or height <= 0:
        raise ModelError(size_path, "Expected positive width and height")
    levels = raw.get("levels", ())
    if not isinstance(levels, tuple):
        raise ModelError((*path, "levels"), "Expected a list of detail levels")
    details = []
    for index, level in enumerate(levels):
        where = (*path, "levels", str(index))
        if isinstance(level, str):
            details.append(Level(_text(level, where)))
            continue
        mapping(level, where, ("name", "image"))
        label = _text(level.get("name"), (*where, "name"))
        override = (
            _text(level["image"], (*where, "image")) if "image" in level else None
        )
        details.append(Level(label, override))
    return Plan(
        image, tuple(details), (0, 0, width, height), markers, MappingProxyType({})
    )


def _overview(children, plans, markers, visible, path):
    previews = {}
    for key in children:
        if key not in plans or key not in markers or plans[key].bounds is None:
            continue
        x, y = markers[key].point
        x0, y0, x1, y1 = plans[key].bounds
        right, bottom = _add((x, y), (x1 - x0, y1 - y0), path)
        previews[key] = (x, y, right, bottom)
    bounds = None
    if previews:
        left, top, right, bottom = zip(*previews.values())
        bounds = (min(left), min(top), max(right), max(bottom))
        _point((bounds[2] - bounds[0], bounds[3] - bounds[1]), path)
    return Plan(None, (), bounds, visible, MappingProxyType(previews))


def _marker(node, frame):
    geo = node.geometry
    path = (*node.path, "point")
    offset = _point(geo.get("point"), path)
    if frame is None:
        raise ModelError(path, "Expected a spatial path to an enclosing plan")
    owner, origin = frame
    point = _add(origin, offset, path)
    polygon = geo.get("polygon", ())
    where = (*node.path, "polygon")
    if "polygon" in geo and (not isinstance(polygon, tuple) or len(polygon) < 3):
        raise ModelError(where, "Expected at least three polygon vertices")
    outline = tuple(
        _add(point, _point(pair, (*where, str(i))), where)
        for i, pair in enumerate(polygon)
    )
    return Marker(owner, point, outline)


def compile_geometry(tree: Hierarchy) -> Geometry:
    frames, markers, layers, plans = {}, {}, {}, {}
    placements = _placements(tree.nodes[tree.root])
    for key in tree.order:
        node = tree.nodes[key]
        geo = node.geometry
        if "icon" in geo:
            _text(geo["icon"], (*node.path, "icon"))
        if node.kind == "group":
            continue
        frame = None if key == tree.root else frames[tree.parents[key][0]]
        if "point" in geo or "polygon" in geo:
            marker = markers[key] = _marker(node, frame)
            layers[marker.plan].append(key)
            frame = marker.plan, marker.point
        if "plan" in geo:
            layers[key] = []
            frame = key, (0.0, 0.0)
        frames[key] = frame

    # The child must know its own extent before contributing a preview to a parent.
    for key in reversed(layers):
        node = tree.nodes[key]
        raw = node.geometry["plan"]
        path = (*node.path, "plan")
        visible = tuple(layers[key])
        if raw == "by_children":
            plans[key] = _overview(tree.children[key], plans, markers, visible, path)
        else:
            plans[key] = _image_plan(raw, path, visible)
    return Geometry(placements, MappingProxyType(plans), MappingProxyType(markers))
