"""Site-local containment, semantic memberships and derived filter branches."""

from __future__ import annotations

from collections import defaultdict
from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from graphlib import CycleError, TopologicalSorter
from types import MappingProxyType

from ..domain.contracts import ModelError, NodeKey
from ..domain.definition import ModelDefinition, NodeDefinition


@dataclass(frozen=True, slots=True)
class Hierarchy:
    root: NodeKey
    nodes: Mapping[NodeKey, NodeDefinition]
    parents: Mapping[NodeKey, tuple[NodeKey, ...]]
    children: Mapping[NodeKey, tuple[NodeKey, ...]]
    order: tuple[NodeKey, ...]
    # Spaces share the location hierarchy. Each top-level group starts another.
    branches: Mapping[NodeKey, NodeKey]
    things: Mapping[NodeKey, frozenset[NodeKey]]

    def select(
        self,
        filters: Iterable[NodeKey] = (),
        *,
        within: NodeKey | None = None,
        readable: Iterable[NodeKey] | None = None,
    ) -> frozenset[NodeKey]:
        """Union within each hierarchy, then intersect active scopes. No grants inferred."""
        matches = defaultdict(set)
        for key in filters:
            if key not in self.branches:
                raise ValueError(f"Unknown filter branch {key!r}")
            matches[self.branches[key]].update(self.things[key])
        selected = self.things[self.root if within is None else within]
        if readable is not None:
            selected = selected.intersection(readable)
        return selected.intersection(*matches.values())


def build_hierarchy(definition: ModelDefinition) -> Hierarchy:
    root = (definition.id,)
    nodes = {root: definition.root}
    parents = {root: ()}
    for name, node in definition.nodes.items():
        owner = (definition.id, name)
        nodes[owner] = node
        parent = root if node.parent_id is None else (definition.id, node.parent_id)
        extra = tuple((definition.id, group) for group in node.groups)
        parents[owner] = (parent, *extra)

    children = {key: [] for key in nodes}
    for key, edges in parents.items():
        if key == root:
            continue
        node = nodes[key]
        parent, *groups = edges
        expected = "group" if node.kind == "group" else "space"
        if parent != root and (parent not in nodes or nodes[parent].kind != expected):
            raise ModelError(node.path, f"Invalid {expected} parent {parent!r}")
        if len(set(edges)) != len(edges):
            raise ModelError((*node.path, "groups"), "Duplicate semantic membership")
        for group in groups:
            if (
                node.kind != "thing"
                or group not in nodes
                or nodes[group].kind != "group"
            ):
                raise ModelError((*node.path, "groups"), f"Invalid group {group!r}")
        for parent in edges:
            children[parent].append(key)

    try:
        order = tuple(TopologicalSorter(parents).static_order())
    except CycleError as exc:
        cycle = exc.args[1]
        raise ModelError(nodes[cycle[0]].path, f"Membership cycle {cycle}") from exc

    branches = {}
    for key in order:
        node = nodes[key]
        if node.kind == "space":
            branches[key] = root
        elif node.kind == "group":
            parent = parents[key][0]
            branches[key] = key if parent == root else branches[parent]

    things = {}
    for key in reversed(order):
        if nodes[key].kind == "thing":
            things[key] = frozenset((key,))
        else:
            things[key] = frozenset(t for child in children[key] for t in things[child])
    return Hierarchy(
        root,
        MappingProxyType(nodes),
        MappingProxyType(parents),
        MappingProxyType({key: tuple(ids) for key, ids in children.items()}),
        order,
        MappingProxyType(branches),
        MappingProxyType(things),
    )
