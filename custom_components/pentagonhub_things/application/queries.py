"""Site-local indicator calculations. All operations run synchronously on the site loop."""

import logging
from collections import defaultdict
from dataclasses import dataclass, field, replace
from types import MappingProxyType
from uuid import uuid4

from ..compiler.reports import Access, Query, Selection, bind
from ..execution.explain import explain, public
from ..execution.queries import Frame
from ..formulas import Cause, Error, Outcome


@dataclass(slots=True)
class SharedQuery:
    query: Query
    value: Outcome
    readers: set = field(default_factory=set)


class Subscription:
    def __init__(self, service, access):
        self.service = service
        self.access = access
        self.id = uuid4().hex
        self.options = {}
        self._frame = None
        self.closed = False

    @property
    def frame(self):
        if self.closed:
            raise RuntimeError("Retired subscription")
        return self._frame

    def accepts(self, frame):
        return not self.closed and self._frame is frame

    def close(self):
        if self.closed:
            return
        self.closed = True
        self.service.subscriptions.discard(self)
        self._release(self.options)
        self.options = {}
        self._frame = None

    def _release(self, keys):
        service = self.service
        for k in keys:
            shared = service.registry[k]
            shared.readers.remove(self)
            if not shared.readers:
                del service.registry[k]
                for dep in shared.query.dependencies:
                    keys_for_dep = service.index[dep]
                    keys_for_dep.remove(k)
                    if not keys_for_dep:
                        del service.index[dep]

    def _explain(self, shared):
        query = replace(shared.query, access=self.access)
        return explain(self.service.model, query, self.service.snapshot)

    def update(self, additions, removals=()):
        """Validate the full patch and build results before changing ownership."""
        if self.closed:
            raise RuntimeError("Retired subscription")
        service = self.service
        edits, removed = {}, set()
        for selection, details in additions:
            k = service.canonical(selection, self.access)
            if k in edits or type(details) is not bool:
                raise ValueError("Duplicate or invalid selection")
            edits[k] = details
        for selection in removals:
            k = service.canonical(selection, self.access)
            if k in edits or k in removed:
                raise ValueError("Conflicting selections")
            removed.add(k)
        desired = {k: v for k, v in self.options.items() if k not in removed}
        desired.update(edits)
        if self._frame and self.options == desired:
            return self._frame

        added = desired.keys() - self.options.keys()
        missing = added - service.registry.keys()
        queries = bind(
            service.indicators,
            service.model.fields,
            service.tree,
            service.scope,
            missing,
        )
        prepared = {
            k: SharedQuery(q, public(q.compute(service.snapshot.__getitem__)))
            for k, q in queries.items()
        }
        details, values = {}, {}
        for k, opened in desired.items():
            shared = prepared.get(k) or service.registry[k]
            values[k] = shared.value
            if opened:
                details[k] = (
                    self.frame.details[k]
                    if self.options.get(k)
                    else self._explain(shared)
                )
        service.registry.update(prepared)
        for k, shared in prepared.items():
            for dep in shared.query.dependencies:
                service.index[dep].add(k)
        for k in added:
            service.registry[k].readers.add(self)
        self._release(self.options.keys() - desired.keys())
        self.options = desired
        return self._emit(values, details, missing, added)

    def _emit(self, values, details, recalculated, changed):
        self._frame = Frame(
            self.id,
            self.service.snapshot.revision,
            MappingProxyType(values),
            frozenset(recalculated),
            frozenset(changed),
            MappingProxyType(details),
        )
        return self._frame

    def advance(self, affected, traced):
        keys = affected.intersection(self.options)
        opened = {k for k in traced if self.options.get(k)}
        if not keys and not opened:
            return
        values, details = dict(self.frame.values), dict(self.frame.details)
        changed = set()
        for k in keys:
            value = self.service.registry[k].value
            if values[k] != value:
                changed.add(k)
            values[k] = value
        for k in opened:
            details[k] = self._explain(self.service.registry[k])
        self._emit(values, details, keys, changed)


class QueryService:
    def __init__(self, model, snapshot, indicators, tree):
        self.subscriptions = set()
        self.registry = {}
        self.index = defaultdict(set)
        self.replace(model, snapshot, indicators, tree)

    def replace(self, model, snapshot, indicators, tree):
        if not model.graph.owns(snapshot):
            raise ValueError("Foreign snapshot")
        self.close()
        self.model, self.snapshot = model, snapshot
        self.indicators, self.tree = indicators, tree
        self.scope = Access(frozenset(tree.nodes))

    def canonical(self, key, access):
        if key.node_id not in access.nodes or key.node_id not in self.tree.nodes:
            raise PermissionError("Node unavailable")
        view = self.indicators[key.indicator].select(key.view)
        resolved = Selection(key.node_id, key.indicator, view.id)
        if (
            "reports",
        ) in view.formula.dependencies and access.nodes != self.scope.nodes:
            shared = self.registry.get(resolved)
            if shared:
                if any(x.node_id not in access.nodes for x in shared.query.sources):
                    raise PermissionError("Subtree unavailable")
            else:
                self.tree.subtree(key.node_id, access)
        return resolved

    def subscribe(self, selections, *, access, details=()):
        keys = [self.canonical(k, access) for k in selections]
        opened = {self.canonical(k, access) for k in details}
        if not opened <= set(keys) or not keys:
            raise ValueError(
                "Expected a nonempty selection including requested details"
            )
        sub = Subscription(self, access)
        sub.update((k, k in opened) for k in keys)
        self.subscriptions.add(sub)
        return sub

    def _affected(self, inputs):
        return {k for dep in inputs for k in self.index.get(dep, ())}

    def commit(self, base, snapshot, changes):
        if base is not self.snapshot or not self.model.graph.owns(snapshot):
            raise ValueError("Stale or foreign commit")
        self.snapshot = snapshot
        affected = self._affected(changes.changed)
        traced = affected | self._affected(changes.recalculated)
        readers = set()
        for k in traced:
            shared = self.registry[k]
            if k in affected:
                try:
                    shared.value = public(shared.query.compute(snapshot.__getitem__))
                except Exception:
                    # Storage already committed. Keep unrelated streams and effects alive.
                    logging.getLogger(__name__).exception(
                        "Indicator calculation failed"
                    )
                    shared.value = public(
                        Error(Cause("calculation_failed", "Calculation failed", False))
                    )
            readers.update(shared.readers)
        for sub in readers:
            try:
                sub.advance(affected, traced)
            except Exception:
                sub.close()
                logging.getLogger(__name__).exception("Retired failed subscription")

    def close(self):
        for sub in tuple(self.subscriptions):
            sub.close()
