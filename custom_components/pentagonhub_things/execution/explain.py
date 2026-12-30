"""Build operator facts from executed trace edges for one immutable revision."""

from __future__ import annotations

from dataclasses import dataclass, replace

from ..formulas import Cause, Error, Outcome, Unknown, Value
from ..domain.contracts import FieldKey, NodeId
from ..compiler.indicators import Publication, RecordSource
from ..compiler.reports import Selection


@dataclass(frozen=True, slots=True)
class Fact:
    operation: str
    outcome: Outcome | None = None
    inputs: tuple[Fact, ...] = ()
    field: FieldKey | None = None
    label: str | None = None
    paths: tuple[tuple[NodeId, ...], ...] = ()
    branch: str | None = None
    entity_id: str | None = None
    weight: float | None = None
    decisive: bool = False
    excluded: bool = False
    unit: str | None = None
    failure: str | None = None
    node_name: str | None = None


@dataclass(frozen=True, slots=True)
class Explanation:
    selection: Selection
    outcome: Outcome
    calculation: Fact


def public(outcome):
    """Never copy internal exception messages, HA IDs or chains into public frames."""
    if isinstance(outcome, Error):
        return Error(Cause("calculation_failed", "Calculation failed", False))
    if isinstance(outcome, Unknown):
        return Unknown()
    return outcome


class _Hidden(Exception):
    """Stop expansion at the nearest readable publication."""


def _annotate(op, result, children):
    if op not in ("mean", "min", "max", "any", "all", "common"):
        return children
    # Literal lists have a trace of their construction and per-item outcomes.
    # Link the latter to the original expressions instead of counting them twice.
    if (
        children
        and children[0].operation in ("list", "tuple")
        and len(children[0].inputs) == len(children) - 1
        and all(child.operation == "item:" + op for child in children[1:])
    ):
        children[:] = children[0].inputs
    known = [c for c in children if isinstance(c.outcome, Value)]
    calculated = isinstance(result, Value)
    for i, c in enumerate(children):
        if not isinstance(c.outcome, Value):
            continue
        winner = (
            (op in ("min", "max") and calculated and c.outcome.value == result.value)
            or (op == "any" and c.outcome.value is True)
            or (op == "all" and c.outcome.value is False)
        )
        weight = 1 / len(known) if op == "mean" and calculated and known else None
        children[i] = replace(c, decisive=winner, weight=weight)
    return children


class _Facts:
    def __init__(self, model, access, snapshot, query=None, *, nodes=None):
        self.model = model
        self.query = query
        self.access = access
        self.nodes = query.hierarchy.nodes if query else nodes
        self.snapshot = snapshot
        self.cache = {}

    def field(self, key, paths=()):
        if key.node_id not in self.access.nodes:
            raise _Hidden
        if key in self.cache:
            return replace(self.cache[key], paths=paths)
        node = self.nodes[key.node_id]
        section = key.path[0]
        entity = None
        unit = None
        label = None
        children = ()
        if section == "children":
            entity = node.endpoints[key.path[1]]
            if entity not in self.access.entities:
                raise _Hidden
        elif key in self.model.fields:
            spec = self.model.fields[key].spec
            label = spec.get("name")
            unit = spec.get("unit") or getattr(
                self.model.fields[key].type, "unit", None
            )
            if section == "report":
                label = node.name or node.id
            if key in self.model.bindings:
                binding = self.model.bindings[key]
                evaluation = binding.evaluate(self.snapshot.__getitem__, trace=True)
                try:
                    children = (self.trace(evaluation.trace, binding),)
                except _Hidden:
                    if section != "report":
                        raise
        outcome = self.snapshot[key]
        visible = public(outcome)
        if (
            entity
            and isinstance(outcome, Unknown)
            and outcome.reason in ("unavailable", "invalid observation", "not observed")
        ):
            visible = outcome
        fact = Fact(
            section,
            visible,
            children,
            key,
            label,
            entity_id=entity,
            unit=unit,
            node_name=node.name or node.id,
        )
        self.cache[key] = fact
        return replace(fact, paths=paths)

    def trace(self, trace, binding=None):
        memo = {}

        def visit(index):
            if index not in memo:
                memo[index] = convert(trace.steps[index])
            return memo[index]

        def convert(step):
            op = step.operation
            source = step.source
            if op == "read":
                if binding is not None and step.path in binding.direct:
                    return self.field(binding.direct[step.path])
                if (
                    binding is None
                    and self.query is not None
                    and step.path[0] == "report"
                ):
                    key = FieldKey(self.query.key.node_id, step.path)
                    if key in self.model.fields:
                        return self.field(key, ((key.node_id,),))
            if op == "item:readings":
                if isinstance(source, Publication):
                    return self.field(source.key, source.source.paths)
                if isinstance(source, FieldKey) and source in self.model.fields:
                    return self.field(source)
            if (
                op == "attribute"
                and isinstance(source, RecordSource)
                and step.path != ("reports",)
            ):
                key = FieldKey(source.node_id, ("report", *step.path))
                if key in self.model.fields:
                    return self.field(key, source.paths)
            if op == "attribute" and binding is not None:
                # An anonymous source cannot authorize disclosure of a neighbor.
                if any(
                    key.node_id not in self.access.nodes for key in binding.dependencies
                ):
                    raise _Hidden

            children = [visit(child) for child in step.operands]
            paths = source.paths if isinstance(source, RecordSource) else ()
            if op.startswith("group:"):
                paths = (source,)
            name = op.split(":")[-1]
            if name == "compare":
                name = "compare:" + ",".join(step.path)
            if op.startswith("group:") or (
                op.startswith("item:")
                and children
                and name in ("mean", "min", "max", "any", "all", "common")
            ):
                op = name
            if step.operation == "compare":
                op = name
            if name == "known" or any(c.operation == "known" for c in children):
                children = [
                    replace(c, excluded=True) if isinstance(c.outcome, Unknown) else c
                    for c in children
                ]
            _annotate(name, step.outcome, children)
            label = None
            if paths and paths[0]:
                node = self.nodes[paths[0][-1]]
                label = node.name or node.id
            failure = None
            if isinstance(step.outcome, Error) and step.outcome.cause.code in {
                "invalid_operand",
                "invalid_comparison",
                "division_by_zero",
                "undefined_operand",
                "invalid_test",
                "invalid_collection",
                "dependency_error",
            }:
                failure = step.outcome.cause.code
            branch = step.branch
            if op == "item:on_error" and any(
                isinstance(c.outcome, Error) for c in children
            ):
                branch = "fallback" if not isinstance(step.outcome, Error) else None
            return Fact(
                op,
                public(step.outcome),
                tuple(children),
                label=label,
                paths=paths,
                branch=branch,
                failure=failure,
            )

        return visit(trace.result)


def explain(model, query, snapshot):
    evaluation = query.evaluate(snapshot.__getitem__, trace=True)
    calculation = _Facts(model, query.access, snapshot, query).trace(evaluation.trace)
    outcome = public(evaluation.outcome)
    return Explanation(query.key, outcome, replace(calculation, outcome=outcome))


def explain_lock(model, condition, snapshot, access, nodes):
    binding = model.bindings[condition]
    if snapshot[condition] != Value(False):
        return None
    evaluation = binding.evaluate(snapshot.__getitem__, trace=True)
    try:
        return _Facts(model, access, snapshot, nodes=nodes).trace(
            evaluation.trace, binding
        )
    except _Hidden:
        return None
