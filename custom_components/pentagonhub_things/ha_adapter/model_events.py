"""One authorized projection per model stream. Diff whole records, never HA values."""

from . import wire

_COLLECTIONS = ("controls", "readouts", "group_settings", "group_feedback")
_DYNAMIC = (*_COLLECTIONS, "settings", "actions", "preset")


def patch(kind, old, new, **scope):
    changed = {k: v for k, v in new.items() if k not in old or old[k] != v}
    removed = sorted(old.keys() - new.keys())
    if changed or removed:
        yield {
            "type": kind,
            **scope,
            **({"set": changed} if changed else {}),
            **({"remove": removed} if removed else {}),
        }


def changes(previous, current):
    if "presets" in previous:
        yield from patch("presets_changed", previous["presets"], current["presets"])
    for node, row in current["nodes"].items():
        old = previous["nodes"][node]
        if old == row:
            continue
        settings, old_settings = row.get("settings", {}), old.get("settings", {})
        for control in sorted(settings.keys() | old_settings.keys()):
            yield from patch(
                "settings_changed",
                old_settings.get(control, {}),
                settings.get(control, {}),
                node=node,
                control=control,
            )
        for name in _COLLECTIONS:
            yield from patch(
                name + "_changed", old.get(name, {}), row.get(name, {}), node=node
            )
        yield from patch(
            "node_changed",
            {k: old[k] for k in ("preset", "actions") if k in old},
            {k: row[k] for k in ("preset", "actions") if k in row},
            node=node,
        )


class ModelStream:
    def __init__(self, session):
        self.session = session
        self.model = self.access = None

    def update(self, user):
        s = self.session
        scope = s.scope(user)
        if not scope.visible:
            raise PermissionError
        access = (user, scope, s.readonly, s.owner_epoch)
        if access != self.access:
            self.model = wire.directory(s, user)
            self.access = access
            return [{"type": "model_loaded", "model": self.model}]

        # The hierarchy and geometry are immutable for this instance and scope.
        rows = {node: {"controls": {}} for node in scope.visible}
        wire.metadata(s, user, scope, rows)
        nodes = {}
        for key, dynamic in rows.items():
            name = wire.address(key)
            previous = self.model["nodes"][name]
            nodes[name] = {
                **{k: v for k, v in previous.items() if k not in _DYNAMIC},
                **dynamic,
            }
        current = {
            **self.model,
            "nodes": nodes,
            **(
                {}
                if s.intervals
                else {"presets": dict(s.document["settings"]["presets"])}
            ),
        }
        batch = list(changes(self.model, current))
        self.model = current
        return batch
