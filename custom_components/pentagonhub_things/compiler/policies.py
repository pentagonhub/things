"""Compile the endpoint and saved-setting rules local to one site."""

from __future__ import annotations

import re
from collections.abc import Mapping
from dataclasses import dataclass
from types import MappingProxyType

from ..domain.contracts import FieldKey, ModelError, mapping
from ..domain.fields import Field
from ..domain.types import ValueType, number
from ..formulas import Formula
from .bindings import Binding
from .graph import FieldGraph
from .hierarchy import Hierarchy
from .schedules import selectors


@dataclass(frozen=True, slots=True)
class Policies:
    adoption: Mapping[FieldKey, FieldKey]
    mismatch: Mapping[FieldKey, Binding]
    deadlines: Mapping[FieldKey, float]
    schedules: Mapping[FieldKey, Formula | None]
    max_age: Mapping[str, float]


def _seconds(raw, path):
    if isinstance(raw, str) and (match := re.fullmatch(r"(\d+(?:\.\d+)?)([smh])", raw)):
        raw = float(match[1]) * {"s": 1, "m": 60, "h": 3600}[match[2]]
    if not number(raw) or raw <= 0:
        raise ModelError(path, "Expected a positive duration")
    return raw


def _freshness(tree):
    windows = {}
    for node in tree.nodes.values():
        for role, raw in node.max_age.items():
            path = (*node.path, "children", role, "max_age")
            entity = node.endpoints.get(role, "")
            if not entity.startswith("sensor."):
                raise ModelError(path, "Freshness requires a sensor")
            age = _seconds(raw, path)
            if age != windows.setdefault(entity, age):
                raise ModelError(
                    path, "Conflicting freshness windows for the same sensor"
                )
    return MappingProxyType(windows)


def mismatch_policy(field):
    path = (*field.path, "on_mismatch")
    raw = field.spec["on_mismatch"]
    if raw in ("report", "enforce"):
        raw = MappingProxyType({"expr": "{{ '" + raw + "' }}"})
    mapping(raw, path, ("expr",))
    if not isinstance(raw.get("expr"), str):
        raise ModelError(path, "Expected mismatch policy")
    return Field(path, raw, ValueType("enum", options=("report", "enforce")))


def compile_policies(tree: Hierarchy, program: FieldGraph, tables) -> Policies:
    adoption, deadlines = {}, {}
    for key, field in program.fields.items():
        spec = field.spec
        if "adopt_from" in spec:
            ref = spec["adopt_from"]
            source = FieldKey(
                key.node_id, tuple(ref.split(".")) if isinstance(ref, str) else ()
            )
            if (
                key not in program.initial
                or program.endpoint_types.get(source) != field.type.primitive
            ):
                raise ModelError(
                    (*field.path, "adopt_from"), "Expected a compatible observation"
                )
            adoption[key] = source
        if not field.route:
            continue
        deadlines[key] = _seconds(
            spec.get("confirm_timeout", 30), (*field.path, "confirm_timeout")
        )
    return Policies(
        MappingProxyType(adoption),
        program.mismatch,
        MappingProxyType(deadlines),
        MappingProxyType(
            selectors(tables, program.fields) if tables is not None else {}
        ),
        _freshness(tree),
    )
