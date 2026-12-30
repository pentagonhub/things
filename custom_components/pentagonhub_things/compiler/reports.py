"""A query binds model publications in one authorized subtree."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, replace
from types import MappingProxyType

from ..formulas import Absent, Cause, Error, Sourced, Unknown, Value
from ..domain.contracts import FieldKey, NodeId
from .indicators import RecordSource, View


@dataclass(frozen=True, slots=True)
class Selection:
    node_id: NodeId
    indicator: str
    view: str | None = None


@dataclass(frozen=True, slots=True)
class Access:
    """Caller-supplied effective node scope and separately readable HA sources."""

    nodes: frozenset[NodeId]
    entities: frozenset[str] = frozenset()

    def __post_init__(self):
        object.__setattr__(self, "nodes", frozenset(self.nodes))
        object.__setattr__(self, "entities", frozenset(self.entities))


@dataclass(frozen=True, slots=True)
class ReportTree:
    nodes: Mapping
    children: Mapping

    def subtree(self, root, access):
        paths = {}
        pending = [(root, (root,))]
        while pending:
            node, path = pending.pop()
            if node not in access.nodes:
                raise PermissionError("Read access required for this subtree")
            paths.setdefault(node, []).append(path)
            pending.extend(
                (child, (*path, child)) for child in reversed(self.children[node])
            )
        return tuple(
            RecordSource(n, tuple(p), self.nodes[n].kind != "thing")
            for n, p in paths.items()
        )


class _Report(Sourced, Mapping):
    """Field access stays lazy, including reports belonging to explicitly selected rooms."""

    def __init__(self, resolver, source):
        self.resolver = resolver
        self.source = source
        self.publications = resolver.binding.hierarchy.nodes[source.node_id].report

    def __getitem__(self, name):
        if name == "reports":
            return self.resolver.collection(self.source.node_id)
        if name not in self.publications:
            raise KeyError(name)
        return self.resolver.read(FieldKey(self.source.node_id, ("report", name)))

    def __contains__(self, name):
        return name in self.publications

    def __iter__(self):
        return iter(self.publications)

    def __len__(self):
        return len(self.publications)


class _Resolver:
    def __init__(self, binding, read):
        self.binding = binding
        self.read = read

    def collection(self, root):
        b = self.binding
        sources = (
            b.sources if root == b.key.node_id else b.hierarchy.subtree(root, b.access)
        )
        return tuple(_Report(self, source) for source in sources)

    def resolve(self, path):
        b = self.binding
        if path == ("reports",):
            return self.collection(b.key.node_id)
        key = FieldKey(b.key.node_id, path)
        return self.read(key) if key in b.dependencies else Absent()


@dataclass(frozen=True, slots=True)
class Query:
    key: Selection
    view: View
    hierarchy: ReportTree
    access: Access
    sources: tuple[RecordSource, ...]
    dependencies: frozenset[FieldKey]

    def evaluate(self, read, *, trace=False):
        result = self.view.formula.evaluate(_Resolver(self, read), trace=trace)
        if self.view.format == "range" and isinstance(result.outcome, Value):
            pair = result.outcome.value
            if not isinstance(pair, tuple) or len(pair) != 2:
                return replace(
                    result,
                    outcome=Error(Cause("invalid_range", "Expected a pair", True)),
                )
            if any(v is None or isinstance(v, (Unknown, Absent)) for v in pair):
                return replace(result, outcome=Unknown())
        return result

    def compute(self, read):
        return self.evaluate(read).outcome


def bind(indicators, fields, hierarchy, access, selections):
    result, scopes = {}, {}
    for selection in selections:
        node = selection.node_id
        if node not in access.nodes or node not in hierarchy.nodes:
            raise PermissionError("Node is not readable")
        indicator = indicators[selection.indicator]
        view = indicator.select(selection.view)
        key = Selection(node, indicator.id, view.id)
        if key in result:
            continue
        paths = view.formula.dependencies
        deps = set()
        sources = ()
        if ("reports",) in paths:
            if node not in scopes:
                scopes[node] = hierarchy.subtree(node, access)
            sources = scopes[node]
            names = {p[-1] for p in paths if p[0] == "reports" and p[-1] != "reports"}
            for source in sources:
                published = hierarchy.nodes[source.node_id].report
                for name in names.intersection(published):
                    deps.add(FieldKey(source.node_id, ("report", name)))
        for path in paths:
            if path[0] == "report":
                own = FieldKey(node, path)
                if own in fields:
                    deps.add(own)
        result[key] = Query(key, view, hierarchy, access, sources, frozenset(deps))
    return MappingProxyType(result)
