"""Version 2 installation records. All mutations operate on a private candidate."""

from dataclasses import asdict, replace
from uuid import uuid4

from ..domain.contracts import identifier
from ..domain.fields import option_seed
from ..domain.intervals import compile_interval
from ..domain.types import resolve_type
from ..execution.settings import plain, token_for


def fresh():
    return dict(
        revision=0, values={}, options={}, retired={}, schedules={}, snapshots={}
    )


def type_data(kind):
    if kind.primitive == "boolean":
        return "boolean"
    return {
        "type": kind.primitive,
        **{
            key: plain(val)
            for key, val in asdict(kind).items()
            if key != "primitive" and val is not None and val != ()
        },
    }


def validated(data, types=None):
    """Normalize named types to a standalone definition for recovery and sharing."""
    if not isinstance(data, dict):
        raise ValueError("Expected schedule definition")
    raw = data.get("type")
    if isinstance(raw, dict):
        if set(raw) - {"type", "options", "unit", "min", "max", "step"}:
            raise ValueError("Invalid type")
        kind = resolve_type(raw, {}, ("type",))
        compiled = compile_interval(
            {**data, "type": "resolved"}, {"resolved": kind}, ()
        )
    else:
        compiled = compile_interval(data, types or {}, ())
    return compiled, {**data, "type": type_data(compiled.type)}


def owner(destination):
    return {
        "field": token_for(destination.field),
        "memory": {token_for(k): v for k, v in destination.memory},
    }


def variant(destination):
    if destination.variant is None:
        return {}
    key, value = destination.variant
    return {token_for(key): value}


def record(cfg, binding, destination, *, create=False, origins=None):
    address = owner(destination)
    choice = variant(destination)
    rows = cfg["values"].get(address["field"], [])
    for row in rows:
        if row["memory"] == address["memory"] and row["variant"] == choice:
            return row
    row = {
        "memory": address["memory"],
        "variant": choice,
        "value": binding.initial.value,
        "schedule_id": binding.initial.schedule_id,
    }
    if create:
        if origins:
            row["origins"] = dict(origins)
        cfg["values"].setdefault(address["field"], []).append(row)
    return row


def references(cfg, name):
    return [
        row
        for rows in cfg["values"].values()
        for row in rows
        if row["schedule_id"] == name
    ]


def sync_snapshots(model, cfg):
    wanted = {row["schedule_id"] for rows in cfg["values"].values() for row in rows}
    cfg["snapshots"] = {
        name: {
            **plain(model.definition.schedules[name]),
            "type": type_data(model.schedules[name].type),
        }
        for name in wanted
        if name in model.schedules
    }


def choices(kind):
    return (False, True) if kind.primitive == "boolean" else kind.options


def matches_binding(binding, row, types):
    def matches(part, keys):
        return part.keys() == {token_for(k) for k in keys} and all(
            types[k].accepts(part[token_for(k)]) for k in keys
        )

    return matches(row["memory"], binding.memory) and matches(
        row["variant"], (binding.variant,) if binding.variant else ()
    )


def effective_types(model, cfg):
    result = {k: f.type for k, f in model.program.fields.items() if f.type}
    for k in model.settings:
        if model.program.fields[k].editable_options:
            result[k] = replace(
                result[k], options=tuple(v["id"] for v in cfg["options"][token_for(k)])
            )
    return result


def reconcile(model, cfg):
    """Seed editable lists just once and repair only matching saved records."""
    catalog = cfg["schedules"]
    if catalog.keys() & model.schedules.keys():
        raise ValueError("System and user schedules share an ID")
    for key in model.settings:
        seed = model.program.fields[key].editable_options
        if seed:
            cfg["options"].setdefault(token_for(key), [asdict(v) for v in seed])
    types = effective_types(model, cfg)
    for key, binding in model.settings.items():
        kind = types[key]
        initial = binding.initial.value
        if not kind.accepts(initial):
            initial = kind.options[0]
        for row in cfg["values"].get(token_for(key), ()):
            if matches_binding(binding, row, types):
                row["value"] = kind.restore(row["value"], initial)
                if not binding.schedulable:
                    row["schedule_id"] = None
    for name, definition in cfg["snapshots"].items():
        if name not in model.schedules and (affected := references(cfg, name)):
            new = "recovered_" + uuid4().hex
            catalog[new] = {"scope": "shared", "definition": definition}
            for row in affected:
                row["schedule_id"] = new
    sync_snapshots(model, cfg)


def update_options(cfg, field, entries, current):
    option_seed({"editable": True, "initial": entries}, ("options",))
    before = {item["id"] for item in cfg["options"][field]}
    after = {item["id"] for item in entries}
    removed = before - after
    if current not in after or after.intersection(cfg["retired"].get(field, ())):
        raise ValueError("Active or retired option")
    cfg["options"][field] = entries
    if not removed:
        return
    cfg["retired"].setdefault(field, []).extend(sorted(removed))
    for key, rows in cfg["values"].items():
        rows[:] = [
            r
            for r in rows
            if all(
                r.get(part, {}).get(field) not in removed
                for part in ("memory", "variant", "origins")
            )
        ]
        if key == field:
            for row in rows:
                if row["value"] in removed:
                    row["value"] = current
    for name, item in tuple(cfg["schedules"].items()):
        if (
            item.get("owner", {}).get("memory", {}).get(field) in removed
            or item.get("origins", {}).get(field) in removed
        ):
            del cfg["schedules"][name]


def unused(model, cfg):
    types = effective_types(model, cfg)
    bindings = {token_for(k): b for k, b in model.settings.items()}
    stale = {}
    for name, rows in cfg["values"].items():
        bad = [
            r
            for r in rows
            if name not in bindings or not matches_binding(bindings[name], r, types)
        ]
        if bad:
            stale[name] = bad
    options = {
        k: v
        for k, v in cfg["options"].items()
        if k not in bindings
        or not model.program.fields[bindings[k].field].editable_options
    }
    local = {}
    for name, item in cfg["schedules"].items():
        if item["scope"] != "local":
            continue
        address = item["owner"]
        b = bindings.get(address["field"])
        if (
            b is None
            or not b.schedulable
            or set(address["memory"]) != {token_for(k) for k in b.memory}
            or any(
                not types[k].accepts(address["memory"][token_for(k)]) for k in b.memory
            )
        ):
            local[name] = item
    return {"values": stale, "options": options, "schedules": local}


def cleanup(model, cfg):
    removed = unused(model, cfg)
    for key, rows in removed["values"].items():
        cfg["values"][key] = [r for r in cfg["values"][key] if r not in rows]
    for key in removed["options"]:
        del cfg["options"][key]
        cfg["retired"].pop(key, None)
    for name in removed["schedules"]:
        if not references(cfg, name):
            del cfg["schedules"][name]
    sync_snapshots(model, cfg)


def valid(cfg):
    try:
        if (
            not isinstance(cfg, dict)
            or cfg.keys() != fresh().keys()
            or type(cfg["revision"]) is not int
            or cfg["revision"] < 0
        ):
            return False
        if any(not isinstance(v, dict) for k, v in cfg.items() if k != "revision"):
            return False
        for field, entries in cfg["options"].items():
            option_seed({"editable": True, "initial": entries}, (field,))
            retired = cfg["retired"].get(field, [])
            if not isinstance(retired, list) or any(
                x["id"] in retired for x in entries
            ):
                return False
            for id_ in retired:
                identifier(id_, (field,))
        if (
            cfg["retired"].keys() - cfg["options"].keys()
            or cfg["snapshots"].keys() & cfg["schedules"].keys()
        ):
            return False
        for name, item in cfg["schedules"].items():
            identifier(name, ())
            if item["scope"] == "local":
                if (
                    set(item) - {"origins"} != {"scope", "owner", "definition"}
                    or not _selector(item.get("origins", {}))
                    or set(item["owner"]) != {"field", "memory"}
                    or not isinstance(item["owner"]["field"], str)
                    or not _selector(item["owner"]["memory"])
                ):
                    return False
            elif item["scope"] != "shared" or set(item) != {"scope", "definition"}:
                return False
            validated(item["definition"])
        for name, raw in cfg["snapshots"].items():
            identifier(name, ())
            validated(raw)
        for field, rows in cfg["values"].items():
            seen = set()
            if not isinstance(rows, list):
                return False
            for row in rows:
                if (
                    set(row) - {"origins"}
                    != {"memory", "variant", "value", "schedule_id"}
                    or not _selector(row.get("origins", {}))
                    or not _selector(row["memory"])
                    or not _selector(row["variant"])
                    or len(row["variant"]) > 1
                ):
                    return False
                item_key = tuple(
                    tuple(sorted(row[k].items())) for k in ("memory", "variant")
                )
                if item_key in seen or type(row["value"]) not in (
                    int,
                    float,
                    bool,
                    str,
                ):
                    return False
                seen.add(item_key)
                name = row["schedule_id"]
                if name is not None and name not in cfg["snapshots"]:
                    item = cfg["schedules"][name]
                    if item["scope"] == "local" and item["owner"] != {
                        "field": field,
                        "memory": row["memory"],
                    }:
                        return False
        return True
    except (KeyError, TypeError, ValueError, AttributeError, OverflowError):
        return False


def _selector(data):
    return isinstance(data, dict) and all(
        isinstance(k, str) and type(v) in (str, bool) for k, v in data.items()
    )
