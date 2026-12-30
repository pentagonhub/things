"""One evaluation, including any demand-driven projection and trace work."""

from __future__ import annotations

from collections.abc import Callable, Iterator, Mapping
from dataclasses import replace

from jinja2 import Undefined, UndefinedError

from .analysis import REDUCTIONS, Site
from .collections import (
    Item,
    Projection,
    ReductionGroup,
    flatten,
    items,
    native,
    recover,
    reduce_values,
)
from .values import (
    Absent,
    Cause,
    Error,
    Evaluation,
    EvaluationFailure,
    EvaluationTrace,
    Outcome,
    Resolver,
    TraceStep,
    Unknown,
    Value,
    freeze,
    lookup,
)


def _outcome(value) -> Outcome:
    if isinstance(value, (Unknown, Absent, Error, Value)):
        return value
    if value is None:
        return Unknown()
    if isinstance(value, Undefined):
        return Absent()
    return Value(value)


def _materialize(value):
    """Consume projections before leaving the evaluation and freezing results."""
    if isinstance(value, ReductionGroup):
        raise EvaluationFailure(
            Cause("missing_reduction", "Expected a reduction after grouping", True)
        )
    if isinstance(value, (Projection, Iterator, list, tuple)):
        return tuple(_materialize(native(v)) for v in value)
    if isinstance(value, Mapping):
        return {k: _materialize(native(v)) for k, v in value.items()}
    if isinstance(value, Undefined):
        return Absent()
    return value


class _Trace:
    """Record postorder links. A temporary refers to its original assignment."""

    def __init__(self):
        self.steps: list[TraceStep] = []
        self.stack: list[list[int]] = [[]]
        self.variables: dict[int, int] = {}

    def begin(self, site):
        self.stack.append(
            [] if site.binding is None else [self.variables[site.binding]]
        )

    def finish(self, site, value, source=None, operation=None):
        children = tuple(self.stack.pop())
        op = operation or site.operation
        branch = None
        if not isinstance(value, Error):
            if op == "if" and site.branches:
                branch = (
                    "then"
                    if len(children) > 1
                    and self.steps[children[1]].location.index in site.branches
                    else "else"
                )
            elif op in ("and", "or"):
                branch = "left" if len(children) == 1 else "right"
            elif op == "on_error" and not site.depth:
                branch = "fallback" if len(children) > 1 else "primary"
        # Never traverse an input record or consume an iterator for tracing.
        data = (
            _outcome(value)
            if isinstance(
                value,
                (bool, int, float, str, type(None), Unknown, Error, Absent, Undefined),
            )
            else None
        )
        index = len(self.steps)
        self.steps.append(
            TraceStep(
                op,
                site.location,
                children,
                data,
                site.selector or site.path,
                freeze(source),
                branch,
            )
        )
        if op == "set" and site.path:
            self.variables[site.location.index] = index
        self.stack[-1].append(index)

    def result(self, outcome):
        # The final expression can also be a materialized list.
        result = len(self.steps) - 1
        self.steps[result] = replace(self.steps[result], outcome=outcome)
        return EvaluationTrace(tuple(self.steps), result)


class Session:
    def __init__(self, resolver: Resolver, sites: tuple[Site, ...], trace: bool):
        self.resolver = resolver
        self.sites = sites
        self.variables = {}
        self.trace = _Trace() if trace else None

    def evaluate(self, render: Callable) -> Evaluation:
        try:
            result = render(self)
        except EvaluationFailure as exc:
            result = Error(exc.cause)
        return Evaluation(result, self.trace.result(result) if self.trace else None)

    def read(self, index):
        site = self.sites[index]
        if site.binding is None:
            return self.resolver.resolve(site.path)
        value = self.variables[site.binding]
        for key in site.path[1:]:
            value = lookup(value, key)
        return value

    def assign(self, index, expression):
        self.variables[index] = self.step(index, expression)

    def step(self, index, expression, final=False):
        site = self.sites[index]
        if self.trace:
            self.trace.begin(site)
        try:
            raw = self._execute(site, expression)
            value = native(raw, site.location)
            if final:
                value = (
                    raw if isinstance(raw, Unknown) else _outcome(_materialize(value))
                )
        except EvaluationFailure as exc:
            if self.trace:
                self.trace.finish(site, Error(exc.cause))
            raise
        if self.trace:
            self.trace.finish(site, raw if isinstance(raw, Unknown) else value)
        return value

    @staticmethod
    def _execute(site, expression):
        try:
            return expression()
        except (TypeError, ZeroDivisionError, OverflowError, UndefinedError) as exc:
            # Translate only an operand error raised by this generated expression.
            # Exceptions within a resolver, plugin or nested call must escape.
            origin = exc.__traceback__.tb_next
            if origin is None or origin.tb_frame.f_code is not expression.__code__:
                raise
            if origin.tb_next is not None and not (
                isinstance(exc, UndefinedError)
                and origin.tb_next.tb_frame.f_globals.get("__name__")
                == "jinja2.runtime"
            ):
                raise
            if isinstance(exc, ZeroDivisionError):
                code = "division_by_zero"
            elif isinstance(exc, UndefinedError):
                code = "undefined_operand"
            elif site.operation == "compare":
                code = "invalid_comparison"
            elif site.operation in (
                "add",
                "sub",
                "mul",
                "div",
                "floordiv",
                "mod",
                "pow",
                "pos",
                "neg",
            ):
                code = "invalid_operand"
            else:
                raise
            raise EvaluationFailure(
                Cause(code, str(exc), True, site.location)
            ) from None

    def apply(self, index, value, *args):
        site = self.sites[index]
        if site.operation == "on_error" and not site.depth:
            return recover(value, args[0])
        return self._apply(site, value, args, site.depth)

    def _apply(self, site: Site, value, args, depth):
        op = site.operation
        if depth or op in ("selectattr", "map_attribute"):
            return self._project(site, value, args, depth)
        if op in REDUCTIONS:
            if isinstance(value, ReductionGroup):
                return self._reduce_group(site, value, value.known_only, root=True)
            if self.trace and not isinstance(value, Projection):
                value = self._watch(
                    site, Projection.from_items(items(value, site.location))
                )
            return reduce_values(op, value, site.location)
        if op == "coalesce":
            return args[0] if value is None else value
        if op == "known":
            if isinstance(value, ReductionGroup):
                return replace(value, known_only=True)
            return Projection(
                value, lambda v: Undefined() if v is None else v, location=site.location
            )
        if op == "list":
            return list(Projection.from_items(items(value, site.location)))
        if op == "count":
            return sum(1 for _ in Projection.from_items(items(value, site.location)))
        if op == "flatten":
            return flatten(value, site.location)
        if op.startswith("test:"):
            return self._test(site, value, args)
        result = site.function(value, *args)
        if isinstance(result, Projection):
            return self._watch(site, result)
        return native(result, site.location)

    def _reduce_group(self, site, group, known, *, root=False):
        def evaluate(member):
            if isinstance(member, ReductionGroup):

                def reduce_child():
                    return self._reduce_group(site, member, known)

                return self._observe(
                    site, member, reduce_child, "group:" + site.operation
                )
            value = member.read()
            return Undefined() if known and value is None else value

        stream = Projection.from_items(
            Item(member.source, lambda member=member: evaluate(member))
            for member in group.members
        )
        return reduce_values(site.operation, stream, site.location, omit_empty=not root)

    @staticmethod
    def _test(site, value, args):
        # The allowlisted Jinja tests operate on data. Registered Python
        # filters run outside this boundary and keep their own exceptions.
        try:
            return site.function(value, *args)
        except (TypeError, ZeroDivisionError, UndefinedError) as exc:
            code = (
                "division_by_zero"
                if isinstance(exc, ZeroDivisionError)
                else "invalid_test"
            )
            raise EvaluationFailure(
                Cause(code, str(exc), True, site.location)
            ) from None

    def _observe(self, site, item, call, operation):
        if self.trace:
            self.trace.begin(site)
        try:
            result = call()
            value = native(result, site.location)
        except EvaluationFailure as exc:
            if self.trace:
                self.trace.finish(site, Error(exc.cause), item.source, operation)
            raise
        if self.trace:
            self.trace.finish(site, result, item.source, operation)
        return value

    def _watch(self, site, projection):
        # Attribute the item to the selector even when consumption is deferred.
        return Projection.from_items(
            Item(
                i.source,
                lambda i=i: self._observe(site, i, i.read, "item:" + site.operation),
            )
            for i in projection.items()
        )

    def _project(self, site, values, args, depth):
        def project(item):
            if depth == 1 and site.operation == "on_error":
                return recover(item.read, args[0])
            row = item.read()
            if isinstance(row, Undefined):
                return row
            if depth:
                return self._apply(site, row, args, depth - 1)
            selected = row
            for part in site.selector:
                selected = lookup(selected, part)
            if self.trace:
                selected = self._observe(site, item, lambda: selected, "attribute")
            else:
                selected = native(selected, site.location)
            if site.operation == "map_attribute":
                return selected
            match = (
                self._test(site, selected, args[2:])
                if site.function
                else bool(selected)
            )
            return row if match else Undefined()

        return Projection.from_items(
            Item(
                item.source,
                lambda item=item: self._observe(
                    site, item, lambda: project(item), "item:" + site.operation
                ),
            )
            for item in items(values, site.location)
        )
