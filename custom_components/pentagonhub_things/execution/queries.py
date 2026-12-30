"""Read-only query subscriptions. The caller supplies committed snapshots in order."""

from __future__ import annotations

from dataclasses import dataclass
import logging
from threading import RLock
from types import MappingProxyType
from collections.abc import Mapping
from uuid import uuid4

from ..formulas import Outcome
from ..reactive import Calculation, ReactiveEngine
from ..compiler.reports import Access, Selection, bind
from .explain import Explanation, explain, public


@dataclass(frozen=True, slots=True)
class Frame:
    generation: str
    revision: int
    values: Mapping[Selection, Outcome]
    recalculated: frozenset[Selection]
    changed: frozenset[Selection]
    details: Mapping[Selection, Explanation]


class Subscription:
    """An independent selection, graph and snapshot for one client."""

    def __init__(self, service):
        self._service = service
        self._closed = False
        self._frame = None
        self._access = None

    def _canonical(self, key):
        if key.view is not None:
            return key
        first = self._service._indicators[key.indicator].views[0]
        return Selection(key.node_id, key.indicator, first.id)

    def select(self, selections, *, access: Access, details=()):
        """Replace the selection atomically and invalidate previous responses."""
        service = self._service
        with service._lock:
            self._check()
            if access != self._access:
                # A failed reauthorization must invalidate old data too.
                self._release()
            try:
                queries = bind(
                    service._indicators,
                    service._model.fields,
                    service._hierarchy,
                    access,
                    selections,
                )
                keys = frozenset(queries)
                opened = frozenset(self._canonical(k) for k in details)
                if not opened <= keys:
                    raise KeyError("Select the view before requesting its details")
                inputs = frozenset(
                    d for query in queries.values() for d in query.dependencies
                )
                graph = ReactiveEngine(
                    inputs,
                    {
                        k: Calculation(q.dependencies, q.compute)
                        for k, q in queries.items()
                    },
                )
                state = graph.initialize({k: service._snapshot[k] for k in inputs})
                self._queries, self._inputs = queries, inputs
                self._graph, self._state = graph, state
                self._access, self._opened = access, opened
                self._generation = uuid4().hex
                return self._emit(keys, keys, opened)
            except Exception:
                self.close()
                raise

    def _emit(self, recalculated, changed, refresh):
        service = self._service
        details = (
            {}
            if self._frame is None or self._frame.generation != self._generation
            else dict(self._frame.details)
        )
        for key in refresh:
            details[key] = explain(
                service._model, self._queries[key], service._snapshot
            )
        self._frame = Frame(
            self._generation,
            service._snapshot.revision,
            MappingProxyType({k: public(self._state[k]) for k in self._queries}),
            frozenset(recalculated),
            frozenset(changed),
            MappingProxyType(details),
        )
        return self._frame

    def _advance(self, snapshot, changes):
        modified = self._inputs.intersection(changes.changed)
        if not modified and not self._opened:
            return None
        evidence = changes.changed | changes.recalculated
        refresh = {
            k
            for k in self._opened
            if not self._queries[k].dependencies.isdisjoint(evidence)
        }
        if not modified and not refresh:
            return None
        self._state, delta = self._graph.update(
            self._state, {k: snapshot[k] for k in modified}
        )
        return self._emit(
            delta.recalculated, delta.changed.intersection(self._queries), refresh
        )

    def inspect(self, key):
        """Trace once, releasing the raw trace before returning authorized facts."""
        with self._service._lock:
            self._check()
            return explain(
                self._service._model,
                self._queries[self._canonical(key)],
                self._service._snapshot,
            )

    def _check(self):
        if self._closed or self._service._closed:
            raise RuntimeError("Retired subscription")

    @property
    def frame(self):
        with self._service._lock:
            self._check()
            return self._frame

    def accepts(self, frame):
        with self._service._lock:
            return not self._closed and self._frame is frame

    def _release(self):
        self._graph = self._state = self._frame = None
        self._queries = self._inputs = self._access = self._opened = None

    def close(self):
        with self._service._lock:
            self._closed = True
            self._service._subscriptions.discard(self)
            self._release()


class QueryService:
    """Serialize initial capture, selection changes and commits for one model instance."""

    def __init__(self, model, snapshot, indicators, hierarchy):
        self._subscriptions = set()
        self._lock = RLock()
        self._closed = False
        self._install(model, snapshot, indicators, hierarchy)

    def _install(self, model, snapshot, indicators, hierarchy):
        if not model.graph.owns(snapshot):
            raise ValueError("Snapshot belongs to a different model instance")
        self._indicators = indicators
        for sub in tuple(self._subscriptions):
            sub.close()
        self._model = model
        self._snapshot = snapshot
        self._hierarchy = hierarchy

    def replace(self, model, snapshot, indicators, hierarchy):
        with self._lock:
            self._check()
            self._install(model, snapshot, indicators, hierarchy)

    def _check(self):
        if self._closed:
            raise RuntimeError("Retired query service")

    def subscribe(self, selections, *, access: Access, details=()):
        with self._lock:
            self._check()
            sub = Subscription(self)
            sub.select(selections, access=access, details=details)
            self._subscriptions.add(sub)
            return sub

    def commit(self, base, snapshot, changes):
        """Notify only after a runtime commit. Return frames for affected subscribers."""
        with self._lock:
            self._check()
            if base is not self._snapshot or not self._model.graph.owns(snapshot):
                raise ValueError("Stale or foreign commit")
            if snapshot is not base and snapshot.revision != base.revision + 1:
                raise ValueError("Expected consecutive committed revisions")
            self._snapshot = snapshot
            frames = {}
            for sub in tuple(self._subscriptions):
                try:
                    frame = sub._advance(snapshot, changes)
                except Exception:
                    # Retire a broken listener without rolling back or interrupting others.
                    sub.close()
                    logging.getLogger(__name__).exception(
                        "Retired failed indicator subscription"
                    )
                    continue
                if frame is not None:
                    frames[sub] = frame
            return frames

    def close(self):
        with self._lock:
            for sub in tuple(self._subscriptions):
                sub.close()
            self._closed = True
            self._model = self._snapshot = self._hierarchy = self._indicators = None
