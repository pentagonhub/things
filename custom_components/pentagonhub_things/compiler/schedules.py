"""Compile schedule selector formulas."""

from graphlib import CycleError, TopologicalSorter

from ..domain.contracts import FieldKey, ModelError, identifier
from ..domain.schedules import schedule_options
from ..domain.types import ValueType
from ..formulas import FormulaError
from .bindings import profile_environment


def selectors(tables, fields, compatible=ValueType.fits_field):
    order = TopologicalSorter()
    result = {}
    engine = profile_environment()
    for key, field in fields.items():
        if "schedule" not in field.spec:
            continue
        path = (*field.path, "schedule")
        if "initial" not in field.spec or field.type.primitive == "number":
            raise ModelError(path, "Only boolean or enum settings support schedules")
        opts = schedule_options(field.spec["schedule"], path)
        deps = []
        refs = [opts[k] for k in ("initial", "fixed") if k in opts]
        formula = None
        if "expr" in opts:
            try:
                formula = engine.compile(opts["expr"], reference=True)
            except (FormulaError, TypeError) as exc:
                raise ModelError(path, str(exc)) from exc
            refs = formula.reference_ids
            for dep in formula.dependencies:
                source = FieldKey(key.node_id, dep)
                if source not in fields or "initial" not in fields[source].spec:
                    raise ModelError(path, "Selection requires a local setting")
                deps.append(source)
        for ref in refs:
            identifier(ref, path)
            if ref not in tables or not compatible(tables[ref].type, field.type):
                raise ModelError(path, f"Missing or incompatible schedule {ref}")
        result[key] = formula
        order.add(key, *deps)
    try:
        return {k: result[k] for k in order.static_order() if k in result}
    except CycleError as exc:
        raise ModelError(
            (*fields[exc.args[1][0]].path, "schedule"), "Circular schedule selection"
        ) from exc
