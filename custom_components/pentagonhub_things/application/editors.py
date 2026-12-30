"""Authorized interval resources. Executed under the site lock, including reads."""

from copy import deepcopy
from dataclasses import replace
from datetime import date, datetime, time, timedelta

from ..domain.contracts import identifier
from ..domain.intervals import compatible
from ..execution import reviews
from ..execution.persistence import Unverified, identical
from ..execution.settings import plain, token_for
from ..scheduling import ScheduleEngine
from . import preferences as prefs, access
from .interval_clock import Minute, aware, output
from .schedules import ScheduleExists, ScheduleInUse

# Required and optional address properties. The editable body always travels as data.
TARGET = "entity_id"
OPS = {
    "setting_list": (TARGET, "field"),
    "setting_save": ("entity_id data", "field variant"),
    "schedule_list": (TARGET, "field variant"),
    "schedule_get": ("id", ""),
    "schedule_create": ("entity_id id data", "field variant"),
    "schedule_save": ("id data token", ""),
    "schedule_delete": ("id token", ""),
    "schedule_promote": ("id token", ""),
    "schedule_preview": ("data", "id entity_id field variant start_date"),
    "field_options_get": (TARGET, "field"),
    "field_options_save": ("entity_id data token", "field"),
    "access_get": ("user", ""),
    "access_save": ("user data token", ""),
}


def validate(data):
    op = data["op"]
    if op not in OPS:
        raise ValueError("Unknown interval operation")
    required, optional = (set(x.split()) for x in OPS[op])
    if not required <= data.keys() or data.keys() - required - optional - {"op"}:
        raise ValueError("Unexpected or incomplete request")
    for key in data.keys() - {"op", "data", "variant"}:
        if not isinstance(data[key], str) or not data[key]:
            raise ValueError("Expected nonempty string")
    if "id" in data:
        identifier(data["id"], ("id",))
    if "variant" in data and type(data["variant"]) not in (str, bool):
        raise ValueError("Invalid variant")
    if op == "schedule_preview" and (
        ("id" in data) == ("entity_id" in data)
        or "id" in data
        and ("field" in data or "variant" in data)
    ):
        raise ValueError("Supply exactly one preview address")
    return op


class Editor:
    def __init__(self, session, user, scope, request):
        self.site = session
        self.user = user
        self.scope = scope
        self.req = request
        self.inputs = session.inputs
        self.controls = session.controls
        self.model = session.model
        self.cfg = session.document["settings"]
        self.admin = self.model.hierarchy.root in scope.configure
        self.now = aware(session.now())

    def token(self, operation, *facts):
        return reviews.token(self.site.instance, self.user.user_id, operation, *facts)

    def field(self):
        pairs = [
            p
            for p, entity in self.controls.entities.items()
            if entity == self.req["entity_id"]
        ]
        if len(pairs) != 1:
            raise PermissionError
        c = self.controls.publications[pairs[0]]
        name = self.req.get("field", "value")
        if (c.domain in ("switch", "select")) == ("field" in self.req):
            raise ValueError("Composite controls require a field")
        key = c.fields.get(name)
        if (
            not c.spec.get("control", True)
            or not self.controls.visible(c, self.scope, self.user)
            or key not in self.inputs.destinations
        ):
            raise PermissionError
        dest = self.inputs.destinations[key]
        if "variant" in self.req:
            dest = self.with_variant(dest, self.req["variant"])
        return c, key, dest

    def with_variant(self, dest, value):
        if not dest.variant or not self.inputs.types[dest.variant[0]].accepts(value):
            raise ValueError("Unknown variant")
        return replace(dest, variant=(dest.variant[0], value))

    def writable(self, c, key):
        return (
            self.controls.authorized(c, key, self.scope, self.user)
            and not self.site.readonly
        )

    def can_assign(self, c, key):
        return self.controls.can_assign(
            c, key, self.scope, self.user, self.inputs, self.site.readonly
        )

    def result(self, key, dest, clock):
        binding = self.model.settings[key]
        row = prefs.record(self.cfg, binding, dest)
        kind = self.inputs.types[key]
        observed, schedule = output(
            row, kind, self.inputs.definitions, clock, self.controls.common(key, kind)
        )
        return row, observed, schedule

    def settings(self):
        c, key, dest = self.field()
        if dest.variant is None:
            raise ValueError("No variants")
        selector = dest.variant[0]
        # A protected resident list never becomes enumerable via a second control.
        if (
            selector in self.inputs.options
            and selector.node_id not in self.scope.configure
        ):
            raise PermissionError
        option_names = {
            item["id"]: item["name"] for item in self.inputs.options.get(selector, ())
        }
        selector_name = self.model.program.fields[selector].spec.get("name")
        clock = Minute(self.now)
        result = []
        for value in prefs.choices(self.inputs.types[selector]):
            address = self.with_variant(dest, value)
            row, observed, summary = self.result(key, address, clock)
            meta = {
                "active": dest == address,
                "effective_value": observed
                if key not in self.inputs.conflicts
                else None,
                "writable": self.writable(c, key)
                and key not in self.controls.locked
                and not summary["active"],
            }
            if selector_name:
                meta["selector_name"] = selector_name
            if value in option_names:
                meta["variant_name"] = option_names[value]
            if summary["active"]:
                meta["compatible"] = summary["compatible"]
                name = row["schedule_id"]
                if self.visible(name, key, address):
                    meta["schedule_name"] = self.inputs.definitions[name].name
            result.append(
                {
                    **{k: v for k, v in self.req.items() if k != "op"},
                    "variant": value,
                    "data": {"value": row["value"], "schedule_id": row["schedule_id"]},
                    "meta": meta,
                }
            )
        return result

    def visible(self, name, key, dest):
        item = self.cfg["schedules"].get(name)
        return name in self.inputs.definitions and (
            not item or item["scope"] == "shared" or item["owner"] == prefs.owner(dest)
        )

    def picker(self):
        _, key, dest = self.field()
        if key not in self.inputs.schedules:
            raise PermissionError
        selected = prefs.record(self.cfg, self.model.settings[key], dest)["schedule_id"]
        rows = []
        for name, definition in self.inputs.definitions.items():
            if not self.visible(name, key, dest):
                continue
            ok = compatible(definition.type, self.inputs.types[key])
            if ok or name == selected:
                rows.append(
                    {
                        "id": name,
                        "name": definition.name,
                        "compatible": ok,
                        "scope": self.cfg["schedules"]
                        .get(name, {})
                        .get("scope", "system"),
                    }
                )
        return rows

    def save_setting(self, cfg):
        c, key, dest = self.field()
        edit = self.req["data"]
        if not isinstance(edit, dict) or not self.writable(c, key):
            raise PermissionError
        row = prefs.record(
            cfg,
            self.model.settings[key],
            dest,
            create=True,
            origins=self.inputs.origins.get(key),
        )
        if edit.keys() == {"value"}:
            if (
                "variant" not in self.req
                or row["schedule_id"] is not None
                or key in self.controls.locked
            ):
                raise PermissionError
            if not self.controls.valid(c, key, edit["value"]):
                raise ValueError("Invalid field value")
            row["value"] = edit["value"]
        elif edit.keys() == {"schedule_id"}:
            if not self.can_assign(c, key):
                raise PermissionError
            name = edit["schedule_id"]
            if name is None:
                if row["schedule_id"] is not None:
                    row["value"] = self.result(key, dest, Minute(self.now))[1]
            else:
                if not isinstance(name, str) or not self.visible(name, key, dest):
                    raise PermissionError
                if not compatible(
                    self.inputs.definitions[name].type, self.inputs.types[key]
                ):
                    raise ValueError("Incompatible schedule")
            row["schedule_id"] = name
        else:
            raise ValueError("Expected exactly one property")

    def schedule(self):
        name = self.req["id"]
        item = self.cfg["schedules"].get(name)
        if not item:
            if name not in self.model.schedules:
                raise PermissionError
            item = {
                "scope": "system",
                "definition": plain(self.model.definition.schedules[name]),
            }
        role = item["scope"]
        definition = self.inputs.definitions[name]
        found = role != "local" and self.admin
        editable = role == "shared" and self.admin
        for key in self.inputs.schedules:
            dest = self.inputs.destinations.get(key)
            if not dest or not self.visible(name, key, dest):
                continue
            c = self.controls.publications.get((key.node_id, key.path[1]))
            if (
                not c
                or not c.spec.get("control", True)
                or not self.controls.visible(c, self.scope, self.user)
            ):
                continue
            if role != "local" and not compatible(
                definition.type, self.inputs.types[key]
            ):
                rows = self.cfg["values"].get(token_for(key), ())
                if not any(
                    r["memory"] == prefs.owner(dest)["memory"]
                    and r["schedule_id"] == name
                    and prefs.matches_binding(
                        self.model.settings[key], r, self.inputs.types
                    )
                    for r in rows
                ):
                    continue
            found = True
            if role == "local":
                editable = self.writable(c, key)
            break
        if not found:
            raise PermissionError
        meta = {
            "scope": role,
            "editable": editable and not self.site.readonly,
            "type": prefs.type_data(definition.type),
        }
        result = {"id": name, "data": item["definition"], "meta": meta}
        if meta["editable"]:
            result["token"] = self.token("schedule_save", name, item)
            if not prefs.references(self.cfg, name):
                meta["delete_token"] = self.token("schedule_delete", name, item)
            if role == "local" and self.admin:
                meta["promotion_token"] = self.token("schedule_promote", name, item)
        return result

    def new_definition(self):
        c, key, dest = self.field()
        if key not in self.inputs.schedules or not self.writable(c, key):
            raise PermissionError
        definition, data = prefs.validated(
            self.req["data"], self.model.definition.types
        )
        if not compatible(definition.type, self.inputs.types[key]):
            raise ValueError("Incompatible schedule type")
        item = {"scope": "local", "owner": prefs.owner(dest), "definition": data}
        if key in self.inputs.origins:
            item["origins"] = dict(self.inputs.origins[key])
        return definition, item

    def preview(self):
        if "id" in self.req:
            original = self.schedule()
            definition, data = prefs.validated(
                self.req["data"], self.model.definition.types
            )
            if not original["meta"]["editable"] and not identical(
                self.req["data"], original["data"]
            ):
                raise PermissionError
            if definition.type != self.inputs.definitions[self.req["id"]].type:
                raise ValueError("Changed type")
        else:
            definition, _ = self.new_definition()
        day = (
            date.fromisoformat(self.req["start_date"])
            if "start_date" in self.req
            else self.now.date() - timedelta(days=self.now.weekday())
        )
        start = datetime.combine(day, time.min, self.now.tzinfo)
        engine = ScheduleEngine(definition.program, self.now.tzinfo)
        return [
            {
                "start": s.start.astimezone(self.now.tzinfo).isoformat(),
                "end": s.end.astimezone(self.now.tzinfo).isoformat(),
                "value": s.value,
            }
            for s in engine.timeline(start, start + timedelta(days=7))
        ]

    def edit_schedule(self, cfg):
        op = self.req["op"]
        name = self.req["id"]
        if op == "schedule_create":
            _, item = self.new_definition()
            if name in self.inputs.definitions:
                raise ScheduleExists
            cfg["schedules"][name] = item
            return
        review = self.schedule()
        meta = review["meta"]
        if not meta["editable"]:
            raise PermissionError
        item = cfg["schedules"][name]
        if op == "schedule_save":
            reviews.verify(self.req["token"], review["token"])
            definition, data = prefs.validated(
                self.req["data"], self.model.definition.types
            )
            if definition.type != self.inputs.definitions[name].type:
                raise ValueError("Changed type")
            item["definition"] = data
        elif op == "schedule_promote":
            if not self.admin:
                raise PermissionError
            reviews.verify(self.req["token"], meta.get("promotion_token"))
            item["scope"] = "shared"
            del item["owner"]
            item.pop("origins", None)
        elif op == "schedule_delete":
            if uses := prefs.references(cfg, name):
                raise ScheduleInUse(len(uses))
            reviews.verify(self.req["token"], meta["delete_token"])
            del cfg["schedules"][name]

    def options(self, cfg=None):
        c, key, _ = self.field()
        if (
            key not in self.inputs.options
            or c.node not in self.scope.configure
            or not self.writable(c, key)
        ):
            raise PermissionError
        address = token_for(key)
        entries = self.cfg["options"][address]
        token = self.token("field_options_save", address, entries)
        if cfg is None:
            return {
                "token": token,
                "data": entries,
                "meta": {"current": self.inputs.values[key]},
            }
        reviews.verify(self.req["token"], token)
        prefs.update_options(cfg, address, self.req["data"], self.inputs.values[key])

    def grants(self, doc=None):
        if not self.user.admin:
            raise PermissionError
        subject = self.req["user"]
        if subject not in self.site.active_users:
            raise ValueError("Unknown user")
        tree = self.model.hierarchy
        raw = self.site.document["access"]["users"].get(subject, {})
        token = self.token("access_save", subject, raw)
        if doc is None:
            sources = access.sources(tree, raw)
            return {
                "token": token,
                "data": raw,
                "meta": {
                    "sources": {
                        ".".join(node): {
                            level: [".".join(k) for k in entries]
                            for level, entries in levels.items()
                        }
                        for node, levels in sources.items()
                    }
                },
            }
        reviews.verify(self.req["token"], token)
        data = self.req["data"]
        if not access.valid_access(
            {"revision": 0, "users": {subject: data}}, intervals=True
        ):
            raise ValueError("Invalid direct grants")
        users = doc["access"]["users"]
        users.pop(subject, None)
        if "site" in data:
            access.assign(users, tree, subject, tree.root, data["site"])
        for name, entry in data.get("groups", {}).items():
            key = (*tree.root, name)
            if key not in tree.branches or tree.nodes[key].kind != entry["kind"]:
                raise ValueError("Unknown branch")
            access.assign(users, tree, subject, key, entry["permission"])


async def execute(site, user, scope, request):
    op = validate(request)
    editor = Editor(site, user, scope, request)
    reads = {
        "setting_list": editor.settings,
        "schedule_list": editor.picker,
        "schedule_get": editor.schedule,
        "schedule_preview": editor.preview,
        "field_options_get": editor.options,
        "access_get": editor.grants,
    }
    if op in reads:
        return deepcopy(reads[op]())
    if site.readonly:
        raise Unverified("Storage requires recovery")
    doc = deepcopy(site.document)
    cfg = doc["settings"]
    if op == "access_save":
        editor.grants(doc)
    elif op == "field_options_save":
        editor.options(cfg)
    elif op == "setting_save":
        editor.save_setting(cfg)
    else:
        editor.edit_schedule(cfg)
    if not identical(doc, site.document):
        await site._commit(doc)
