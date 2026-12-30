"""Public site addresses, authorized directories and explicit JSON conversions."""

from math import isfinite
from ..application import editors

from ..execution.persistence import identical
from ..execution.settings import plain
from ..formulas import Absent, Error, Value


def address(node):
    return ".".join(node)


def resolve(session, value):
    if not isinstance(value, str):
        raise ValueError("Expected a qualified node")
    key = tuple(value.split("."))
    if key not in session.model.hierarchy.nodes:
        raise PermissionError("Invalid node in this site")
    return key


def site_summary(session, user):
    scope = session.scope(user)
    if not scope.visible:
        return None
    definition = session.model.definition
    return {
        "site_id": definition.id,
        "instance": session.instance,
        "indicators": {
            key: (
                {"views": [v.id for v in item.views]}
                if item.views[0].id is not None
                else {}
            )
            for key, item in session.model.indicators.items()
        }
        if session.model.hierarchy.root in scope.read
        else {},
        "name": definition.root.name or definition.id,
        "placements": plain(session.model.geometry.placements),
        "readable": (definition.id,) in scope.read,
    }


def geometry(session, visible):
    geo = session.model.geometry
    plans = {
        address(key): {
            "image": plan.image,
            "bounds": plan.bounds,
            "levels": [
                {"name": level.name, "image": level.image} for level in plan.levels
            ],
            "markers": [address(m) for m in plan.markers if m in visible],
            "previews": {
                address(k): box for k, box in plan.previews.items() if k in visible
            },
        }
        for key, plan in geo.plans.items()
        if key in visible
    }
    markers = {
        address(key): {"plan": address(m.plan), "point": m.point, "polygon": m.polygon}
        for key, m in geo.markers.items()
        if key in visible and m.plan in visible
    }
    return {"plans": plans, "markers": markers}


def directory(session, user):
    scope = session.scope(user)
    if not scope.visible:
        raise PermissionError
    tree = session.model.hierarchy
    rows = {}
    for key, node in tree.nodes.items():
        if key not in scope.visible:
            continue
        row = rows[key] = {
            "name": node.name or node.id,
            "kind": node.kind,
            "parents": [address(p) for p in tree.parents[key] if p in scope.visible],
            "children": [address(c) for c in tree.children[key] if c in scope.visible],
            "readable": key in scope.read,
            "controls": {},
        }
        if key in tree.branches:
            row["hierarchy"] = address(tree.branches[key])
        if "icon" in node.geometry:
            row["icon"] = node.geometry["icon"]
        if key in scope.read:
            row["can_edit"] = key in scope.control and not session.readonly
            if node.marker:
                row["marker"] = plain(node.marker)

    metadata(session, user, scope, rows)
    # Reveal only a direct match to a control already visible in this row.
    for key, row in rows.items():
        if "marker" not in row:
            continue
        primary = row["marker"]["indicators"][0]
        targets = [
            {"view": view, "control": control}
            for view, control in session.model.marker_targets(key, primary["id"])
            if control in row["controls"]
        ]
        if targets:
            primary["targets"] = targets
    result = {
        "site_id": tree.root[0],
        "instance": session.instance,
        "readonly": session.readonly,
        "admin": user.admin,
        "root": address(tree.root),
        "nodes": {address(key): row for key, row in rows.items()},
        "geometry": geometry(session, scope.visible),
        **(
            {"schema_version": 6, "owner_epoch": session.owner_epoch}
            if session.intervals
            else {"presets": dict(session.document["settings"]["presets"])}
        ),
        "indicators": {
            key: {
                "label": indicator.label,
                "views": [
                    {"id": v.id, "label": v.label, "format": v.format}
                    for v in indicator.views
                ],
                **({"icon": indicator.icon} if indicator.icon else {}),
                **({"color": indicator.color} if indicator.color else {}),
                **({"states": plain(indicator.states)} if indicator.states else {}),
                **({"unit": indicator.unit} if indicator.unit else {}),
                **({"map": plain(indicator.map)} if indicator.map is not None else {}),
            }
            for key, indicator in session.model.indicators.items()
        },
    }
    return result


def metadata(session, user, scope, rows):
    session.controls.populate(
        rows, scope, user, session.inputs, session.readonly, session.state
    )
    if session.intervals:
        return
    for key, row in rows.items():
        if key not in scope.read:
            continue
        row["preset"] = {"id": session.inputs.presets[key]}
        schedules = row["settings"] = {}
        for name, control in row["controls"].items():
            fields = control.get("fields", {})
            for field, desc in tuple(fields.items()):
                if "schedule" in desc:
                    schedules.setdefault(name, {})[field] = desc.pop("schedule")
                if not desc:
                    del fields[field]
            if not fields:
                control.pop("fields", None)


# Unknown keys must fail closed. A typo in a filter cannot broaden a command.
_FIELDS = {
    "grant": "user node permission access_version",
    "access_review": "user",
    "preset": "node id",
    "new_preset": "name",
    "shared_schedule_list": "",
    "shared_schedule_usage": "id",
    "shared_schedule_create": "id definition",
    "shared_schedule_update": "id definition token",
    "shared_schedule_delete": "id token",
    "schedule_rules": "node control token rules",
    "preview": "domain",
    "apply": "domain values token",
    "schedule_info": "node control",
    "schedule": "node control",
}


def parse(session, raw):
    data = dict(raw)
    op = data["op"]
    if session.intervals and op not in ("preview", "apply"):
        editors.validate(data)
        return data
    required = set(_FIELDS[op].split()) | {"op"}
    optional = set()
    if op in ("preview", "apply"):
        required.add("instance")
        optional.update(("filters", "root", "dashboard", "things"))
    if op in ("schedule_info", "schedule", "schedule_rules"):
        optional.add("field")
        if op == "schedule":
            optional.update(("active", "selected"))
    for key in ("token", "instance", "access_version", "user"):
        if key in required and (not isinstance(data.get(key), str) or not data[key]):
            raise ValueError("Missing string field")
    if not required <= data.keys() or data.keys() - required - optional:
        raise ValueError("Invalid operation fields")
    for key in ("root", "dashboard", "node"):
        if key in data:
            data[key] = resolve(session, data[key])
    for key in ("filters", "things"):
        if key in data:
            if not isinstance(data[key], list):
                raise ValueError("Expected a node list")
            data[key] = [resolve(session, v) for v in data[key]]
    if op in ("schedule_info", "schedule", "schedule_rules"):
        pair = data.pop("node"), data.pop("control")
        control = session.controls.publications[pair]
        data["field"] = control.fields[data.get("field", "value")]
    return data


def response(op, result):
    if op == "preview":
        for row in (*result["recipients"], *result["unavailable"]):
            row["thing_id"] = address(row["thing_id"])
    elif op == "apply":
        for row in result["results"]:
            row["thing_id"] = address(row["thing_id"])
    elif op == "access_review":
        result["sources"] = {
            address(node): {
                key: [address(b) for b in branches] for key, branches in row.items()
            }
            for node, row in result["sources"].items()
        }
    return plain(result)


def _scalar(value):
    return type(value) in (str, int, bool) or type(value) is float and isfinite(value)


def _result(outcome):
    if isinstance(outcome, Value):
        v = outcome.value
        if (
            _scalar(v)
            or isinstance(v, tuple)
            and len(v) == 2
            and all(_scalar(x) for x in v)
        ):
            return {"status": "value", "value": v}
    return {
        "status": "absent"
        if isinstance(outcome, Absent)
        else "error"
        if isinstance(outcome, (Error, Value))
        else "unknown"
    }


def fact_json(fact):
    return {
        "operation": fact.operation,
        "label": fact.label,
        "field": str(fact.field) if fact.field else None,
        "node_name": fact.node_name,
        "unit": fact.unit,
        "failure": fact.failure,
        "decisive": fact.decisive,
        "excluded": fact.excluded,
        "weight": fact.weight,
        "branch": fact.branch,
        **_result(fact.outcome),
        "inputs": [fact_json(child) for child in fact.inputs],
    }


def indicator_item(model, frame, key):
    indicator = model.indicators[key.indicator]
    view = indicator.select(key.view)
    return {
        "node": address(key.node_id),
        "indicator": key.indicator,
        "view": key.view,
        **_result(frame.values[key]),
        **({"unit": indicator.unit} if indicator.unit else {}),
        **({"format": view.format} if view.format else {}),
        **(
            {"detail": fact_json(frame.details[key].calculation)}
            if key in frame.details
            else {}
        ),
    }


class IndicatorStream:
    """Compare only public results for this reader. Release closed detail immediately."""

    def __init__(self, model):
        self.model = model
        self.frame = None
        self.items = {}
        self.sequence = 0

    def update(self, frame):
        if self.frame is frame:
            return None
        old = self.frame
        self.frame = frame
        for key in self.items.keys() - frame.values.keys():
            del self.items[key]
        if old is not None:
            for key in old.details.keys() - frame.details.keys():
                if key in self.items:
                    self.items[key] = {
                        k: v for k, v in self.items[key].items() if k != "detail"
                    }
        candidates = frame.recalculated | frame.changed | frame.details.keys()
        items = []
        for key in frame.values:
            if key not in candidates and key in self.items:
                continue
            item = indicator_item(self.model, frame, key)
            if not identical(self.items.get(key), item):
                self.items[key] = item
                items.append(item)
        if not items:
            return None
        self.sequence += 1
        return {
            "subscription_id": frame.generation,
            "sequence": self.sequence,
            "items": items,
        }
