"""Bind static formula paths to the fields owned by this node and its neighbors."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from dataclasses import dataclass, replace
from types import MappingProxyType

from ..formulas import (
    Absent,
    Cause,
    Error,
    Evaluation,
    EvaluationFailure,
    Formula,
    FormulaEngine,
    FormulaError,
    Projection,
    Value,
    field_argument,
)
from ..domain.contracts import FieldKey, ModelError, NodeId, Path
from ..domain.fields import Field


class _Row(Mapping):
    """Resolve only the publication actually consumed by a selector."""

    def __init__(self, node_id, section, keys, read):
        self.node_id = node_id
        self.section = section
        self.keys_by_name = keys
        self.read = read

    def __getitem__(self, name):
        return self.read(self.keys_by_name[name])

    def __len__(self):
        return len(self.keys_by_name)

    def __iter__(self):
        return iter(self.keys_by_name)


def _readings(rows, field):
    if not isinstance(rows, (tuple, list, Projection)):
        raise EvaluationFailure(
            Cause("invalid_collection", "Expected model neighbors", True)
        )

    def identify(row):
        if not isinstance(row, _Row):
            raise EvaluationFailure(
                Cause("invalid_record", "Expected a model neighbor", True)
            )
        return FieldKey(row.node_id, (row.section, field))

    return Projection(rows, lambda row: row.get(field, Absent()), source=identify)


def profile_environment(*, intervals=False):
    roots = ["local", "parents", "children", "commands"]
    if intervals:
        roots.append("schedules")
    engine = FormulaEngine(roots)
    engine.register_filter("readings", _readings, dependencies=field_argument(0))
    return engine


@dataclass(frozen=True, slots=True)
class Neighbor:
    node_id: NodeId
    section: str
    keys: Mapping[str, FieldKey]


@dataclass(frozen=True, slots=True)
class ModelResolver:
    read: Callable
    direct: Mapping[Path, FieldKey]
    collections: Mapping[str, tuple[Neighbor, ...]]

    def resolve(self, path):
        if len(path) == 1 and path[0] in self.collections:
            return tuple(
                _Row(row.node_id, row.section, row.keys, self.read)
                for row in self.collections[path[0]]
            )
        return self.read(self.direct[path])


@dataclass(frozen=True, slots=True)
class Binding:
    formula: Formula
    field: Field
    direct: Mapping[Path, FieldKey]
    collections: Mapping[str, tuple[Neighbor, ...]]
    dependencies: frozenset[FieldKey]

    def evaluate(self, read, *, trace=False) -> Evaluation:
        resolver = ModelResolver(read, self.direct, self.collections)
        result = self.formula.evaluate(resolver, trace=trace)
        target = self.field.type
        if (
            target
            and isinstance(result.outcome, Value)
            and not target.accepts(result.outcome.value)
        ):
            error = Error(
                Cause("invalid_result", "Result outside declared type", False)
            )
            return replace(result, outcome=error)
        return result

    def compute(self, read):
        return self.evaluate(read).outcome


def bind(formula, field, node, children, available):
    direct = {}
    dependencies = set()
    collections = {}
    path = (*field.path, "expr")
    neighbors = {"parents": (node.parents, "context")}
    if node.kind != "thing":
        neighbors["children"] = (children, "report")

    # A filter adds symbolic paths such as parents.permit, but the resolver
    # can only supply the collection itself. Reject direct reads even when
    # the same formula also uses a valid selector on that collection.
    for dep in formula.input_paths:
        if dep[0] in neighbors and len(dep) != 1:
            raise ModelError(path, f"Use readings for {dep[0]} publications")

    for dep in formula.dependencies:
        if not all(isinstance(part, str) for part in dep):
            raise ModelError(path, "Profile paths require named fields")
        if dep[0] == "schedules":
            if len(dep) != 2 or dep[1] not in node.schedules:
                raise ModelError(path, f"Unknown system schedule {'.'.join(dep)}")
            direct[dep] = node.schedules[dep[1]]
            dependencies.add(direct[dep])
            continue
        if dep[0] in neighbors:
            if len(dep) > 2:
                raise ModelError(path, f"Use readings for {dep[0]} publications")
            continue
        key = FieldKey(node.id, dep)
        if dep[0] == "commands" and (len(dep) != 4 or dep[-1] != "problem"):
            raise ModelError(
                path, "Only commands.<role>.<operation>.problem is readable"
            )
        if key not in available:
            raise ModelError(path, f"Unknown input {'.'.join(dep)}")
        direct[dep] = key
        dependencies.add(key)

    for root, (ids, section) in neighbors.items():
        if (root,) not in formula.dependencies:
            continue
        names = {p[1] for p in formula.dependencies if p[0] == root and len(p) == 2}
        rows = []
        for node_id in ids:
            keys = {}
            for name in names:
                key = FieldKey(node_id, (section, name))
                if key in available:
                    dependencies.add(key)
                    keys[name] = key
            rows.append(Neighbor(node_id, section, MappingProxyType(keys)))
        collections[root] = tuple(rows)
    return Binding(
        formula,
        field,
        MappingProxyType(direct),
        MappingProxyType(collections),
        frozenset(dependencies),
    )


def compile_binding(engine, cache, field, node, children, available):
    text = field.spec["expr"]
    try:
        if text not in cache:
            cache[text] = engine.compile(text)
    except FormulaError as exc:
        raise ModelError((*field.path, "expr"), str(exc)) from exc
    return bind(cache[text], field, node, children, available)
