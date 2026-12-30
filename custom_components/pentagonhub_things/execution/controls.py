"""Control discovery, validation and preview use the same model addresses."""

from collections import defaultdict
from collections.abc import Mapping
from dataclasses import dataclass
from itertools import combinations

from ..domain.contracts import NodeId
from ..formulas import Value
from .capabilities import supports
from .reviews import token

GROUP_FIELDS = {"light": ("is_on",), "climate": ("hvac_mode", "target_temperature")}


class StaleGroupPreview(ValueError):
    """The current action differs from the one the operator reviewed."""


@dataclass(frozen=True, slots=True)
class Control:
    node: NodeId
    name: str
    domain: str
    fields: Mapping
    spec: Mapping

    @property
    def pair(self):
        return self.node, self.name


def outcome(accepted, rejected):
    status = (
        "partial" if accepted and rejected else "accepted" if accepted else "rejected"
    )
    return {"status": status, "accepted": accepted, "rejected": rejected}


class Controls:
    def __init__(self, model, nodes, *, settings=None):
        self.model = model
        self.nodes = nodes
        self.publications = self._publications()
        self.targets = defaultdict(set)
        self.commands = defaultdict(set)
        for cmd, route in model.routes.items():
            todo = [cmd]
            seen = set()
            while todo:
                k = todo.pop()
                if k in seen:
                    continue
                seen.add(k)
                if k in model.initial:
                    self.targets[k].add(route.address.entity_id)
                    self.commands[k].add(cmd)
                if k in model.bindings:
                    todo.extend(model.bindings[k].dependencies)
                if settings and k in settings:
                    todo.extend(settings[k].dependencies)
        self.entities = {}
        self.capabilities = {}
        self.locked = frozenset()

    def _publications(self):
        """The caller may supply precompiled controls instead of scanning fields."""
        publications = {}
        for key, field in self.model.fields.items():
            if field.domain:
                name = key.path[1]
                p = (key.node_id, name)
                spec = self.nodes[p[0]].local[name]
                publications.setdefault(p, Control(*p, field.domain, {}, spec)).fields[
                    key.path[2] if len(key.path) > 2 else "value"
                ] = key
        return publications

    def _candidates(self, domain, allowed):
        for pair, control in self.publications.items():
            if (
                control.node in allowed
                and self.nodes[control.node].kind == "thing"
                and control.domain == domain
                and control.spec.get("group_actions", True)
            ):
                yield pair, control

    def update_locks(self, snapshot):
        locked = frozenset(
            key
            for key, condition in self.model.conditions.items()
            if snapshot[condition] != Value(True)
        )
        changed = self.locked != locked
        self.locked = locked
        return changed

    def visible(self, control, scope, user):
        entity = self.entities.get(control.pair)
        return bool(entity and control.node in scope.read and user.permits(entity))

    def authorized(self, control, k, scope, user):
        return (
            k in self.model.initial
            and control.node in scope.control
            and self.visible(control, scope, user)
            and user.permits(self.entities[control.pair], write=True)
            and all(user.permits(id, write=True) for id in self.targets[k])
        )

    def bounds(self, control):
        if ref := control.spec.get("capabilities_from"):
            return self.capabilities.get(
                self.nodes[control.node].endpoints[ref.split(".")[1]], {}
            )
        return {}

    def valid(self, control, key, v):
        if not self.model.fields[key].type.accepts(v):
            return False
        return supports(self.bounds(control), key.path[-1], v)

    def write_restriction(self, key, inputs):
        if key in self.locked:
            return "locked"
        if inputs.schedules.get(key, {}).get("active"):
            return "scheduled"
        return None

    def group_fields(self, control, authorized, inputs):
        """Describe a saved setting with the same restrictions used on Apply."""
        bounds = self.bounds(control)
        result = {}
        for name, key in authorized.items():
            field = self.model.fields[key].type
            scheduled = inputs.schedules.get(key, {}).get("active")
            info = {"saved": None if scheduled else inputs.values.get(key)}
            if name == "hvac_mode":
                info["options"] = [
                    mode for mode in field.options if supports(bounds, name, mode)
                ]
                if not info["options"]:
                    info["reason"] = "unsupported"
            elif name == "target_temperature":
                info["unit"] = field.unit
                # Keep both step origins. A narrower minimum can change the grid.
                info["constraints"] = [
                    {
                        k: v
                        for k in ("min", "max", "step")
                        if (v := getattr(field, k)) is not None
                    },
                    {
                        k: bounds[k]
                        for k in ("min", "max", "step")
                        if bounds.get(k) is not None
                    },
                ]
                if not bounds.get("setpoint", True):
                    info["reason"] = "unsupported"
            if restriction := self.write_restriction(key, inputs):
                info["reason"] = restriction
            result[name] = info
        return result

    def command_status(self, key, state):
        commands = self.commands.get(key, ())
        if any(command in state.pending for command in commands):
            return "pending"
        if any(
            state.snapshot[self.model.problems[command]] == Value(True)
            for command in commands
        ):
            return "problem"
        return None

    def check(self, pair, values, scope, user, inputs, *, native=False):
        c = self.publications.get(pair)
        if (
            not c
            or not self.visible(c, scope, user)
            or (not native and not c.spec.get("control", True))
        ):
            raise PermissionError("Unknown control")
        if not isinstance(values, dict) or not values:
            raise ValueError("Expected control fields")
        accepted, rejected, edits = {}, {}, {}
        for name, value in values.items():
            k = c.fields.get(name)
            if k is None or not self.authorized(c, k, scope, user):
                rejected[name] = "not_writable"
            elif restriction := self.write_restriction(k, inputs):
                rejected[name] = restriction
            elif not self.valid(c, k, value):
                rejected[name] = "invalid_value"
            else:
                accepted[name] = edits[k] = value
        return edits, outcome(accepted, rejected)

    def group_scope(self, request, scope):
        raise NotImplementedError

    def review_field(self, control, name, info, inputs):
        key = control.fields[name]
        constraints = {k: v for k, v in info.items() if k != "saved"}
        if "options" in constraints:
            constraints["options"] = sorted(constraints["options"])
        destination = (
            inputs.presets[control.node]
            if self.model.fields[key].spec.get("memory")
            else None
        )
        addresses = sorted(
            self.model.routes[cmd].address for cmd in self.commands.get(key, ())
        )
        return name, destination, addresses, constraints

    def group_context(self, control, inputs):
        return {"preset": inputs.presets[control.node]}

    def preview(self, request, scope, user, inputs, instance, state=None):
        domain = request["domain"]
        if domain not in GROUP_FIELDS:
            raise ValueError("Unsupported group action")
        allowed, selection = self.group_scope(request, scope)
        pairs = []
        unavailable = []
        targets = []
        review = []
        for pair, c in self._candidates(domain, allowed):
            authorized = {
                name: k
                for name, k in c.fields.items()
                if self.authorized(c, k, scope, user)
            }
            if not authorized:
                continue
            fields = self.group_fields(c, authorized, inputs)
            writable = [name for name, info in fields.items() if not info.get("reason")]
            if "target_temperature" in writable:
                targets.append(inputs.values.get(c.fields["target_temperature"]))
            row = {
                "thing_id": pair[0],
                "control_id": pair[1],
                "entity_id": self.entities[pair],
                "fields": writable,
                "limits": dict(self.bounds(c)),
                **self.group_context(c, inputs),
                "label": c.spec.get("name", c.name),
                "settings": fields,
            }
            (pairs if writable else unavailable).append(row)
            field_review = [
                self.review_field(c, name, info, inputs)
                for name, info in sorted(fields.items())
            ]
            review.append((pair, row["entity_id"], field_review))
        reviews = {}
        actions = GROUP_FIELDS[domain]
        for size in range(1, len(actions) + 1):
            for action in combinations(actions, size):
                recipients = []
                for pair, entity, fields in sorted(review):
                    selected = [field for field in fields if field[0] in action]
                    if selected:
                        recipients.append((pair, entity, selected))
                payload = (
                    instance,
                    user.user_id,
                    domain,
                    selection,
                    action,
                    recipients,
                )
                reviews[",".join(action)] = token(*payload)
        result = {"reviews": reviews, "recipients": pairs, "unavailable": unavailable}
        if state is not None:
            for row in (*pairs, *unavailable):
                control = self.publications[row["thing_id"], row["control_id"]]
                for name, info in row["settings"].items():
                    if status := self.command_status(control.fields[name], state):
                        info["feedback"] = status
        if targets:
            known = [v for v in targets if v is not None]
            if len(known) != len(targets):
                result["summary"] = {"known": len(known), "total": len(targets)}
            else:
                low, high = min(known), max(known)
                result["summary"] = {
                    "minimum": low,
                    "maximum": high,
                    "common": low if low == high else None,
                }
        return result

    def eligible(self, values, fields):
        return bool(values.keys() & set(fields))

    def apply(self, request, scope, user, inputs, instance):
        values = request["values"]
        actions = GROUP_FIELDS.get(request["domain"], ())
        if not isinstance(values, dict) or not values or values.keys() - set(actions):
            raise ValueError("Expected group action fields")
        preview = self.preview(request, scope, user, inputs, instance)
        recipients = [
            row for row in preview["recipients"] if self.eligible(values, row["fields"])
        ]
        if not recipients or preview["reviews"][
            ",".join(sorted(values))
        ] != request.get("token"):
            raise StaleGroupPreview("Stale or empty preview")
        edits, results = {}, []
        for item in recipients:
            pair = (item["thing_id"], item["control_id"])
            updates, result = self.check(pair, values, scope, user, inputs, native=True)
            edits.update(updates)
            results.append({"thing_id": pair[0], "control_id": pair[1], **result})
        return edits, {"results": results}

    def populate(self, rows, scope, user, inputs, readonly, state=None):
        """Attach controls and group action metadata to authorized directory rows."""
        for pair, c in self.publications.items():
            editable = {
                name: k for name, k in c.fields.items() if k in self.model.initial
            }
            group_fields = {}
            if (
                not readonly
                and pair[0] in scope.control
                and self.nodes[pair[0]].kind == "thing"
                and c.domain in ("light", "climate")
                and c.spec.get("group_actions", True)
            ):
                group_fields = {
                    name: key
                    for name, key in editable.items()
                    if self.authorized(c, key, scope, user)
                }
            if group_fields:
                row = rows[c.node]
                actions = row.setdefault("actions", [])
                if c.domain not in actions:
                    actions.append(c.domain)
                # Publish authorized constraints so open previews can refresh even
                # when a changed device limit leaves the saved value valid.
                row.setdefault("group_settings", {})[c.name] = {
                    name: {k: v for k, v in info.items() if k != "saved"}
                    for name, info in self.group_fields(c, group_fields, inputs).items()
                }
                if state is not None:
                    feedback = {
                        name: status
                        for name, key in group_fields.items()
                        if (status := self.command_status(key, state))
                    }
                    if feedback:
                        row.setdefault("group_feedback", {})[c.name] = feedback
            if not c.spec.get("control", True) or not self.visible(c, scope, user):
                continue
            entity = {
                "label": c.spec.get("name", c.name),
                "entity_id": self.entities[pair],
            }
            if not editable:
                if c.domain in ("sensor", "binary_sensor"):
                    rows[c.node].setdefault("readouts", {})[c.name] = entity
                continue
            meta = {}
            writable = False
            writable_fields = []
            for name, key in editable.items():
                desc = {}
                if readonly or not self.authorized(c, key, scope, user):
                    desc["writable"] = False
                elif key in self.locked:
                    desc.update(writable=False, locked=True)
                else:
                    writable = True
                    if not inputs.schedules.get(key, {}).get("active"):
                        writable_fields.append(name)
                if key in inputs.values and not self.valid(c, key, inputs.values[key]):
                    desc["unsupported"] = True
                if key in inputs.schedules:
                    desc["schedule"] = dict(inputs.schedules[key])
                if desc:
                    meta[name] = desc
            if c.domain == "climate":
                climate = self.group_fields(c, editable, inputs)
                writable_fields = [
                    name for name in writable_fields if not climate[name].get("reason")
                ]
            control = {
                **entity,
                "writable": writable,
                "writable_fields": writable_fields,
            }
            if meta:
                control["fields"] = meta
            rows[c.node]["controls"][c.name] = control
        return rows
