"""Bind schema 6 aliases to explicit local fields and direct context edges."""

from dataclasses import dataclass, replace
from graphlib import CycleError, TopologicalSorter

from ..domain.contracts import FieldKey, ModelError
from ..domain.fields import Field
from ..formulas import Evaluation, EvaluationTrace, SourceLocation, TraceStep


@dataclass(frozen=True, slots=True)
class ReferenceBinding:
    field: Field
    source: FieldKey
    owner: FieldKey

    @property
    def dependencies(self):
        return (self.source,)

    @property
    def direct(self):
        return {tuple(self.field.spec["ref"].split(".")): self.source}

    def compute(self, read):
        # Only the declaring field validates the value against its live options.
        return read(self.source)

    def evaluate(self, read, *, trace=False):
        outcome = self.compute(read)
        if not trace:
            return Evaluation(outcome)
        step = TraceStep(
            "read", SourceLocation(1), (), outcome, next(iter(self.direct))
        )
        return Evaluation(outcome, EvaluationTrace((step,), 0))


def compile_references(fields, parents):
    """Resolve chains once. A diamond may forward a single owner by two paths."""
    targets = {}
    for key, field in fields.items():
        if "ref" not in field.spec:
            continue
        scope, name = field.spec["ref"].split(".")
        if scope == "local":
            candidates = [FieldKey(key.node_id, ("local", name))]
        else:
            candidates = [
                FieldKey(node, ("context", name)) for node in parents[key.node_id]
            ]
        targets[key] = tuple(k for k in candidates if k in fields)
        if not targets[key]:
            raise ModelError(
                (*field.path, "ref"), f"Unknown reference {field.spec['ref']}"
            )

    refs = {}
    try:
        for key in TopologicalSorter(targets).static_order():
            if key not in targets:
                continue
            field = fields[key]
            sources = targets[key]
            owners = {refs[k].owner if k in refs else k for k in sources}
            if len(owners) != 1:
                names = ", ".join(sorted(map(str, owners)))
                raise ModelError((*field.path, "ref"), f"Ambiguous reference: {names}")
            owner = owners.pop()
            kind = fields[owner].type
            if kind is None:
                raise ModelError((*field.path, "ref"), f"Untyped source {owner}")
            refs[key] = ReferenceBinding(replace(field, type=kind), sources[0], owner)
    except CycleError as exc:
        cycle = exc.args[1]
        raise ModelError(
            (*fields[cycle[0]].path, "ref"),
            "Reference cycle " + " -> ".join(map(str, cycle)),
        ) from exc
    return refs
