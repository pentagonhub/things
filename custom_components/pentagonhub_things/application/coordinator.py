"""Prepare every site privately, then commit and publish the installation as a unit."""

from __future__ import annotations

import asyncio
from collections import defaultdict
from collections.abc import Mapping
from contextlib import AsyncExitStack, asynccontextmanager
from copy import deepcopy
from dataclasses import dataclass
from datetime import datetime
import logging
from time import monotonic
from types import MappingProxyType

from ..compiler import compile_models
from ..execution.persistence import Unverified, revise
from .session import SiteSession
from .storage import SiteWriter, Writer, without_grants


def storage_version(models):
    versions = {m.definition.schema_version for m in models.values()}
    if len(versions) > 1:
        raise ValueError("Cannot mix site schemas")
    return 2 if next(iter(versions), getattr(models, "schema_version", 5)) == 6 else 1


_LOG = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class _Replacement:
    generation: object
    base: dict | None
    models: Mapping
    samples: dict
    versions: dict
    users: frozenset
    entities: dict
    limits: dict
    prepared_at: datetime
    sessions: dict
    document: dict


class Coordinator:
    def __init__(self, storage, send, *, now=datetime.now, clock=monotonic):
        self._writer = Writer(storage, self._suspend)
        self._send = send
        self._now = now
        self._clock = clock
        self._generation = object()
        self._lifecycle = asyncio.Lock()
        self._endpoint_locks = defaultdict(asyncio.Lock)
        self._running = False
        self._work = set()
        self.sessions = MappingProxyType({})
        self.listeners = set()

    @property
    def unused(self):
        doc = self._writer.document
        return (
            frozenset(doc["sites"].keys() - self.sessions.keys())
            if self._running
            else frozenset()
        )

    def _suspend(self):
        for session in self.sessions.values():
            session.suspend()

    def _publish(self):
        for listener in tuple(self.listeners):
            try:
                listener(self.sessions)
            except Exception:
                _LOG.exception("Removing failing installation listener")
                self.listeners.discard(listener)

    def _stage(self, models, samples, versions, users, entities, limits, at):
        previous = self._writer.document
        records = previous["sites"] if previous is not None else {}
        staged = {k: without_grants(v) for k, v in records.items() if k not in models}
        sessions = {}
        for site, model in models.items():
            current = self.sessions.get(site)
            # An old reading belongs to a physical address, never to a logical role.
            observations = {}
            for address in model.program.observations:
                if (
                    current
                    and address in current.samples
                    and (
                        address not in samples[site]
                        or current.sample_versions[address] > versions[site]
                    )
                ):
                    observations[address] = current.samples[address]
                elif address in samples[site]:
                    observations[address] = samples[site][address]
            bindings = {key: entities[key] for key in model.controls if key in entities}
            endpoints = {a.entity_id for a in model.program.observations}
            capabilities = {k: limits[k] for k in endpoints if k in limits}
            session = SiteSession(
                model,
                SiteWriter(self._writer, site),
                self._send,
                now=self._now,
                clock=self._clock,
                locks=self._endpoint_locks,
                entities=bindings,
                limits=capabilities,
            )
            staged[site] = session.prepare(records.get(site), observations, users, at)
            sessions[site] = session
        return sessions, {"version": storage_version(models), "sites": staged}

    async def prepare(
        self,
        definitions,
        *,
        active_users,
        observations=None,
        entities=None,
        limits=None,
        create=False,
    ):
        """No writes, notifications, timers or device calls. Safe to discard."""
        models = compile_models(definitions)
        return await self.prepare_compiled(
            models,
            active_users=active_users,
            entities=entities,
            limits=limits,
            samples={site: observations or {} for site in models},
            create=create,
        )

    async def prepare_compiled(
        self, models, *, active_users, samples, entities=None, limits=None, create=False
    ):
        """Accept the full compile_models result and site-specific freshness readings."""
        version = storage_version(models)
        generation = self._generation
        versions = {k: v.sample_version for k, v in self.sessions.items()}
        samples = {site: dict(samples[site]) for site in models}
        users = frozenset(active_users)
        bindings = dict(entities or {})
        bounds = deepcopy(limits or {})
        before = await self._writer.load(create=create)
        if before is not None and before["version"] != version:
            raise Unverified(
                "Installation document version does not match model schema"
            )
        if generation is not self._generation:
            raise RuntimeError("Stale installation preparation")
        at = self._now()
        sessions, document = self._stage(
            models, samples, versions, users, bindings, bounds, at
        )
        return _Replacement(
            generation,
            before,
            models,
            samples,
            versions,
            users,
            bindings,
            bounds,
            at,
            sessions,
            document,
        )

    @asynccontextmanager
    async def _exclusive(self):
        # Normal turns acquire one site lock and then the writer. Keep that order.
        async with self._lifecycle, AsyncExitStack() as stack:
            for session in self.sessions.values():
                await stack.enter_async_context(session.lock)
            yield

    async def _finish(self, operation):
        task = asyncio.create_task(operation)
        self._work.add(task)
        task.add_done_callback(self._work.discard)
        return await asyncio.shield(task)

    async def activate(self, replacement, *, defer_start=False):
        return await self._finish(self._activate(replacement, defer_start))

    async def _activate(self, batch, defer_start):
        async with self._exclusive():
            if batch.generation is not self._generation:
                raise RuntimeError("Stale installation preparation")
            old = self.sessions
            async with self._writer.lock:
                at = self._now()
                changed = (
                    batch.base is not self._writer.document
                    or any(
                        s.sample_version != batch.versions[k] for k, s in old.items()
                    )
                    or at.replace(second=0, microsecond=0)
                    != batch.prepared_at.replace(second=0, microsecond=0)
                )
                if changed:
                    sessions, doc = self._stage(
                        batch.models,
                        batch.samples,
                        batch.versions,
                        batch.users,
                        batch.entities,
                        batch.limits,
                        at,
                    )
                else:
                    sessions, doc = batch.sessions, batch.document
                await self._writer.replace(doc)
                # No awaits between a confirmed replacement and installation of all sites.
                for session in old.values():
                    session.retire()
                self._generation = object()
                self.sessions = MappingProxyType(sessions)
                self._running = True
                for session in sessions.values():
                    session.active = True
                for session in old.values():
                    session.publish(replace=True)
                    session.listeners.clear()
                self._publish()
                for session in sessions.values():
                    session.publish(replace=True)
                if not defer_start:
                    for session in sessions.values():
                        session.release()
        await asyncio.gather(*(session.drain() for session in old.values()))
        return MappingProxyType(sessions)

    async def apply(self, definitions, **kwargs):
        return await self.activate(await self.prepare(definitions, **kwargs))

    async def remove_user(self, subject):
        """Remove all direct assignments in one replacement, including disabled branches."""
        await self._finish(self._remove_user(subject))

    async def _remove_user(self, subject):
        async with self._exclusive(), self._writer.lock:
            if not self._running:
                raise RuntimeError("No active installation")
            records = self._writer.document["sites"].copy()
            changed = []
            for key, previous in records.items():
                if subject in previous["access"]["users"]:
                    candidate = deepcopy(previous)
                    del candidate["access"]["users"][subject]
                    records[key] = revise(previous, candidate)
                    changed.append(key)
            # A deleted identity loses live access even if durable cleanup needs a retry.
            try:
                if changed:
                    await self._writer.replace(
                        {**self._writer.document, "sites": records}
                    )
                    for site, session in self.sessions.items():
                        session.document = records[site]
            finally:
                self._generation = object()
                for session in self.sessions.values():
                    session.active_users = session.active_users - {subject}
                for key in changed:
                    if key in self.sessions:
                        self.sessions[key].invalidate_access()

    async def cleanup(self, user, site):
        if not user.admin:
            raise PermissionError("Administrator required")
        await self._finish(self._cleanup(site))

    async def _cleanup(self, site):
        async with self._lifecycle:
            if site not in self.unused:
                raise ValueError("Only an absent site's unused records can be cleared")
            await self._writer.clear_unused(site)

    async def close(self, *, remove=False):
        await self._finish(self._close(remove))

    async def _close(self, remove):
        old = {}
        try:
            async with self._exclusive(), self._writer.lock:
                old = self.sessions
                for session in old.values():
                    session.retire()
                self._generation = object()
                self.sessions = MappingProxyType({})
                self._running = False
                self._writer.document = None
                for session in old.values():
                    session.publish(replace=True)
                    session.listeners.clear()
                self._publish()
                if remove:
                    await self._writer.storage.remove()
        finally:
            await asyncio.gather(*(session.drain() for session in old.values()))
