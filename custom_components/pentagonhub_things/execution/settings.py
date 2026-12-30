"""Persistent choices and effective inputs. Only edit a private candidate document."""

from collections.abc import Callable, Mapping
from dataclasses import dataclass
from uuid import uuid4

from ..compiler.bindings import ModelResolver
from ..domain.contracts import FieldKey, ModelError, identifier
from ..domain.schedules import compile_week, schedule_options
from ..domain.types import ValueType
from ..formulas import Cause, Error, Value


@dataclass(frozen=True, slots=True)
class SettingsSchema:
    definition: object
    types: Mapping
    initial: Mapping
    fields: Mapping
    schedules: Mapping
    nodes: Mapping
    parents: Mapping
    order: tuple
    schedule_accepts: Callable[[ValueType, ValueType], bool] = ValueType.compatible
    fallback_to_manual: bool = False

    def allows_schedule(self, schedule_type, key):
        return self.schedule_accepts(schedule_type, self.fields[key].type)

    @classmethod
    def for_site(cls, site):
        tree = site.hierarchy
        return cls(
            site.definition,
            site.definition.types,
            site.program.initial,
            site.program.fields,
            site.policies.schedules,
            tree.nodes,
            tree.parents,
            tree.order,
            schedule_accepts=ValueType.fits_field,
            fallback_to_manual=True,
        )


def node_name(node):
    """The site is already scoped by its document. The root has no local ID."""
    if isinstance(node, str):
        return node
    return "$site" if len(node) == 1 else node[1]


def token_for(key):
    return ".".join((node_name(key.node_id), *key.path))


def plain(x):
    if isinstance(x, Mapping):
        return {k: plain(v) for k, v in x.items()}
    if isinstance(x, (tuple, list)):
        return [plain(v) for v in x]
    return x


def fresh(model):
    cfg = {
        "revision": 0,
        "values": {},
        "choices": {},
        "presets": dict(model.definition.presets),
        "selected": {},
        "tables": {},
        "snapshots": {},
    }
    reconcile(model, cfg)
    return cfg


def options(model, key):
    f = model.fields[key]
    return schedule_options(f.spec["schedule"], f.path)


def usage(cfg, token):
    return {
        k: {
            "selected": v.get("selected") == token,
            "copy": token in v["copies"],
            "active": v["active"]
            and v.get("selected") == token
            and token not in v["copies"],
        }
        for k, v in cfg["choices"].items()
        if v.get("selected") == token or token in v["copies"]
    }


def resolved(data, named):
    week = compile_week(data, named, ("schedules",))
    return {
        **plain(data),
        "type": week.type.primitive,
        **({"options": list(week.type.options)} if week.type.options else {}),
    }


def reconcile(model, cfg):
    for k, v in model.initial.items():
        cfg["values"].setdefault(token_for(k), {"manual": v.value, "memory": {}})
        if k in model.schedules:
            opt = options(model, k)
            cfg["choices"].setdefault(
                token_for(k),
                {"copies": {}, "active": False, "selected": opt.get("initial")},
            )
    yaml = model.definition.schedules
    if cfg["tables"].keys() & yaml.keys():
        raise ValueError("Schedule ID already in use")
    for token in cfg["snapshots"].keys() - yaml.keys():
        if refs := usage(cfg, token):
            new = "user_" + uuid4().hex
            cfg["tables"][new] = cfg["snapshots"][token]
            for name in refs:
                row = cfg["choices"][name]
                if row.get("selected") == token:
                    row["selected"] = new
                if token in row["copies"]:
                    row["copies"][new] = row["copies"].pop(token)
    cfg["snapshots"] = {
        s: resolved(data, model.types) for s, data in yaml.items() if usage(cfg, s)
    }


def effective_presets(model, cfg):
    priority = {v: i for i, v in enumerate(cfg["presets"])}
    active = {}
    for n in model.order:
        choices = [
            cfg["selected"].get(node_name(n)),
            *(active[p] for p in model.parents[n]),
        ]
        active[n] = min((v for v in choices if v), key=priority.get, default=None)
    return active


def store_edit(cfg, model, key, value, active):
    row = cfg["values"][token_for(key)]
    slot = active[key.node_id] if model.fields[key].spec.get("memory") else None
    if slot:
        row["memory"][slot] = value
    else:
        row["manual"] = value


@dataclass(frozen=True, slots=True)
class Conflict:
    key: FieldKey
    kind: str
    reason: str
    source: str | None = None


@dataclass(frozen=True, slots=True)
class Inputs:
    values: dict
    blocked: dict
    presets: dict
    schedules: dict
    conflicts: tuple[Conflict, ...]
    unused: tuple[str, ...]


def calculate(model, cfg, now):
    active = effective_presets(model, cfg)
    values, blocked, schedules = {}, {}, {}
    conflicts = []
    unused = set(cfg["values"])

    def fail(key):
        blocked[key] = Error(
            Cause("incompatible_setting", "Incompatible saved value", False)
        )
        values.pop(key, None)

    for k in model.initial:
        name = token_for(k)
        unused.discard(name)
        row = cfg["values"][name]
        f = model.fields[k]
        slot = active[k.node_id] if f.spec.get("memory") else None
        for dest, v in [(None, row["manual"]), *row["memory"].items()]:
            if reason := f.type.rejection(v):
                conflicts.append(
                    Conflict(k, "manual" if dest is None else "preset", reason, dest)
                )
        value = row["memory"].get(slot, row["manual"])
        if f.type.accepts(value):
            values[k] = value
        else:
            fail(k)
    for key, formula in model.schedules.items():
        row = cfg["choices"][token_for(key)]
        opt = options(model, key)
        token = opt.get("fixed", row.get("selected"))
        if formula:
            direct = {p: FieldKey(key.node_id, p) for p in formula.dependencies}
            result = formula.evaluate(
                ModelResolver(
                    lambda k: blocked[k] if k in blocked else Value(values[k]),
                    direct,
                    {},
                )
            ).outcome
            token = result.value if isinstance(result, Value) else None
        desc = schedules[key] = {
            "active": row["active"],
            "selected": token,
            "editable": opt.get("editable", False),
            "selectable": not formula and "fixed" not in opt,
        }
        if token is None and not formula:
            if "$local" in row["copies"] and desc["editable"]:
                token = "$local"
            elif not row["active"]:
                continue
        reason = "schedule_unavailable"
        try:
            data = cfg["tables"].get(token, model.definition.schedules.get(token))
            if token == "$local":
                data = individual_type(model.fields[key].type)
            if data is None:
                raise ValueError("Schedule unavailable")
            reason = "invalid_schedule"
            week = compile_week(data, model.types, ("schedules",))
            if not model.allows_schedule(week.type, key):
                reason = "schedule_type"
                raise ValueError("Incompatible schedule")
            if token in row["copies"] and desc["editable"]:
                reason = "invalid_schedule_copy"
                week = compile_week(
                    {**data, "rules": row["copies"][token]}, model.types, ("copies",)
                )
                desc["copy"] = True
            current = week.at(now)
            desc["empty"] = current is None
            if row["active"] and current is not None:
                values[key] = current
                blocked.pop(key, None)
        except (ModelError, ValueError, KeyError, TypeError):
            desc["invalid"] = True
            if model.fallback_to_manual:
                desc["warning"] = reason
                continue
            conflicts.append(Conflict(key, "schedule", reason, token))
            if row["active"]:
                fail(key)
    return Inputs(
        values, blocked, active, schedules, tuple(conflicts), tuple(sorted(unused))
    )


def restore_values(model, cfg):
    for key, initial in model.initial.items():
        kind = model.fields[key].type
        row = cfg["values"][token_for(key)]
        row["manual"] = kind.restore(row["manual"], initial.value)
        for slot, value in row["memory"].items():
            row["memory"][slot] = kind.restore(value, initial.value)


def unused_records(model, cfg):
    fields = {token_for(k) for k in model.initial}
    nodes = {node_name(n) for n in model.nodes}
    return {
        name: {k: v for k, v in cfg[name].items() if k not in active}
        for name, active in (
            ("values", fields),
            ("choices", fields),
            ("selected", nodes),
        )
    }


def maintain(model, cfg, inputs, operation):
    defaults = {token_for(k): v.value for k, v in model.initial.items()}
    if operation == "cleanup":
        for section, records in unused_records(model, cfg).items():
            for name in records:
                del cfg[section][name]
    elif operation == "repair":
        for conflict in inputs.conflicts:
            name = token_for(conflict.key)
            if conflict.kind == "schedule":
                del cfg["choices"][name]
            elif conflict.kind == "manual":
                cfg["values"][name]["manual"] = defaults[name]
            else:
                cfg["values"][name]["memory"][conflict.source] = defaults[name]
    else:
        raise ValueError("Unknown maintenance operation")


def explain_conflicts(model, cfg, inputs):
    nodes = model.nodes
    result = []
    for item in inputs.conflicts:
        key = item.key
        path = token_for(key)
        field = model.fields[key]
        source = item.source
        row = cfg["values"][path]
        selected = inputs.presets[key.node_id] if field.spec.get("memory") else None
        selected_slot = selected if selected in row["memory"] else None
        field_type = field.type
        details = {
            "path": path,
            "node": key.node_id,
            "control": nodes[key.node_id].local[key.path[1]].get("name", key.path[1]),
            "field": key.path[2] if len(key.path) > 2 else None,
            "kind": item.kind,
            "reason": item.reason,
            "expected": {
                "type": field_type.primitive,
                **{
                    name: value
                    for name in ("min", "max", "step", "unit", "options")
                    if (value := getattr(field_type, name)) is not None and value != ()
                },
            },
            "initial": model.initial[key].value,
        }
        if item.kind == "schedule":
            table = cfg["tables"].get(
                source, model.definition.schedules.get(source, {})
            )
            details.update(
                source=source,
                source_name=table.get("name"),
                active=bool(inputs.schedules[key]["active"]),
            )
        else:
            details.update(
                source=source,
                source_name=cfg["presets"].get(source),
                saved=row["manual"] if source is None else row["memory"][source],
                active=key in inputs.blocked and selected_slot == source,
            )
        result.append(details)
    return result


def edit_catalog(model, cfg, token, definition):
    identifier(token, ("tables",))
    tables = cfg["tables"]
    if token in model.definition.schedules:
        raise ValueError("YAML schedules are immutable")
    if definition is None:
        if usage(cfg, token):
            raise ValueError("Schedule still in use")
        del tables[token]
    else:
        item = resolved(definition, model.types)
        if token in tables:
            current = compile_week(tables[token], {}, ("tables",))
            if not current.type.compatible(compile_week(item, {}, ("tables",)).type):
                raise ValueError("Cannot change a shared type")
        tables[token] = item


def individual_type(kind):
    return {
        "type": kind.primitive,
        **({"options": list(kind.options)} if kind.options else {}),
    }


def edit_schedule(model, cfg, key, data):
    opt = options(model, key)
    row = cfg["choices"][token_for(key)]
    if "selected" in data:
        token = data["selected"]
        if "expr" in opt or "fixed" in opt:
            raise ValueError("Not selectable")
        if token is not None:
            table = cfg["tables"].get(token, model.definition.schedules.get(token))
            if not model.allows_schedule(
                compile_week(table, model.types, ("tables",)).type, key
            ):
                raise ValueError("Incompatible schedule")
        row["selected"] = token
    if "rules" in data:
        if not opt.get("editable"):
            raise PermissionError("Schedule is not editable")
        token = opt.get("fixed", row.get("selected"))
        if "expr" in opt:
            raise ValueError("No editable selection")
        if token is None:
            token = "$local"
        if data["rules"] is None:
            row["copies"].pop(token, None)
        else:
            table = cfg["tables"].get(token, model.definition.schedules.get(token))
            if token == "$local":
                table = individual_type(model.fields[key].type)
            compile_week({**table, "rules": data["rules"]}, model.types, ("tables",))
            row["copies"][token] = data["rules"]
    if "active" in data:
        if type(data["active"]) is not bool:
            raise ValueError("Invalid schedule mode")
        row["active"] = data["active"]
