"""Field contracts and explicit endpoint addresses, independent of HA services."""

from __future__ import annotations

import re
from collections.abc import Mapping
from dataclasses import dataclass
from typing import NamedTuple

from .contracts import FieldKey, ModelError, Path, identifier, mapping
from .types import CONSTRAINTS, ValueType, resolve_type

# Each operation in the initial adapters has a same-named confirmation field.
POWER = {"is_on": "boolean"}
CLIMATE = {"target_temperature": "number", "hvac_mode": "enum"}
COMMANDS = {"light": POWER, "switch": POWER, "climate": CLIMATE}
READABLE = {
    **COMMANDS,
    "climate": {**CLIMATE, "current_temperature": "number", "hvac_action": "enum"},
    "sensor": {"value": "number"},
    "binary_sensor": {"is_on": "boolean"},
}
SCALAR = {
    "switch": "boolean",
    "binary_sensor": "boolean",
    "sensor": "number",
    "select": "enum",
}
LOCAL_KEYS = (
    "name",
    "domain",
    "device_class",
    "role",
    "adopt_from",
    "write_if",
    "control",
    "group_actions",
    "memory",
    "schedule",
)
VALUE_KEYS = ("expr", "const", "type", *CONSTRAINTS)
MODES = ("off", "heat", "cool", "heat_cool", "auto", "dry", "fan_only")
ACTIONS = (
    "off",
    "heating",
    "cooling",
    "drying",
    "idle",
    "fan",
    "preheating",
    "defrosting",
)


class EndpointField(NamedTuple):
    entity_id: str
    field: str


@dataclass(frozen=True, slots=True)
class Route:
    address: EndpointField
    confirmation: FieldKey
    available: FieldKey


@dataclass(frozen=True, slots=True)
class Option:
    id: str
    name: str


def option_seed(raw, path) -> tuple[Option, ...]:
    mapping(raw, path, ("editable", "initial"))
    if raw.get("editable") is not True:
        raise ModelError((*path, "editable"), "Expected true for an editable list")
    entries = raw.get("initial")
    if not isinstance(entries, (tuple, list)) or not entries:
        raise ModelError((*path, "initial"), "Expected at least one option")
    choices = {}
    for i, entry in enumerate(entries):
        where = (*path, "initial", str(i))
        mapping(entry, where, ("id", "name"))
        key = identifier(entry.get("id"), (*where, "id"))
        if key in choices:
            raise ModelError((*where, "id"), f"Duplicate option {key}")
        name = entry.get("name")
        if not isinstance(name, str) or not name.strip():
            raise ModelError((*where, "name"), "Expected a nonempty option name")
        choices[key] = Option(key, name)
    return tuple(choices.values())


@dataclass(frozen=True, slots=True)
class Field:
    path: Path
    spec: Mapping
    type: ValueType | None
    domain: str | None = None
    route: Route | None = None
    editable_options: tuple[Option, ...] = ()


def endpoint_fields(node, *, base=None, owner=None):
    owner = node.id if owner is None else owner
    path = (*(base or ("nodes", node.id)), "children")
    for role, entity in mapping(node.endpoints, path).items():
        if not isinstance(entity, str) or not re.fullmatch(
            r"[a-z_]+\.[a-z0-9_]+", entity
        ):
            raise ModelError((*path, role), "Invalid entity ID")
        domain = entity.split(".")[0]
        if domain not in READABLE:
            raise ModelError((*path, role), f"Unsupported endpoint domain {domain}")
        for name, primitive in {"available": "boolean", **READABLE[domain]}.items():
            key = FieldKey(owner, ("children", role, name))
            yield key, EndpointField(entity, name), primitive


def _leaf(
    spec,
    path,
    types,
    expected=None,
    domain=None,
    route=None,
    *,
    local=False,
    writable=False,
    part=False,
    intervals=False,
):
    keys = (*VALUE_KEYS, "initial", *LOCAL_KEYS) if local else VALUE_KEYS
    if intervals and local:
        keys = (*keys, "variants", "write_access")
    if route:
        keys = (*keys, "confirm_timeout", "on_mismatch")
    mapping(spec, path, keys)
    for flag in ("control", "group_actions"):
        if flag in spec and (type(spec[flag]) is not bool or not domain or part):
            raise ModelError((*path, flag), "Expected publication flag")
    if (
        not intervals
        and "memory" in spec
        and (spec["memory"] != "preset" or "initial" not in spec or "schedule" in spec)
    ):
        raise ModelError(path, "Expected a preset setting without a schedule")
    if "name" in spec and not isinstance(spec["name"], str):
        raise ModelError((*path, "name"), "Expected text")
    if "role" in spec and (
        not domain or not isinstance(spec["role"], str) or not spec["role"].strip()
    ):
        raise ModelError((*path, "role"), "Expected a local publication role")
    sources = [k for k in ("const", "initial", "expr") if k in spec]
    if len(sources) != 1:
        raise ModelError(
            path,
            "Expected exactly one value source (initial, const or expr as applicable)",
        )
    source = sources[0]
    if intervals:
        for key in ("memory", "variants", "write_access", "schedule"):
            if key in spec and source != "initial":
                raise ModelError((*path, key), "Only saved fields own settings")
        if spec.get("write_access", "control") not in ("control", "configure"):
            raise ModelError((*path, "write_access"), "Expected control or configure")
    if "write_if" in spec and source != "initial":
        raise ModelError((*path, "write_if"), "Only saved settings accept write_if")
    if source == "initial" and not writable:
        raise ModelError((*path, source), "Read-only field")
    if source == "expr" and not isinstance(spec[source], str):
        raise ModelError((*path, source), "Expected a Jinja formula")
    hint = expected
    if hint is None and "type" not in spec:
        if "options" in spec:
            hint = "enum"
        elif any(k in spec for k in ("step", "unit", "min", "max")):
            hint = "number"
    if (
        hint == "enum"
        and "type" not in spec
        and "options" not in spec
        and path[-1] in ("hvac_mode", "hvac_action")
    ):
        constraints = {**spec, "options": MODES if path[-1] == "hvac_mode" else ACTIONS}
    else:
        constraints = spec
    options = ()
    if intervals and isinstance(spec.get("options"), Mapping):
        if source != "initial":
            raise ModelError(
                (*path, "options"), "Only saved fields own editable options"
            )
        options = option_seed(spec["options"], (*path, "options"))
        constraints = {**spec, "options": tuple(item.id for item in options)}
    resolved = None
    if hint or "type" in spec or source == "initial":
        resolved = resolve_type(constraints, types, path, hint)
        if expected and resolved.primitive != expected:
            raise ModelError((*path, "type"), f"Expected {expected}")
        if source != "expr" and not resolved.accepts(spec[source]):
            raise ModelError((*path, source), "Invalid value for resolved field type")
    return Field(path, spec, resolved, domain, route, options)


def _reference(spec, path):
    """A read-only alias inherits its type after the site hierarchy is known."""
    mapping(spec, path, ("ref",))
    ref = spec["ref"]
    if not isinstance(ref, str) or not re.fullmatch(
        r"(?:local|parents)\.[a-z][a-z0-9_]*", ref
    ):
        raise ModelError((*path, "ref"), "Expected local.<field> or parents.<field>")
    return Field(path, spec, None)


def declarations(node, types, *, base=None, owner=None, intervals=False):
    owner = node.id if owner is None else owner
    base = base or ("nodes", node.id)
    for section in ("context", "report"):
        for name, spec in mapping(getattr(node, section), (*base, section)).items():
            path = (*base, section, name)
            if intervals and section == "context" and "ref" in mapping(spec, path):
                yield FieldKey(owner, (section, name)), _reference(spec, path)
                continue
            yield FieldKey(owner, (section, name)), _leaf(spec, path, types)

    for name, spec in mapping(node.local, (*base, "local")).items():
        path = (*base, "local", name)
        domain = mapping(spec, path).get("domain")
        if intervals and "ref" in spec:
            yield FieldKey(owner, ("local", name)), _reference(spec, path)
            continue
        if "domain" in spec and not isinstance(domain, str):
            raise ModelError((*path, "domain"), "Invalid publication domain")
        if domain not in ("light", "climate"):
            if domain is not None and domain not in SCALAR:
                raise ModelError((*path, "domain"), "Unknown publication domain")
            expected = SCALAR.get(domain)
            if domain == "sensor" and spec.get("device_class") == "enum":
                expected = "enum"
            yield (
                FieldKey(owner, ("local", name)),
                _leaf(
                    spec,
                    path,
                    types,
                    expected,
                    domain,
                    local=True,
                    writable=domain in (None, "switch", "select"),
                    intervals=intervals,
                ),
            )
            continue
        mapping(
            spec,
            path,
            (
                "domain",
                "name",
                "fields",
                "capabilities_from",
                "control",
                "group_actions",
            ),
        )
        for flag in ("control", "group_actions"):
            if flag in spec and type(spec[flag]) is not bool:
                raise ModelError((*path, flag), "Expected a boolean")
        if "capabilities_from" in spec:
            ref = spec["capabilities_from"]
            compatible = {domain, "switch"} if domain == "light" else {domain}
            if (
                not isinstance(ref, str)
                or not ref.startswith("children.")
                or node.endpoints.get(ref.removeprefix("children."), "").split(".")[0]
                not in compatible
            ):
                raise ModelError(
                    (*path, "capabilities_from"), "Expected a compatible endpoint"
                )
        if "name" in spec and not isinstance(spec["name"], str):
            raise ModelError((*path, "name"), "Expected text")
        parts = mapping(spec.get("fields"), (*path, "fields"), READABLE[domain])
        if not parts:
            raise ModelError((*path, "fields"), "Expected control fields")
        for part, raw in parts.items():
            target = (*path, "fields", part)
            if "domain" in mapping(raw, target):
                raise ModelError(
                    (*target, "domain"), "Domain belongs to the publication"
                )
            yield (
                FieldKey(owner, ("local", name, part)),
                _leaf(
                    raw,
                    target,
                    types,
                    READABLE[domain][part],
                    domain,
                    local=True,
                    writable=part in COMMANDS[domain],
                    part=True,
                    intervals=intervals,
                ),
            )

    for role, operations in mapping(node.commands, (*base, "commands")).items():
        path = (*base, "commands", role)
        if role not in node.endpoints:
            raise ModelError(path, "Unknown command endpoint role")
        entity = node.endpoints[role]
        allowed = COMMANDS.get(entity.split(".")[0], {})
        if not mapping(operations, path):
            raise ModelError(path, "Expected a named operation")
        for op, spec in operations.items():
            if op not in allowed:
                raise ModelError((*path, op), "Unsupported command operation")
            route = Route(
                EndpointField(entity, op),
                FieldKey(owner, ("children", role, op)),
                FieldKey(owner, ("children", role, "available")),
            )
            yield (
                FieldKey(owner, ("commands", role, op)),
                _leaf(spec, (*path, op), types, allowed[op], route=route),
            )
