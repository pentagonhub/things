"""Control selection is always scoped to one compiled site."""

from ..execution.controls import Control, Controls, outcome
from ..domain.limits import common_limits
from ..domain.types import ValueType
from .preferences import owner, variant, type_data


class SiteControls(Controls):
    def __init__(self, site, entities, capabilities):
        self.site = site
        self.tree = site.hierarchy
        super().__init__(site.program, self.tree.nodes, settings=site.settings)
        self.entities.update(entities)
        self.capabilities.update(capabilities)
        self.intervals = site.definition.schema_version == 6
        self.live = None

    def common(self, key, kind):
        if kind.primitive != "number":
            return kind
        control = self.publications.get((key.node_id, key.path[1]))
        if (
            not control
            or control.domain != "climate"
            or key.path[-1] != "target_temperature"
        ):
            return kind
        bounds = self.bounds(control)
        if not bounds.get("setpoint", True):
            return None
        if not bounds:
            return kind
        return common_limits(
            kind,
            ValueType(
                "number", bounds.get("min"), bounds.get("max"), bounds.get("step")
            ),
        )

    def valid(self, control, key, v):
        if self.intervals and self.live and key in self.live.types:
            kind = self.common(key, self.live.types[key])
            if kind is None or not kind.accepts(v):
                return False
            if self.model.fields[key].editable_options:
                return True
        return super().valid(control, key, v)

    def authorized(self, control, k, scope, user):
        binding = self.site.settings.get(k)
        if (
            binding
            and binding.write_access == "configure"
            and control.node not in scope.configure
        ):
            return False
        return super().authorized(control, k, scope, user)

    def write_restriction(self, key, inputs):
        if self.intervals and key in inputs.blocked:
            return "unsupported" if key in inputs.conflicts else "unresolved"
        return super().write_restriction(key, inputs)

    def review_field(self, control, name, info, inputs):
        if not self.intervals:
            return super().review_field(control, name, info, inputs)
        key = control.fields[name]
        dest = inputs.destinations.get(key)
        address = (owner(dest), variant(dest)) if dest else None
        targets = sorted(
            self.model.routes[cmd].address for cmd in self.commands.get(key, ())
        )
        return name, address, targets, {k: v for k, v in info.items() if k != "saved"}

    def group_context(self, control, inputs):
        return {} if self.intervals else super().group_context(control, inputs)

    def can_assign(self, control, key, scope, user, inputs, readonly):
        return (
            not readonly
            and self.authorized(control, key, scope, user)
            and key in inputs.schedules
            and key not in inputs.blocked
        )

    def populate(self, rows, scope, user, inputs, readonly, state=None):
        super().populate(rows, scope, user, inputs, readonly, state)
        if not self.intervals:
            return
        for pair, c in self.publications.items():
            row = rows.get(c.node, {}).get("controls", {}).get(c.name)
            if not row:
                if (
                    c.domain not in ("switch", "light", "select", "climate")
                    or not c.spec.get("control", True)
                    or not self.visible(c, scope, user)
                ):
                    continue
                row = rows[c.node]["controls"][c.name] = {
                    "label": c.spec.get("name", c.name),
                    "entity_id": self.entities[pair],
                    "writable_fields": [],
                }
            for name, key in c.fields.items():
                if name not in ("value", "hvac_mode", "target_temperature", "is_on"):
                    continue
                info = row.setdefault("fields", {}).setdefault(name, {})
                info.pop("schedule", None)
                binding = self.site.settings.get(key)
                if binding and binding.schedulable:
                    info["can_assign_schedule"] = self.can_assign(
                        c, key, scope, user, inputs, readonly
                    )
                    info["schedule_type"] = type_data(inputs.types[key])
                if binding and binding.variant:
                    info["variants"] = True
                    # A variant can have a numeric or enum editor without a calendar.
                    if (
                        not binding.schedulable
                        and not self.model.fields[key].editable_options
                    ):
                        info["variant_type"] = type_data(inputs.types[key])
                if self.model.fields[key].editable_options:
                    info["can_edit_options"] = bool(
                        c.node in scope.configure
                        and not readonly
                        and self.authorized(c, key, scope, user)
                    )
                    if key in inputs.values:
                        info["current_label"] = next(
                            x["name"]
                            for x in inputs.options[key]
                            if x["id"] == inputs.values[key]
                        )
                if key in inputs.blocked or not binding:
                    info.update(writable=False, locked=True)
                    if name in row["writable_fields"]:
                        row["writable_fields"].remove(name)
                if key in inputs.conflicts:
                    info["problem"] = "incompatible_limits"
            row["writable"] = bool(row["writable_fields"])

    def _publications(self):
        return {
            key: Control(
                key.node,
                key.control,
                spec.domain,
                spec.fields,
                self.nodes[key.node].local[key.control],
            )
            for key, spec in self.site.controls.items()
        }

    def _candidates(self, domain, allowed):
        for key in self.site.candidates(domain, allowed):
            yield key, self.publications[key]

    def support_changed(self, writes, previous):
        # A saved value isn't directory metadata, but the unsupported flag is.
        for key, value in writes.items():
            control = self.publications.get((key.node_id, key.path[1]))
            if control and self.valid(control, key, value) != self.valid(
                control, key, previous.values.get(key)
            ):
                return True
        return False

    def eligible(self, values, fields):
        return values.keys() <= set(fields)

    def check(self, pair, values, scope, user, inputs, *, native=False):
        edits, decision = super().check(
            pair, values, scope, user, inputs, native=native
        )
        if decision["status"] == "partial":
            reasons = dict.fromkeys(decision["accepted"], "combined_edit_rejected")
            return {}, outcome({}, {**reasons, **decision["rejected"]})
        return edits, decision

    def group_scope(self, request, scope):
        root = request.get("root", self.tree.root)
        dashboard = request.get("dashboard", self.tree.root)
        filters = tuple(sorted(set(request.get("filters", ()))))
        if any(n not in scope.visible for n in (root, dashboard, *filters)):
            raise PermissionError("Unknown branch")
        if root != self.tree.root and root not in self.tree.branches:
            raise ValueError("Expected a site or branch")
        selected = self.tree.select(filters, within=dashboard, readable=scope.read)
        selected &= self.tree.things[root]
        explicit = None
        if "things" in request:
            explicit = tuple(sorted(set(request["things"])))
            if not set(explicit) <= self.tree.things[self.tree.root]:
                raise ValueError("Unknown thing in this site")
            selected = selected.intersection(explicit)
        return selected, (root, dashboard, filters, explicit)
