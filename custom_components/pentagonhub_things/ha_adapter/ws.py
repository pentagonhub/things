"""HA WebSocket transport for discovery, site requests and live streams."""

import voluptuous as vol
from homeassistant.components import websocket_api as ws
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import callback

from .. import DOMAIN
from ..application.schedules import ScheduleExists, ScheduleInUse
from ..compiler import Selection
from ..execution.controls import StaleGroupPreview
from ..execution.explain import explain_lock
from ..execution.reviews import StaleReview
from . import wire
from .model_events import ModelStream

_BAD_INPUT = (KeyError, TypeError, ValueError, OverflowError)
_UNAVAILABLE = (*_BAD_INPUT, PermissionError, RuntimeError)


def _controller(hass):
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.state is ConfigEntryState.LOADED and entry.runtime_data.ready:
            return entry.runtime_data
    raise RuntimeError("No active installation")


def _session(ctrl, site):
    session = ctrl.app.sessions.get(site)
    if not session or session.closed:
        raise PermissionError
    return session


def _catalog(controller, account):
    return [
        item
        for session in controller.app.sessions.values()
        if (item := wire.site_summary(session, controller.identify(account, session)))
    ]


def _lock(session, user, setting):
    node = wire.resolve(session, setting["node"])
    control = session.controls.publications[node, setting["control"]]
    key = control.fields[setting["field"]]
    scope = session.scope(user)
    if not session.controls.authorized(control, key, scope, user) or session.readonly:
        raise PermissionError
    if (
        not control.spec.get("control", True)
        and not session.model.controls[control.pair].group_action
    ):
        raise PermissionError
    locked = key in session.controls.locked
    detail = None
    if locked and key in session.program.conditions:
        fact = explain_lock(
            session.program,
            session.program.conditions[key],
            session.state.snapshot,
            session.reader_access(user, scope),
            session.model.hierarchy.nodes,
        )
        if fact:
            detail = wire.fact_json(fact)
    return {
        "locked": locked,
        "detail": detail,
    }


class Watch:
    def __init__(self, ctrl, conn, msg):
        self.ctrl = ctrl
        self.conn = conn
        self.msg = msg
        self.session = _session(ctrl, msg["site_id"]) if "site_id" in msg else None
        self.listeners = self.session.listeners if self.session else ctrl.listeners
        self.sub = None
        self.authorization = None
        self.principal = None
        self.last = None
        self.model = (
            ModelStream(self.session)
            if msg["type"].endswith("/subscribe_model")
            else None
        )
        self.sequence = 0
        self.results = None
        self.closed = False

    @callback
    def close(self):
        self.closed = True
        self.listeners.discard(self.update)
        if self.session and self.session.intervals:
            self.ctrl.access_checks.discard(self.recheck)
        if self.sub:
            self.ctrl.indicator_watches.pop((id(self.conn), self.sub.id), None)
            self.sub.close()
        self.results = self.last = self.sub = self.model = None

    def _selection(self, row):
        return Selection(
            wire.resolve(self.session, row["node"]), row["indicator"], row.get("view")
        )

    def _authorized(self, user):
        if (
            self.session.closed
            or self.sub.closed
            or self.authorization != (self.session.access_version, user)
        ):
            raise PermissionError("Subscription retired")

    def _indicators(self, user):
        if self.sub is None:
            selected = [self._selection(row) for row in self.msg["selections"]]
            opened = [
                k
                for k, row in zip(selected, self.msg["selections"])
                if row.get("details")
            ]
            self.sub = self.session.subscribe(user, selected, details=opened)
            self.results = wire.IndicatorStream(self.session.model)
            self.authorization = (self.session.access_version, user)
            self.ctrl.indicator_watches[id(self.conn), self.sub.id] = self
        self._authorized(user)
        return self.results.update(self.sub.frame)

    def edit(self, msg):
        try:
            self._authorized(self.ctrl.identify(self.conn.user, self.session))
        except PermissionError:
            self.retire()
            raise
        if not msg.get("set") and not msg.get("remove"):
            raise ValueError("Expected a selection change")
        self.sub.update(
            [
                (self._selection(row), row.get("details", False))
                for row in msg.get("set", ())
            ],
            [self._selection(row) for row in msg.get("remove", ())],
        )
        return self.results.update(self.sub.frame)

    def recheck(self, identities):
        if self.closed:
            return
        try:
            key = (self.session, self.conn.user.id)
            if key not in identities:
                identities[key] = self.ctrl.identify(self.conn.user, self.session)
            if self.principal != identities[key]:
                self.update(replace=True)
        except _UNAVAILABLE:
            self.retire()

    def current(self, replace):
        if not self.ctrl.ready:
            raise RuntimeError
        if self.session is None:
            return _catalog(self.ctrl, self.conn.user)
        if self.session.closed:
            raise RuntimeError
        if self.model and not replace:
            return None
        user = self.ctrl.identify(self.conn.user, self.session)
        self.principal = user
        if self.model:
            batch = self.model.update(user)
            if not batch:
                return None
            self.sequence += 1
            return {"sequence": self.sequence, "changes": batch}
        if "selections" in self.msg:
            return self._indicators(user)
        return {
            "site_id": self.msg["site_id"],
            **_lock(self.session, user, self.msg["setting"]),
        }

    def retire(self):
        self.close()
        self.conn.subscriptions.pop(self.msg["id"], None)
        self.conn.send_message(ws.event_message(self.msg["id"], {"retired": True}))

    @callback
    def update(self, changes=None, replace=True):
        if self.closed:
            return
        try:
            result = self.current(replace)
        except _UNAVAILABLE:
            self.retire()
            return
        if result is not None and self.last != result:
            if not self.model and not self.sub:
                self.last = result
            self.conn.send_message(ws.event_message(self.msg["id"], result))


def _watch(hass, conn, msg):
    watch = None
    try:
        watch = Watch(_controller(hass), conn, msg)
        first = watch.current(True)
    except _UNAVAILABLE:
        if watch:
            watch.close()
        conn.send_error(
            msg["id"], "invalid_subscription", "Site or selection unavailable"
        )
        return
    if not watch.model and not watch.sub:
        watch.last = first
    watch.listeners.add(watch.update)
    if watch.session and watch.session.intervals:
        watch.ctrl.access_checks.add(watch.recheck)
    conn.subscriptions[msg["id"]] = watch.close
    conn.send_result(msg["id"])
    conn.send_message(ws.event_message(msg["id"], first))


def _command(name, site=True):
    definition = {vol.Required("type"): f"{DOMAIN}/{name}"}
    if site:
        definition[vol.Required("site_id")] = str
    return definition


@ws.websocket_command(_command("list_sites", False))
@callback
def list_sites(hass, connection, msg):
    try:
        result = _catalog(_controller(hass), connection.user)
    except _UNAVAILABLE:
        result = []
    connection.send_result(msg["id"], result)


@ws.websocket_command(_command("access_users", False))
@ws.async_response
async def access_users(hass, connection, msg):
    account = await hass.auth.async_get_user(connection.user.id)
    if not account or not account.is_active or not account.is_admin:
        connection.send_error(msg["id"], "unauthorized", "Administrator required")
        return
    connection.send_result(
        msg["id"],
        {
            u.id: {"name": u.name or u.id, "admin": u.is_admin}
            for u in await hass.auth.async_get_users()
            if u.is_active
        },
    )


@ws.websocket_command(_command("subscribe_sites", False))
@callback
def subscribe_sites(hass, connection, msg):
    _watch(hass, connection, msg)


@ws.websocket_command(_command("subscribe_model"))
@callback
def subscribe_model(hass, connection, msg):
    _watch(hass, connection, msg)


_KEY = {
    vol.Required("node"): str,
    vol.Required("indicator"): str,
    vol.Optional("view"): vol.Any(str, None),
}
_SELECTION = {**_KEY, vol.Optional("details"): bool}


@ws.websocket_command(
    {**_command("subscribe_indicators"), vol.Required("selections"): [_SELECTION]}
)
@callback
def subscribe_indicators(hass, connection, msg):
    _watch(hass, connection, msg)


@ws.websocket_command(
    {
        **_command("update_indicators", False),
        vol.Required("subscription_id"): str,
        vol.Optional("set"): [_SELECTION],
        vol.Optional("remove"): [_KEY],
    }
)
@callback
def update_indicators(hass, connection, msg):
    try:
        ctrl = _controller(hass)
        watch = ctrl.indicator_watches[id(connection), msg["subscription_id"]]
        result = watch.edit(msg)
    except _UNAVAILABLE:
        connection.send_error(msg["id"], "invalid_request", "Invalid indicator edit")
        return
    connection.send_result(msg["id"])
    if result:
        connection.send_message(ws.event_message(watch.msg["id"], result))


@ws.websocket_command(
    {
        **_command("subscribe_lock"),
        vol.Required("setting"): {
            vol.Required("node"): str,
            vol.Required("control"): str,
            vol.Required("field"): str,
        },
    }
)
@callback
def subscribe_lock(hass, connection, msg):
    _watch(hass, connection, msg)


@ws.websocket_command({**_command("request"), vol.Required("request"): dict})
@ws.async_response
async def request(hass, connection, msg):
    try:
        ctrl = _controller(hass)
        session = _session(ctrl, msg["site_id"])
        data = wire.parse(session, msg["request"])
        raw = await ctrl.request(session, connection.user.id, data)
        result = wire.response(data["op"], raw)
    except ScheduleExists:
        connection.send_error(msg["id"], "schedule_exists", "Schedule already exists")
    except ScheduleInUse as exc:
        connection.send_message(
            {
                "id": msg["id"],
                "type": "result",
                "success": False,
                "error": {
                    "code": "schedule_in_use",
                    "message": str(exc),
                    "uses": exc.uses,
                },
            }
        )
    except StaleReview:
        connection.send_error(msg["id"], "stale_review", "Review has changed")
    except PermissionError:
        connection.send_error(msg["id"], "unauthorized", "Not authorized")
    except StaleGroupPreview:
        connection.send_error(
            msg["id"], "stale_group_preview", "Group action needs a new review"
        )
    except _BAD_INPUT:
        connection.send_error(msg["id"], "invalid_request", "Invalid or stale request")
    except (OSError, RuntimeError):
        connection.send_error(
            msg["id"], "unavailable", "Site unavailable or settings not saved"
        )
    else:
        connection.send_result(msg["id"], result)


def register(hass):
    for handler in (
        list_sites,
        access_users,
        update_indicators,
        subscribe_sites,
        subscribe_model,
        subscribe_indicators,
        subscribe_lock,
        request,
    ):
        ws.async_register_command(hass, handler)
