"""Compose the immutable site artifacts and reject competing installation writers."""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from types import MappingProxyType
from typing import NamedTuple

from ..domain.contracts import FieldKey, ModelError, NodeKey, Sites
from ..domain.definition import ModelDefinition
from ..domain.intervals import INTERVAL_SCHEMA, ScheduleDefinition
from ..domain.schedules import Week, compile_week
from .bindings import Binding
from .geometry import Geometry, compile_geometry
from .graph import FieldGraph, check_diagnostics, compile_fields
from .hierarchy import Hierarchy, build_hierarchy
from .indicators import Indicator, IndicatorWarning, compile_indicators
from .policies import Policies, compile_policies, mismatch_policy
from .settings import SettingBinding, compile_settings
from .reports import Access, Query, ReportTree, Selection, bind


class ControlKey(NamedTuple):
    node: NodeKey
    control: str


@dataclass(frozen=True, slots=True)
class Control:
    domain: str
    fields: Mapping[str, FieldKey]
    group_action: bool


@dataclass(frozen=True, slots=True)
class CompiledModel:
    definition: ModelDefinition
    hierarchy: Hierarchy
    program: FieldGraph
    policies: Policies
    controls: Mapping[ControlKey, Control]
    schedules: Mapping[str, Week | ScheduleDefinition]
    settings: Mapping[FieldKey, SettingBinding]
    indicators: Mapping[str, Indicator]
    warnings: tuple[IndicatorWarning, ...]
    geometry: Geometry

    def marker_targets(self, node: NodeKey, indicator: str):
        """Identify views that pass a virtual thermostat's own setpoint through."""
        for view in self.indicators[indicator].views:
            path = view.formula.direct_path
            if not path or path[0] != "report" or view.format:
                continue
            binding = self.program.bindings.get(FieldKey(node, path))
            if not isinstance(binding, Binding):
                continue
            local = binding.formula.direct_path
            if not local or len(local) != 3 or local[0] != "local" or local[2] != "target_temperature":
                continue
            control = self.controls.get(ControlKey(node, local[1]))
            if (
                control and control.domain == "climate"
                and control.fields.get(local[2]) == FieldKey(node, local)
            ):
                yield view.id, local[1]

    def queries(
        self, access: Access, selections: Iterable[Selection]
    ) -> Mapping[Selection, Query]:
        """Bind indicator inputs. The caller still checks disclosure of HA inputs."""
        tree = ReportTree(self.hierarchy.nodes, self.hierarchy.children)
        return bind(self.indicators, self.program.fields, tree, access, selections)

    def candidates(
        self, domain: str, things: Iterable[NodeKey]
    ) -> tuple[ControlKey, ...]:
        """Static candidates only. Runtime authorization, locks and limits still apply."""
        selected = frozenset(things)
        return tuple(
            key
            for key, control in self.controls.items()
            if control.group_action
            and control.domain == domain
            and key.node in selected
        )


def _controls(tree, program):
    publications = {}
    for key, field in program.fields.items():
        if not field.domain:
            continue
        address = ControlKey(key.node_id, key.path[1])
        part = key.path[2] if len(key.path) == 3 else "value"
        publications.setdefault(address, {})[part] = key
    controls = {}
    for address, parts in publications.items():
        node = tree.nodes[address.node]
        spec = node.local[address.control]
        domain = spec["domain"]
        action = (
            node.kind == "thing"
            and domain in ("light", "climate")
            and spec.get("group_actions", True)
            and any(key in program.initial for key in parts.values())
        )
        controls[address] = Control(domain, MappingProxyType(parts), action)
    return MappingProxyType(controls)


def _compile(definition: ModelDefinition) -> CompiledModel:
    tree = build_hierarchy(definition)
    geometry = compile_geometry(tree)
    intervals = definition.schema_version == INTERVAL_SCHEMA
    schedule_keys = (
        {
            name: FieldKey(tree.root, ("schedules", name))
            for name in definition.intervals
        }
        if intervals
        else None
    )
    program = compile_fields(
        tree.nodes,
        tree.parents,
        tree.children,
        definition.types,
        {key: node.path for key, node in tree.nodes.items()},
        schedule_keys=schedule_keys,
        mismatch_policy=mismatch_policy,
    )
    base = definition.root.path
    tables = (
        definition.intervals
        if intervals
        else {
            name: compile_week(raw, definition.types, (*base, "schedules", name))
            for name, raw in definition.schedules.items()
        }
    )
    policies = compile_policies(tree, program, None if intervals else tables)
    settings = (
        compile_settings(program, definition.intervals)
        if intervals
        else MappingProxyType({})
    )
    check_diagnostics(program, policies.mismatch, settings)
    indicators, warnings = compile_indicators(
        definition.indicators, tree.nodes.values(), (*base, "indicators")
    )
    return CompiledModel(
        definition,
        tree,
        program,
        policies,
        _controls(tree, program),
        MappingProxyType(tables),
        settings,
        indicators,
        warnings,
        geometry,
    )


def _claim_operations(model, owners):
    for key, route in model.program.routes.items():
        node = model.hierarchy.nodes[key.node_id]
        path = (*node.path, "children", key.path[1])
        if route.address in owners:
            raise ModelError(
                path,
                f"{route.address.entity_id}.{route.address.field} for {key} "
                f"already owned by {owners[route.address]}",
            )
        location = model.definition.locate(path) or ".".join(path)
        owners[route.address] = f"{key} at {location}"


def compile_models(
    definitions: Mapping[str, ModelDefinition],
) -> Mapping[str, CompiledModel]:
    """Return the whole candidate only after every site and operation has passed."""
    models, owners = {}, {}
    if len({d.schema_version for d in definitions.values()}) > 1:
        raise ModelError(("schema_version",), "Sites must use one schema version")
    for site, definition in definitions.items():
        try:
            if site != definition.id:
                raise ModelError(definition.root.path, f"Expected site ID {site!r}")
            model = _compile(definition)
            _claim_operations(model, owners)
        except ModelError as exc:
            origin = exc.origin or definition.locate(exc.path)
            raise ModelError(exc.path, exc.message, origin) from exc
        models[site] = model
    return Sites(models, getattr(definitions, "schema_version", 5))
