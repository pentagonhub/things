"""Bind a local field graph to the explicit edges supplied by its caller."""

from __future__ import annotations

from collections import defaultdict
from collections.abc import Mapping
from dataclasses import dataclass
from graphlib import CycleError
from types import MappingProxyType

from ..formulas import Unknown, Value
from ..reactive import Calculation, ReactiveEngine
from .bindings import Binding, compile_binding, profile_environment
from .references import ReferenceBinding, compile_references
from ..domain.contracts import FieldKey, ModelError, NodeId, mapping
from ..domain.fields import (
    EndpointField,
    Field,
    Route,
    declarations,
    endpoint_fields,
)
from ..domain.types import ValueType


@dataclass(frozen=True, slots=True)
class Neighbors:
    id: NodeId
    kind: str
    parents: tuple[NodeId, ...]
    schedules: Mapping[str, FieldKey] | None = None


@dataclass(frozen=True, slots=True)
class FieldGraph:
    fields: Mapping[FieldKey, Field]
    bindings: Mapping[FieldKey, Binding | ReferenceBinding]
    initial: Mapping[FieldKey, Value]
    observations: Mapping[EndpointField, tuple[FieldKey, ...]]
    routes: Mapping[FieldKey, Route]
    problems: Mapping[FieldKey, FieldKey]
    conditions: Mapping[FieldKey, FieldKey]
    graph: ReactiveEngine[FieldKey]
    endpoint_types: Mapping[FieldKey, str]
    schedule_inputs: Mapping[str, FieldKey]
    mismatch: Mapping[FieldKey, Binding]


def check_diagnostics(program, mismatch, settings=None):
    """A result of dispatch may drive reports, never another dispatch decision."""
    routes, problems, bindings = program.routes, program.problems, program.bindings
    flags = set(problems.values())
    seen = set()
    for binding in [
        *(bindings[k] for k in routes if k in bindings),
        *mismatch.values(),
        *(v for k, v in bindings.items() if k.path[0] == "write_if"),
    ]:
        todo = list(binding.dependencies)
        while todo:
            key = todo.pop()
            if key in flags:
                raise ModelError(
                    (*binding.field.path, "expr"),
                    f"Control decisions cannot depend on a problem flag: {key}",
                )
            if key in seen:
                continue
            seen.add(key)
            if key in bindings:
                todo.extend(bindings[key].dependencies)
            elif settings and key in settings:
                todo.extend(settings[key].dependencies)


def compile_fields(
    nodes, parents, children, types, paths, *, schedule_keys=None, mismatch_policy=None
) -> FieldGraph:
    intervals = schedule_keys is not None
    neighbors = {
        key: Neighbors(key, node.kind, tuple(parents[key]), schedule_keys)
        for key, node in nodes.items()
    }
    fields, routes, owners, endpoint_types = {}, {}, {}, {}
    observations = defaultdict(list)
    for owner, node in nodes.items():
        for key, address, primitive in endpoint_fields(
            node, base=paths[owner], owner=owner
        ):
            endpoint_types[key] = primitive
            observations[address].append(key)
        for key, field in declarations(
            node, types, base=paths[owner], owner=owner, intervals=intervals
        ):
            fields[key] = field
            if route := field.route:
                if route.address in owners:
                    raise ModelError(
                        field.path,
                        f"Operation {route.address} already owned by {owners[route.address]}",
                    )
                owners[route.address] = key
                routes[key] = route
    problems = {key: FieldKey(key.node_id, (*key.path, "problem")) for key in routes}
    available = fields.keys() | endpoint_types.keys() | set(problems.values())
    engine = profile_environment(intervals=intervals)
    formulas, calculations, initial = {}, {}, {}
    bindings = compile_references(fields, parents) if intervals else {}
    for key, ref in bindings.items():
        fields[key] = ref.field
        calculations[key] = Calculation(ref.dependencies, ref.compute)
    for key, field in fields.items():
        if key in bindings:
            continue
        if "initial" in field.spec:
            initial[key] = Value(field.spec["initial"])
        elif "const" in field.spec:
            raw = field.spec["const"]
            value = Unknown() if raw is None else Value(raw)
            calculations[key] = Calculation((), lambda read, v=value: v)
        else:
            binding = compile_binding(
                engine,
                formulas,
                field,
                neighbors[key.node_id],
                children[key.node_id],
                available,
            )
            bindings[key] = binding
            calculations[key] = Calculation(binding.dependencies, binding.compute)
    conditions = {}
    for key in initial:
        field = fields[key]
        if "write_if" not in field.spec:
            continue
        path = (*field.path, "write_if")
        spec = mapping(field.spec["write_if"], path, ("expr",))
        if not isinstance(spec.get("expr"), str):
            raise ModelError(path, "Expected write_if.expr")
        condition = FieldKey(key.node_id, ("write_if", *key.path[1:]))
        binding = compile_binding(
            engine,
            formulas,
            Field(path, spec, ValueType("boolean")),
            neighbors[key.node_id],
            children[key.node_id],
            available,
        )
        conditions[key] = condition
        bindings[condition] = binding
        calculations[condition] = Calculation(binding.dependencies, binding.compute)

    # Mismatch formulas execute outside the graph but read the same site inputs.
    mismatch = {}
    if mismatch_policy:
        for key in routes:
            field = fields[key]
            if "on_mismatch" in field.spec:
                mismatch[key] = compile_binding(
                    engine,
                    formulas,
                    mismatch_policy(field),
                    neighbors[key.node_id],
                    children[key.node_id],
                    available,
                )
    schedule_inputs = {
        dep.path[1]: dep
        for group in (bindings, mismatch)
        for binding in group.values()
        for dep in binding.dependencies
        if dep.path[0] == "schedules"
    }
    try:
        graph = ReactiveEngine(
            initial.keys()
            | endpoint_types.keys()
            | set(problems.values())
            | set(schedule_inputs.values()),
            calculations,
        )
    except CycleError as exc:
        cycle = exc.args[1]
        chain = " -> ".join(map(str, cycle))
        raise ModelError(
            (*fields[cycle[0]].path, "expr"), f"Field cycle {chain}"
        ) from exc

    return FieldGraph(
        MappingProxyType(fields),
        MappingProxyType(bindings),
        MappingProxyType(initial),
        MappingProxyType({k: tuple(v) for k, v in observations.items()}),
        MappingProxyType(routes),
        MappingProxyType(problems),
        MappingProxyType(conditions),
        graph,
        MappingProxyType(endpoint_types),
        MappingProxyType(schedule_inputs),
        MappingProxyType(mismatch),
    )
