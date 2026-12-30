"""Editor baselines are reconstructed in the site's serialized turn."""

from copy import deepcopy

from ..domain.schedules import compile_week
from ..execution import reviews, settings


class ScheduleExists(ValueError):
    pass


class ScheduleInUse(ValueError):
    def __init__(self, uses):
        self.uses = uses
        super().__init__("Schedule still in use")


def _shared_token(session, user, op, name, definition):
    return reviews.token(session.instance, user.user_id, op, name, definition)


def shared_list(session, user):
    return [
        {
            "id": name,
            "definition": deepcopy(definition),
            "update_token": _shared_token(
                session, user, "shared_schedule_update", name, definition
            ),
            "delete_token": _shared_token(
                session, user, "shared_schedule_delete", name, definition
            ),
        }
        for name, definition in session.document["settings"]["tables"].items()
    ]


def edit_shared(session, user, cfg, data):
    name, op = data["id"], data["op"]
    current = cfg["tables"].get(name)
    if op == "shared_schedule_create":
        if current is not None or name in session.model.definition.schedules:
            raise ScheduleExists("Schedule already exists")
    elif op in ("shared_schedule_update", "shared_schedule_delete"):
        if current is None:
            raise reviews.StaleReview("Schedule no longer exists")
        reviews.verify(data["token"], _shared_token(session, user, op, name, current))
        if op == "shared_schedule_delete":
            if uses := settings.usage(cfg, name):
                raise ScheduleInUse(uses)
            del cfg["tables"][name]
            return
    else:
        raise ValueError("Unknown schedule operation")
    if not isinstance(data["definition"], dict):
        raise ValueError("Missing schedule definition")
    if "name" in data["definition"] and not isinstance(data["definition"]["name"], str):
        raise ValueError("Invalid schedule name")
    settings.edit_catalog(session.schema, cfg, name, data["definition"])


def _definitions(session):
    return {
        **session.model.definition.schedules,
        **session.document["settings"]["tables"],
    }


def _baseline(session, user, key):
    desc = session.inputs.schedules[key]
    name = desc["selected"] or "$local"
    field = settings.token_for(key)
    copies = session.document["settings"]["choices"][field]["copies"]
    individual = copies.get(name)
    definition = _definitions(session).get(name, {})
    rules = individual if name in copies else definition.get("rules", {})
    token = reviews.token(
        session.instance,
        user.user_id,
        "schedule_rules",
        field,
        name,
        name in copies,
        settings.plain(rules),
    )
    return individual, token


def info(session, user, key):
    schema = session.schema
    desc = session.inputs.schedules[key]
    choices = {
        name: settings.resolved(v, schema.types)
        for name, v in _definitions(session).items()
        if (desc["selectable"] or name == desc["selected"])
        and schema.allows_schedule(
            compile_week(v, schema.types, ("schedules",)).type, key
        )
    }
    individual, token = _baseline(session, user, key)
    return {
        **desc,
        "schedules": choices,
        "type": settings.individual_type(schema.fields[key].type),
        "individual": deepcopy(individual),
        **({"token": token} if desc["editable"] and not schema.schedules[key] else {}),
    }


def edit_field(session, user, cfg, key, data):
    if data["op"] == "schedule_rules":
        if (
            not session.inputs.schedules[key]["editable"]
            or session.schema.schedules[key]
        ):
            raise PermissionError("Rules not editable")
        if "active" in data or "selected" in data or "rules" not in data:
            raise ValueError("Expected only rules")
        reviews.verify(data["token"], _baseline(session, user, key)[1])
        selected = session.inputs.schedules[key]["selected"]
        if selected is not None:
            definition = _definitions(session).get(selected)
            if definition is None or not session.schema.allows_schedule(
                compile_week(definition, session.schema.types, ("schedules",)).type, key
            ):
                raise ValueError("Incompatible selection")
    elif "rules" in data or "token" in data or not {"active", "selected"} & data.keys():
        raise ValueError("Expected only mode or selection")
    settings.edit_schedule(session.schema, cfg, key, data)
