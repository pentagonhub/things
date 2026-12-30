"""Per-instance dispatch evidence and serialized endpoint I/O."""

import asyncio
from collections import defaultdict, deque
from dataclasses import dataclass
from typing import Protocol
from uuid import uuid4

from ..formulas import Value
from ..domain.contracts import FieldKey
from ..domain.fields import EndpointField
from .reducer import Send, _reading, matches

# Exact IDs outlive confirmation timers. Retain no payloads for superseded sends.
SUPERSEDED_IDS_PER_FIELD = 64


@dataclass(frozen=True, slots=True)
class Sent:
    send: Send
    deadline: float
    correlation: str


@dataclass(frozen=True, slots=True)
class Feedback:
    confirmations: dict[EndpointField, int]
    echoes: dict[EndpointField, int]
    adoptable: dict[EndpointField, object]


class DispatchPort(Protocol):
    """The owner validates the revision and records the send in one turn."""

    async def reserve_dispatch(self, cmd: Send) -> Sent | None: ...

    async def reject(self, cmd: Send) -> None: ...


class Dispatcher:
    def __init__(
        self, model, policies, send, clock, correlation=None, *, locks=None,
    ):
        self.policies = policies
        self.send = send
        self.clock = clock
        self.correlation = correlation or (lambda: uuid4().hex)
        self.dispatched = {}
        self.latest = {}
        self._superseded = defaultdict(lambda: deque(maxlen=SUPERSEDED_IDS_PER_FIELD))
        self.history = defaultdict(deque)
        self.locks = locks if locks is not None else defaultdict(asyncio.Lock)
        self.tasks = set()
        self.closed = False
        self.by_key = {
            key: address for address, keys in model.observations.items() for key in keys
        }

    def _recent(self, address):
        rows = self.history[address]
        while rows and rows[0].deadline <= self.clock():
            rows.popleft()
        return rows

    def evidence(self, observations, correlation):
        """Capture dispatch evidence at receipt, before the session writer can wait."""
        return {
            address: self.dispatched.get(address)
            for address in observations
            if address in self.dispatched
            and not (
                correlation is not None
                and any(
                    sent.correlation == correlation
                    and sent.send.revision != self.dispatched[address]
                    for sent in self._recent(address)
                )
            )
        }

    def feedback(self, observations, correlation) -> Feedback:
        """Classify one sample at receipt, before waiting for the site queue."""
        confirmations = self.evidence(observations, correlation)
        if correlation is None:
            return Feedback(confirmations, {}, observations)
        echoes = {}
        adoptable = {}
        for address, value in observations.items():
            sent = self.latest.get(address)
            if sent and sent.correlation != correlation and (
                address not in confirmations or correlation in self._superseded.get(address, ())
            ):
                # Still report the observed physical state. It proves nothing
                # about the newer send and cannot be a manual edit.
                confirmations.pop(address, None)
                continue
            if sent and sent.correlation == correlation:
                if matches(sent.send.target, _reading(EndpointField(*address), value)):
                    echoes[address] = sent.send.revision
                continue
            adoptable[address] = value
        return Feedback(confirmations, echoes, adoptable)

    def adopted_values(self, observations, correlation, *, snapshot, controls, schedules):
        writes = {}
        for key, source in self.policies.adoption.items():
            if key in controls.locked:
                continue
            addr = self.by_key[source]
            if addr not in observations or schedules.get(key, {}).get("active"):
                continue
            ready = FieldKey(source.node_id, (*source.path[:-1], "available"))
            if (
                snapshot[ready] != Value(True)
                or observations.get((addr.entity_id, "available"), True) is not True
            ):
                continue
            current = _reading(addr, observations[addr])
            if (
                not isinstance(snapshot[source], Value)
                or not isinstance(current, Value)
                or matches(current, snapshot[source])
            ):
                continue
            if any(
                row.correlation == correlation or matches(row.send.target, current)
                for row in self._recent(addr)
            ):
                continue
            control = controls.publications.get((key.node_id, key.path[1]))
            if control and controls.valid(control, key, current.value):
                writes[key] = current.value
        return writes

    def _task(self, work):
        task = asyncio.create_task(work)
        self.tasks.add(task)
        task.add_done_callback(self.tasks.discard)

    def dispatch(self, port: DispatchPort, effects):
        for cmd in effects:
            self._task(self._run(port, cmd))

    def record(self, cmd: Send) -> Sent:
        """Record accepted work synchronously, before releasing the owner's lock."""
        timeout = self.policies.deadlines[cmd.key]
        row = Sent(cmd, self.clock() + timeout, self.correlation())
        if previous := self.latest.get(cmd.address):
            self._superseded[cmd.address].append(previous.correlation)
        self.dispatched[cmd.address] = cmd.revision
        self.latest[cmd.address] = row
        self._recent(cmd.address).append(row)
        return row

    async def _run(self, port: DispatchPort, cmd: Send):
        async with self.locks[cmd.address.entity_id]:
            if self.closed:
                return
            row = await port.reserve_dispatch(cmd)
            if row is None or self.closed:
                return
            timeout = self.policies.deadlines[cmd.key]
            self._task(self._timeout(port, cmd, timeout))
            try:
                async with asyncio.timeout(timeout):
                    await self.send(cmd, row.correlation)
            except Exception:
                if not self.closed:
                    await port.reject(cmd)

    async def _timeout(self, port: DispatchPort, cmd: Send, timeout):
        await asyncio.sleep(timeout)
        if not self.closed:
            await port.reject(cmd)

    async def close(self):
        self.closed = True
        pending = list(self.tasks)
        for task in pending:
            task.cancel()
        await asyncio.gather(*pending, return_exceptions=True)
        self.history.clear()
        self._superseded.clear()
        self.latest.clear()
        self.dispatched.clear()
