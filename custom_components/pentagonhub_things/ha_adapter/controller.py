"""Connect one HA config entry to independent site runtimes."""

import logging
from collections import defaultdict

from homeassistant.auth import EVENT_USER_ADDED, EVENT_USER_REMOVED, EVENT_USER_UPDATED
from homeassistant.auth.permissions.const import POLICY_CONTROL, POLICY_READ
from homeassistant.core import Context, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.event import (
    async_track_state_change_event,
    async_track_time_change,
)
from homeassistant.util import dt as dt_util

from .. import DOMAIN
from ..application import Coordinator, Principal
from .endpoints import _ORIGIN, ServicePort, climate_limits, readings
from .registry import Binding, reconcile
from .storage import storage

_LOG = logging.getLogger(__name__)


class Sources:
    """Index physical addresses once. The same sensor may have different expiry times."""

    def __init__(self, hass, models):
        self.hass = hass
        self.models = models
        self.targets = defaultdict(lambda: defaultdict(list))
        for site, model in models.items():
            for address in model.program.observations:
                self.targets[address.entity_id][site].append(address)

    def sample(self, entity, state, site, limits):
        fahrenheit = self.hass.config.units.temperature_unit == "°F"
        age = self.models[site].policies.max_age.get(entity)
        fields, attrs = readings(state, age, fahrenheit)
        if entity.startswith("climate."):
            record = er.async_get(self.hass).async_get(entity)
            limits[entity] = climate_limits(attrs, record, fahrenheit)
        return {
            address: fields[address.field] for address in self.targets[entity][site]
        }

    def snapshot(self):
        samples = {site: {} for site in self.models}
        limits = {}
        for entity, sites in self.targets.items():
            state = self.hass.states.get(entity)
            for site in sites:
                samples[site].update(self.sample(entity, state, site, limits))
        return samples, limits


class Controller(ServicePort):
    def __init__(self, hass, entry):
        self.hass = hass
        self.entry = entry
        self.app = Coordinator(storage(hass), self.send, now=dt_util.now)
        self.platforms = []
        self.bindings = []
        self.ready = False
        self.indicator_watches = {}
        self.access_checks = set()
        self.outstanding = set()
        self.listeners = set()
        self.unsubs = []
        self.removed = set()

    def identify(self, user, session):
        if not user or not user.is_active or user.id in self.removed:
            raise PermissionError("Inactive account")
        if user.is_admin:
            return Principal(user.id, admin=True)
        ids = set(session.controls.entities.values())
        ids.update(k.entity_id for k in session.program.observations)

        def permitted(policy):
            return frozenset(e for e in ids if user.permissions.check_entity(e, policy))

        return Principal(
            user.id, readable=permitted(POLICY_READ), writable=permitted(POLICY_CONTROL)
        )

    async def request(self, session, user_id, data, *, native=False):
        async def authenticate():
            if not self.ready:
                raise RuntimeError("Entry unavailable")
            if native and user_id is None:
                return Principal(None, system=True)
            if not user_id:
                raise PermissionError
            user = self.identify(await self.hass.auth.async_get_user(user_id), session)
            if user.admin and data["op"] in (
                "grant",
                "access_review",
                "access_get",
                "access_save",
            ):
                subject = await self.hass.auth.async_get_user(data["user"])
                if (
                    not subject
                    or not subject.is_active
                    or subject.id in self.removed
                    or subject.is_admin
                ):
                    raise ValueError("Unknown or privileged account")
            return user

        token = _ORIGIN.set(user_id)
        try:
            return await session.request(authenticate, data, native=native)
        finally:
            _ORIGIN.reset(token)

    async def install(self, models):
        sources = Sources(self.hass, models)
        users = await self.hass.auth.async_get_users()
        samples, limits = sources.snapshot()
        batch = await self.app.prepare_compiled(
            models, active_users={u.id for u in users}, samples=samples, limits=limits
        )
        sessions = await self.app.activate(batch, defer_start=True)
        self._detach()
        if self.platforms:
            if not await self.hass.config_entries.async_unload_platforms(
                self.entry, self.platforms
            ):
                raise RuntimeError("Failed to unload retired platforms")
        self.sources = sources
        self.bindings = [Binding(self, session) for session in sessions.values()]
        self.platforms = sorted(
            {c.domain for model in models.values() for c in model.controls.values()}
        )
        reconcile(self.hass, self.entry, self.bindings)
        for session in sessions.values():
            session.dispatcher.correlation = lambda: Context().id
        if self.platforms:
            await self.hass.config_entries.async_forward_entry_setups(
                self.entry, self.platforms
            )
        self._listen()
        self.ready = True
        for session in sessions.values():
            session.listeners.add(self._directory)
        self._directory()
        # Registration may take time. Queue all catch-up readings before yielding:
        # an event from the next loop turn must win over this snapshot.
        current, limits = sources.snapshot()
        refresh = []
        for site, session in sessions.items():
            capabilities = session.controls.capabilities
            relevant = {k: limits[k] for k in capabilities}
            changed = {
                addr: v
                for addr, v in current[site].items()
                if v != samples[site].get(addr)
            }
            if changed or relevant != capabilities:
                capabilities.update(relevant)
                refresh.append(
                    self.hass.async_create_task(self._observe(session, changed))
                )
        for task in refresh:
            await task
        for session in sessions.values():
            session.release()

    @callback
    def _directory(self, changes=None, replace=True):
        if changes is not None or not replace or not self.ready:
            return
        sessions = self.app.sessions.values()
        if any(s.readonly for s in sessions):
            ir.async_create_issue(
                self.hass,
                DOMAIN,
                "sites",
                is_fixable=False,
                severity=ir.IssueSeverity.WARNING,
                translation_key="settings",
                translation_placeholders={
                    "model": self.entry.title,
                },
            )
        else:
            ir.async_delete_issue(self.hass, DOMAIN, "sites")
        for listener in tuple(self.listeners):
            listener()

    @callback
    def _state_change(self, event):
        if not self.ready:
            return
        entity = event.data["entity_id"]
        for site in self.sources.targets.get(entity, {}):
            session = self.app.sessions[site]
            if session.closed:
                continue
            sample = self.sources.sample(
                entity, event.data.get("new_state"), site, session.controls.capabilities
            )
            self.hass.async_create_task(
                self._observe(session, sample, event.context.id)
            )

    async def _observe(self, session, observations, correlation=None):
        try:
            await session.observe(observations, correlation)
        except RuntimeError:
            if not session.closed:
                raise

    @callback
    def _registry(self, event):
        if not self.ready:
            return
        for field in ("old_entity_id", "entity_id"):
            entity = event.data.get(field)
            if not entity or not entity.startswith("climate."):
                continue
            for site in self.sources.targets.get(entity, {}):
                session = self.app.sessions[site]
                self.sources.sample(
                    entity,
                    self.hass.states.get(entity),
                    site,
                    session.controls.capabilities,
                )
                self.hass.async_create_task(self._observe(session, {}))

    async def _revoke(self, subject):
        try:
            await self.app.remove_user(subject)
        except (OSError, RuntimeError):
            _LOG.exception("Cannot persist removed HA user")
        else:
            self.outstanding.discard(subject)

    async def _account(self, event):
        users = {u.id for u in await self.hass.auth.async_get_users()}
        if not self.ready:
            return
        subject = event.data.get("user_id")
        if event.event_type == EVENT_USER_REMOVED and subject and subject not in users:
            self.removed.add(subject)
            self.outstanding.add(subject)
            await self._revoke(subject)
        for session in self.app.sessions.values():
            session.active_users = frozenset(users - self.removed)
            session.publish(replace=True)

    async def _tick(self, _):
        for subject in tuple(self.outstanding):
            await self._revoke(subject)
        # HA can change effective entity permissions independently of site edits.
        # Share one identity projection per account/site, even with multiple cards.
        identities = {}
        for check in tuple(self.access_checks):
            check(identities)
        for site, session in self.app.sessions.items():
            if not self.ready or session.closed:
                return
            for entity in session.model.policies.max_age:
                await self._observe(
                    session,
                    self.sources.sample(
                        entity,
                        self.hass.states.get(entity),
                        site,
                        session.controls.capabilities,
                    ),
                )
            if not session.closed:
                await session.tick()
                if not session.intervals:
                    session.publish(replace=True)

    def _listen(self):
        bus = self.hass.bus
        self.unsubs = [
            bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, self._registry),
            *(
                bus.async_listen(event, self._account)
                for event in (EVENT_USER_ADDED, EVENT_USER_REMOVED, EVENT_USER_UPDATED)
            ),
            async_track_time_change(self.hass, self._tick, second=0),
        ]
        if self.sources.targets:
            self.unsubs.append(
                async_track_state_change_event(
                    self.hass, list(self.sources.targets), self._state_change
                )
            )

    def _detach(self):
        self.ready = False
        for unsubscribe in self.unsubs:
            unsubscribe()
        self.unsubs.clear()

    async def close(self):
        self._detach()
        await self.app.close()
        for listener in tuple(self.listeners):
            listener()
        self.listeners.clear()
