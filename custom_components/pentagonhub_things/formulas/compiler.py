"""Use Jinja's parser and code generator, with typed output and lazy reads."""

from __future__ import annotations

from collections.abc import Callable, Iterable, Mapping
from dataclasses import dataclass

from jinja2 import Environment, TemplateSyntaxError, nodes
from jinja2.compiler import CodeGenerator
from jinja2.defaults import DEFAULT_TESTS

from .analysis import BUILTINS, Analysis, FilterCall, Reference, Registration, Site
from .evaluation import Session
from .values import (
    DictResolver,
    Evaluation,
    FormulaError,
    Path,
    Resolver,
    SourceLocation,
)


class _Generator(CodeGenerator):
    """Emit ordinary Jinja operators inside per-operation evaluation scopes.

    Only validated nodes reach this generator. Site numbers, never user text,
    select pre-bound paths, tests and filters. Formatting output as text would
    lose type information and Jinja's constant folding would execute filters
    at compile time.
    """

    def write_commons(self):
        super().write_commons()
        self.writeline("run = context['session']")

    def visit_Assign(self, node, frame):
        self.writeline(f"run.assign({node.site}, lambda: ", node)
        self.visit(node.node, frame)
        self.write(")")

    def visit_Output(self, node, frame):
        for expr in node.nodes:
            if not isinstance(expr, nodes.TemplateData):
                self.writeline("yield ", expr)
                self.expression(expr, frame, final=True)

    def visit(self, node, frame=None, *args, **kwargs):
        if isinstance(node, nodes.Expr):
            self.expression(node, frame)
        else:
            super().visit(node, frame, *args, **kwargs)

    def expression(self, node, frame, *, final=False):
        site = self.environment.sites[node.site]
        self.write(f"run.step({node.site}, lambda: ")
        if isinstance(node, (nodes.Name, nodes.Getattr, nodes.Getitem)):
            self.write(f"run.read({node.site})")
        elif isinstance(node, (nodes.Filter, nodes.Test)):
            self.call(node, frame, site)
        else:
            # In particular, leave if, and, or and chained comparisons lazy.
            super().visit(node, frame)
        self.write(", True)" if final else ")")

    def call(self, node, frame, site):
        handler = site.operation == "on_error"
        self.write(f"run.apply({node.site}, ")
        if handler and not site.depth:
            self.write("lambda: ")
        self.visit(node.node, frame)
        for arg in node.args[site.depth :]:
            self.write(", ")
            if handler:
                self.write("lambda: ")
            self.visit(arg, frame)
        self.write(")")


class _Environment(Environment):
    code_generator_class = _Generator
    sites: tuple[Site, ...]


@dataclass(frozen=True, slots=True)
class Formula:
    dependencies: frozenset[Path]
    filters: tuple[FilterCall, ...]
    references: tuple[Reference, ...]
    _sites: tuple[Site, ...]
    _render: Callable

    @property
    def direct_path(self) -> Path | None:
        """Return the input path only for an unmodified, single read."""
        if len(self._sites) == 1 and self._sites[0].operation == "read":
            return self._sites[0].path
        return None

    @property
    def input_paths(self) -> frozenset[Path]:
        """Paths passed to the resolver, excluding symbolic selector dependencies."""
        return frozenset(site.path for site in self._sites if site.operation == "read")

    @property
    def reference_ids(self) -> frozenset[str]:
        return frozenset(ref.value for ref in self.references)

    def evaluate(
        self, inputs: Mapping | Resolver, *, trace: bool = False
    ) -> Evaluation:
        resolver = DictResolver(inputs) if isinstance(inputs, Mapping) else inputs
        session = Session(resolver, self._sites, trace)
        return session.evaluate(self._render)


class FormulaEngine:
    """An isolated registry. Existing compiled formulas keep their bindings."""

    def __init__(
        self,
        roots: Iterable[str] = (),
        *,
        tests: Iterable[str] = (
            "defined",
            "undefined",
            "none",
            "sameas",
            "eq",
            "equalto",
            "ne",
            "lt",
            "le",
            "gt",
            "ge",
            "boolean",
            "true",
            "false",
            "number",
            "integer",
            "float",
            "string",
            "in",
            "odd",
            "even",
            "mapping",
            "sequence",
            "iterable",
            "divisibleby",
        ),
    ):
        self._roots = frozenset(roots)
        self._filters: dict[str, Registration] = {}
        self._tests = {name: DEFAULT_TESTS[name] for name in tests}

    def register_filter(
        self,
        name: str,
        function: Callable,
        *,
        dependencies: Callable[[FilterCall], Iterable[Path]] | None = None,
    ) -> None:
        if (
            name in BUILTINS
            or name in self._filters
            or name == "map_attribute"
            or not name.isidentifier()
            or name.startswith("_")
        ):
            raise ValueError(f"Invalid or duplicate filter {name!r}")
        self._filters[name] = Registration(function, dependencies)

    def compile(
        self, text: str, *, source: str | None = None, reference: bool = False
    ) -> Formula:
        env = _Environment(optimized=False, autoescape=False)
        env.globals.clear()
        env.tests = self._tests.copy()
        # Jinja generates local filter bindings even for custom filter visitors.
        # All actual calls go through the statically checked site in Session.
        env.filters = {name: reg.function for name, reg in self._filters.items()}
        analysis = Analysis(self._roots, self._filters, self._tests, source)
        try:
            tree = env.parse(text)
            analysis.validate(tree, reference)
            env.sites = tuple(analysis.sites)
            template = env.from_string(tree)
        except TemplateSyntaxError as exc:
            raise FormulaError(exc.message, SourceLocation(exc.lineno, source)) from exc

        def render(session):
            context = template.new_context({"session": session}, shared=True)
            return next(template.root_render_func(context))

        return Formula(
            frozenset(analysis.dependencies),
            tuple(analysis.calls),
            tuple(analysis.references),
            env.sites,
            render,
        )
