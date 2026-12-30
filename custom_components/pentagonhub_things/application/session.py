"""One site's serialized mutations, committed snapshots and device work."""

from __future__ import annotations

import asyncio
import logging
from copy import deepcopy
from uuid import uuid4

from ..compiler.reports import Access, ReportTree
from ..execution import reviews, settings
from ..execution.capabilities import supports
from ..execution.commands import Dispatcher, Sent
from ..execution.controls import StaleGroupPreview
from ..execution.persistence import Unverified, identical, revise
from ..execution.reducer import Event, Reducer, RuntimeState, Send
from ..formulas import Value
from . import access, schedules, preferences, interval_clock, editors
from .controls import SiteControls
from .queries import QueryService

_LOG = logging.getLogger(__name__)


class SiteSession:
    """Prepared sessions have no subscriptions, timers or dispatch tasks."""

    def __init__(self, model, writer, send, *, now, clock, locks, entities, limits):
        self.model = model
        self.program = model.program
        self.intervals = model.definition.schema_version == 6
        self.schema = (
            None if self.intervals else settings.SettingsSchema.for_site(model)
        )
        self.storage = writer
        self.now = now
        self.instance = uuid4().hex
        self.controls = SiteControls(model, entities, limits)
        self.reducer = Reducer(
            model.program, model.policies, retain_command_on_outage=True
        )
        self.dispatcher = Dispatcher(
            model.program, model.policies, send, clock, locks=locks
        )
        self.listeners = set()
        self.lock = asyncio.Lock()
        self.closed = False
        self.active = False
        self.readonly = False
        self._turns = set()
        self._limits = dict(limits)
        self._startup = ()
        self._observed = {}
        for address in self.program.observations:
            self._observed.setdefault(address.entity_id, []).append(address)
        self.samples = {}
        self.sample_version = 0
        self.sample_versions = {}
        self.owner_epoch = 0
        self._computed_selectors = self.intervals and any(
            dep in self.program.bindings
            for binding in model.settings.values()
            for dep in binding.dependencies
        )

    def prepare(self, previous, observations, active_users, at):
        if self.active or self.closed:
            raise RuntimeError("Expected an inactive candidate")
        self.active_users = active_users
        if previous is None:
            doc = {
                "settings": preferences.fresh()
                if self.intervals
                else settings.fresh(self.schema),
                "access": {"revision": 0, "users": {}},
            }
        else:
            doc = deepcopy(previous)
            if not self.intervals:
                settings.reconcile(self.schema, doc["settings"])
                settings.restore_values(self.schema, doc["settings"])
            access.reconcile(doc["access"]["users"], self.model.hierarchy, active_users)
        if self.intervals:
            preferences.reconcile(self.model, doc["settings"])
            inputs = interval_clock.calculate(
                self, doc["settings"], at, observations, seed=True
            )
            self.controls.live = inputs
            state = self.reducer.initialize(
                resolved=inputs.resolved, observations=observations
            )
        else:
            inputs = settings.calculate(self.schema, doc["settings"], at)
            state = self.reducer.initialize(
                saved=inputs.values, blocked=inputs.blocked, observations=observations
            )
        if previous is not None:
            revise(previous, doc)
        # Build the initial synchronization plan without touching the dispatcher.
        result = self.reducer.reduce(
            state, Event(retry=self.program.routes, limits=self._limits)
        )
        self.document = doc
        self.inputs = inputs
        self.state = result.state
        self._update_locks()
        self._startup = result.effects
        self._tree = ReportTree(
            self.model.hierarchy.nodes, self.model.hierarchy.children
        )
        self._queries = QueryService(
            self.program, self.state.snapshot, self.model.indicators, self._tree
        )
        self._capture(observations)
        return doc

    def _update_locks(self):
        before = self.controls.locked
        self.controls.update_locks(self.state.snapshot)
        if self.intervals:
            self.controls.live = self.inputs
            self.controls.locked |= frozenset(self.inputs.blocked)
        return before != self.controls.locked

    def _capture(self, observations):
        if observations:
            self.sample_version += 1
            for addr in observations:
                self.samples[addr] = self.state.snapshot[
                    self.program.observations[addr][0]
                ]
                self.sample_versions[addr] = self.sample_version
                if (
                    addr[1] == "available"
                    and getattr(self.samples[addr], "value", None) is not True
                ):
                    for other in self._observed[addr[0]]:
                        self.samples[other] = self.state.snapshot[
                            self.program.observations[other][0]
                        ]
                        self.sample_versions[other] = self.sample_version

    def release(self):
        effects, self._startup = self._startup, ()
        if self.active and not self.readonly:
            self.dispatcher.dispatch(self, effects)

    @property
    def revision(self):
        return (
            self.instance,
            self.document["settings"]["revision"],
            self.document["access"]["revision"],
        )

    @property
    def access_version(self):
        return (self.instance, self.document["access"]["revision"])

    def scope(self, user):
        self._require_active()
        users = (
            self.document["access"]["users"]
            if not self.readonly and user.user_id in self.active_users
            else {}
        )
        return access.resolve(self.model.hierarchy, users, user)

    def reader_access(self, user, scope):
        sources = frozenset(
            a.entity_id for a in self.program.observations if user.permits(a.entity_id)
        )
        return Access(scope.read, sources)

    def subscribe(self, user, selections, *, details=()):
        return self._queries.subscribe(
            selections,
            access=self.reader_access(user, self.scope(user)),
            details=details,
        )

    def invalidate_access(self):
        self._queries.replace(
            self.program, self.state.snapshot, self.model.indicators, self._tree
        )
        self.publish(replace=True)

    def _require_active(self):
        if not self.active or self.closed:
            raise RuntimeError("Retired or inactive site")

    def publish(self, changes=None, replace=False):
        for listener in tuple(self.listeners):
            try:
                listener(changes, replace)
            except Exception:
                _LOG.exception("Removing failing site listener")
                self.listeners.discard(listener)

    def suspend(self):
        self.readonly = True
        self.dispatcher.closed = True
        self.invalidate_access()

    def retire(self):
        self._queries.close()
        self.closed = True
        self.active = False
        self.dispatcher.closed = True

    async def drain(self):
        await self.dispatcher.close()
        await asyncio.gather(*tuple(self._turns), return_exceptions=True)

    async def _serialize(self, work, *args):
        async with self.lock:
            self._require_active()
            return await work(*args)

    async def _submit(self, work, *args):
        self._require_active()
        task = asyncio.create_task(self._serialize(work, *args))
        self._turns.add(task)
        task.add_done_callback(self._turns.discard)
        return await asyncio.shield(task)

    async def _commit(
        self,
        candidate,
        *,
        observations=None,
        rejected=None,
        evidence=None,
        tick=False,
        retry=frozenset(),
        correlated_echoes=None,
    ):
        before = self.document
        state = self.state
        previous_inputs = self.inputs
        observations = observations or {}
        inputs = self.inputs
        resolved = {}
        if self.intervals:
            if (
                tick
                or candidate is not before
                or observations
                and self._computed_selectors
                or self.controls.capabilities != self._limits
                or inputs.clock.due(self.now())
            ):
                inputs = interval_clock.calculate(
                    self,
                    candidate["settings"],
                    self.now(),
                    observations,
                    seed=candidate is not before,
                    tick=tick,
                )
                resolved = {
                    k: v
                    for k, v in inputs.resolved.items()
                    if previous_inputs.resolved.get(k) != v
                }
        elif (
            tick
            or candidate is not before
            and not identical(candidate["settings"], before["settings"])
        ):
            inputs = settings.calculate(self.schema, candidate["settings"], self.now())
            for k, row in inputs.schedules.items():
                if (
                    row["active"]
                    and (row.get("empty") or row.get("invalid"))
                    and not self.inputs.schedules[k]["active"]
                ):
                    raise ValueError("No active schedule points")
        limits = dict(self.controls.capabilities)
        event = Event(
            resolved=resolved,
            writes={}
            if self.intervals
            else {
                k: v
                for k, v in inputs.values.items()
                if k not in self.inputs.values or self.inputs.values[k] != v
            },
            blocked={}
            if self.intervals
            else {
                k: v
                for k, v in inputs.blocked.items()
                if self.inputs.blocked.get(k) != v
            },
            observations=observations,
            rejected=rejected or {},
            retry=retry,
            dispatched=self.dispatcher.dispatched,
            correlated_echoes=correlated_echoes or {},
            stale_confirmations=frozenset(
                cmd.address
                for cmd in (*state.pending.values(), *state.failed.values())
                if cmd.address in observations
                and (evidence or {}).get(cmd.address) != cmd.revision
            ),
            limits=limits,
            limits_changed=frozenset(
                entity
                for entity in limits.keys() | self._limits.keys()
                if limits.get(entity) != self._limits.get(entity)
            ),
        )
        result = self.reducer.reduce(state, event)
        if candidate is not before:
            if self.readonly:
                raise Unverified("Storage requires recovery")
            candidate = await self.storage.save(before, candidate)
        self._limits = limits
        self.document = candidate
        self.inputs = inputs
        self.state = (
            result.state
            if not self.readonly
            else RuntimeState(result.state.snapshot, state.revision)
        )
        self._capture(observations)
        if self.intervals and inputs.destinations != previous_inputs.destinations:
            # Drop protected draft data only when the owner changes, not on a season switch.
            if any(
                binding.memory
                and getattr(inputs.destinations.get(k), "memory", None)
                != getattr(previous_inputs.destinations.get(k), "memory", None)
                for k, binding in self.model.settings.items()
            ):
                self.owner_epoch += 1
        directory = (
            self._update_locks()
            or inputs.schedules != previous_inputs.schedules
            or (
                self.intervals
                and (
                    inputs.destinations != previous_inputs.destinations
                    or inputs.options != previous_inputs.options
                )
            )
            or (
                not self.intervals
                and (
                    inputs.presets != previous_inputs.presets
                    or candidate["settings"]["presets"] != before["settings"]["presets"]
                )
            )
            or self.controls.support_changed(event.writes, previous_inputs)
            or bool(event.limits_changed)
            or result.state.unsupported != state.unsupported
            or result.state.pending.keys() != state.pending.keys()
            or any(
                key in result.changes.changed for key in self.program.problems.values()
            )
        )
        if candidate["access"]["revision"] != before["access"]["revision"]:
            self.invalidate_access()
        else:
            self._queries.commit(state.snapshot, self.state.snapshot, result.changes)
            if not self.intervals or not tick or directory or result.changes.changed:
                self.publish(result.changes, directory)
        if not self.readonly:
            self.dispatcher.dispatch(self, result.effects)

    def _edits(self, writes):
        doc = deepcopy(self.document)
        for key, value in writes.items():
            if self.intervals:
                preferences.record(
                    doc["settings"],
                    self.model.settings[key],
                    self.inputs.destinations[key],
                    create=True,
                    origins=self.inputs.origins.get(key),
                )["value"] = value
                continue
            settings.store_edit(
                doc["settings"], self.schema, key, value, self.inputs.presets
            )
        return doc

    def observe(self, observations, correlation=None):
        observations = dict(observations)
        feedback = self.dispatcher.feedback(observations, correlation)

        async def work():
            edits = (
                {}
                if self.readonly
                else self.dispatcher.adopted_values(
                    feedback.adoptable,
                    correlation,
                    snapshot=self.state.snapshot,
                    controls=self.controls,
                    schedules=self.inputs.schedules,
                )
            )
            await self._commit(
                self._edits(edits) if edits else self.document,
                observations=observations,
                evidence=feedback.confirmations,
                correlated_echoes=feedback.echoes,
            )

        return self._submit(work)

    async def tick(self):
        async def work():
            if not self.readonly and (
                self._refresh_due() if self.intervals else self.model.policies.schedules
            ):
                await self._commit(self.document, tick=True)

        await self._submit(work)

    def _refresh_due(self):
        return (
            self.inputs.clock.due(self.now())
            or self._limits != self.controls.capabilities
        )

    async def reject(self, cmd):
        if self.closed or self.state.pending.get(cmd.key) != cmd:
            return

        async def work():
            if self.state.pending.get(cmd.key) == cmd:
                await self._commit(self.document, rejected={cmd.key: cmd.revision})

        await self._submit(work)

    async def reserve_dispatch(self, cmd: Send) -> Sent | None:
        """Recheck work after the endpoint queue, atomically with recording the send."""
        async with self.lock:
            if self.closed or self.readonly or self.state.pending.get(cmd.key) != cmd:
                return None
            if self.intervals and self._refresh_due():
                await self._commit(self.document, tick=True)
                if self.state.pending.get(cmd.key) != cmd:
                    return None
            route = self.program.routes[cmd.key]
            if self.state.snapshot[route.available] != Value(True) or not supports(
                self.controls.capabilities.get(cmd.address.entity_id, {}),
                cmd.address.field,
                cmd.target.value,
            ):
                await self._commit(self.document, retry={cmd.key})
                return None
            return self.dispatcher.record(cmd)

    async def request(self, authenticate, data, *, native=False):
        """Authenticate inside the site queue. Node addresses already carry the site ID."""
        return await self._submit(self._request, authenticate, deepcopy(data), native)

    def cleanup_token(self, user):
        if not user.admin:
            raise PermissionError
        unused = (
            preferences.unused(self.model, self.document["settings"])
            if self.intervals
            else settings.unused_records(self.schema, self.document["settings"])
        )
        if any(unused.values()):
            return reviews.token(self.instance, user.user_id, "cleanup", unused)
        return None

    async def cleanup(self, authenticate, token):
        async def work():
            user = await authenticate()
            reviews.verify(token, self.cleanup_token(user))
            doc = deepcopy(self.document)
            if self.intervals:
                preferences.cleanup(self.model, doc["settings"])
            else:
                settings.maintain(self.schema, doc["settings"], self.inputs, "cleanup")
                settings.reconcile(self.schema, doc["settings"])
            await self._commit(doc)

        await self._submit(work)

    def _grant_review(self, user, subject):
        if subject not in self.active_users:
            raise ValueError("Unknown user")
        grant = self.document["access"]["users"].get(subject, {})
        return {
            "grant": deepcopy(grant),
            "sources": access.sources(self.model.hierarchy, grant),
            "access_version": reviews.token(
                self.instance, user.user_id, "grant", subject, grant
            ),
        }

    async def _request(self, authenticate, data, native):
        user = await authenticate()
        op = data["op"]
        if native != (op == "write"):
            raise PermissionError("Individual writes require a native call")
        if self.intervals and not self.readonly and self._refresh_due():
            await self._commit(self.document, tick=True)
        scope = self.scope(user)
        if not scope.visible and not user.admin:
            raise PermissionError("Site unavailable")
        if op in ("preview", "apply") and data.get("instance") != self.instance:
            raise StaleGroupPreview("Site instance changed")
        if self.intervals and op not in ("preview", "apply", "write"):
            return await editors.execute(self, user, scope, data)
        if op in ("grant", "access_review", "new_preset") or op.startswith(
            "shared_schedule_"
        ):
            if not user.admin:
                raise PermissionError("Administrator required")
        if op == "access_review":
            return self._grant_review(user, data["user"])
        if op == "shared_schedule_list":
            return schedules.shared_list(self, user)
        if op == "shared_schedule_usage":
            cfg = self.document["settings"]
            if data["id"] not in cfg["tables"]:
                raise ValueError("Unknown user schedule")
            return settings.usage(cfg, data["id"])
        if op == "schedule_info":
            return schedules.info(self, user, self._schedule_key(data, scope, user))
        if self.readonly:
            raise Unverified("Storage requires recovery")
        if op == "preview":
            return self.controls.preview(
                data, scope, user, self.inputs, self.instance, self.state
            )
        if op in ("write", "apply"):
            if op == "write":
                edits, result = self.controls.check(
                    (data["node"], data["control"]),
                    data["values"],
                    scope,
                    user,
                    self.inputs,
                    native=native,
                )
            else:
                edits, result = self.controls.apply(
                    data, scope, user, self.inputs, self.instance
                )
            changed = {k: v for k, v in edits.items() if self.inputs.values.get(k) != v}
            if changed:
                await self._commit(self._edits(changed))
            return result
        doc = deepcopy(self.document)
        cfg = doc["settings"]
        result = None
        if op == "grant":
            if data["permission"] == "configure":
                raise ValueError("Unsupported grant")
            baseline = self._grant_review(user, data["user"])
            reviews.verify(data.get("access_version"), baseline["access_version"])
            access.assign(
                doc["access"]["users"],
                self.model.hierarchy,
                data["user"],
                data["node"],
                data["permission"],
            )
        elif op == "preset":
            self._preset(cfg, data, scope, user)
        elif op in ("schedule", "schedule_rules"):
            key = self._schedule_key(data, scope, user)
            schedules.edit_field(self, user, cfg, key, data)
        elif op == "new_preset":
            if not isinstance(data["name"], str) or not data["name"].strip():
                raise ValueError("Missing preset name")
            result = "preset_" + uuid4().hex
            cfg["presets"][result] = data["name"]
        elif op.startswith("shared_schedule_"):
            schedules.edit_shared(self, user, cfg, data)
        else:
            raise ValueError("Unknown operation")
        if op != "grant":
            settings.reconcile(self.schema, cfg)
        if not identical(doc, self.document):
            await self._commit(doc)
        return result

    def _preset(self, cfg, data, scope, user):
        node = data["node"]
        if node not in scope.control:
            raise PermissionError
        subtree = access.descendants(self.model.hierarchy, node)
        for key, targets in self.controls.targets.items():
            if (
                self.program.fields[key].spec.get("memory")
                and key.node_id in subtree
                and not all(user.permits(t, write=True) for t in targets)
            ):
                raise PermissionError
        name = settings.node_name(node)
        if data["id"] is None:
            cfg["selected"].pop(name, None)
        elif data["id"] in cfg["presets"]:
            cfg["selected"][name] = data["id"]
        else:
            raise ValueError("Unknown preset")

    def _schedule_key(self, data, scope, user):
        key = data["field"]
        if key not in self.inputs.schedules:
            raise PermissionError("Unknown schedule")
        control = self.controls.publications.get((key.node_id, key.path[1]))
        if not control or not self.controls.authorized(control, key, scope, user):
            raise PermissionError("Unknown schedule")
        return key
