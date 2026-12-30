"""Static checks and symbolic dependencies on the original, unoptimized Jinja AST."""

from __future__ import annotations

from collections.abc import Callable, Iterable
from dataclasses import dataclass
from inspect import signature

from jinja2 import nodes

from .values import FormulaError, Path, SourceLocation

Origins = frozenset[Path]
REDUCTIONS = frozenset({"mean", "any", "all", "min", "max", "common"})
BUILTINS = REDUCTIONS | {
    "coalesce",
    "known",
    "flatten",
    "count",
    "list",
    "map",
    "selectattr",
    "on_error",
}


@dataclass(frozen=True, slots=True)
class Argument:
    origins: Origins
    constant: bool
    value: object = None


@dataclass(frozen=True, slots=True)
class FilterCall:
    name: str
    origins: Origins
    arguments: tuple[Argument, ...]
    location: SourceLocation

    def literal(self, index: int) -> str:
        if index < len(self.arguments):
            arg = self.arguments[index]
            if arg.constant and isinstance(arg.value, str) and arg.value:
                return arg.value
        raise FormulaError(
            f"{self.name} requires a literal string at argument {index}", self.location
        )


def _parts(name: str, loc: SourceLocation) -> Path:
    parts = name.split(".")
    if any(not part or part.startswith("_") for part in parts):
        raise FormulaError("Invalid field selector", loc)
    return tuple(int(s) if s.isdigit() else s for s in parts)


def field_argument(index: int) -> Callable[[FilterCall], Origins]:
    """Declare the paths selected by a literal argument of a registered filter."""

    def dependencies(call: FilterCall) -> Origins:
        parts = _parts(call.literal(index), call.location)
        return frozenset(origin + parts for origin in call.origins)

    return dependencies


@dataclass(frozen=True, slots=True)
class Registration:
    function: Callable
    dependencies: Callable[[FilterCall], Iterable[Path]] | None = None


@dataclass(frozen=True, slots=True)
class Reference:
    value: str
    location: SourceLocation


@dataclass(frozen=True, slots=True)
class Site:
    operation: str
    location: SourceLocation
    path: Path = ()
    binding: int | None = None
    # Flatten nested map("map", "filter", ...) into a depth and a leaf.
    depth: int = 0
    function: Callable | None = None
    selector: Path = ()
    branches: tuple[int, ...] = ()


def _segment(node, loc):
    if isinstance(node, nodes.Getattr):
        key = node.attr
    elif isinstance(node.arg, nodes.Const) and type(node.arg.value) in (str, int):
        key = node.arg.value
    else:
        raise FormulaError("Expected a static field key", loc)
    if isinstance(key, str) and (not key or key.startswith("_")):
        raise FormulaError("Invalid field name", loc)
    return key


def _check_arity(func, args, loc):
    try:
        params = signature(func)
    except (TypeError, ValueError) as exc:
        raise FormulaError(
            "Register a callable with an inspectable signature", loc
        ) from exc
    try:
        params.bind(None, *args)
    except TypeError as exc:
        raise FormulaError(str(exc), loc) from exc


class Analysis:
    """One compilation. Only frozen sites and public descriptions survive."""

    def __init__(self, roots, filters, tests, source):
        self.roots = roots
        self.filters = filters
        self.tests = tests
        self.source = source
        self.sites: list[Site] = []
        self.dependencies: set[Path] = set()
        self.calls: list[FilterCall] = []
        self.references: list[Reference] = []
        self.aliases: dict[str, tuple[int, Origins]] = {}

    def location(self, node):
        return SourceLocation(node.lineno or 1, self.source, len(self.sites))

    def site(self, node, operation, **kwargs):
        node.site = len(self.sites)
        self.sites.append(Site(operation, self.location(node), **kwargs))

    def validate(self, tree, reference: bool):
        output = None
        for stmt in tree.body:
            if isinstance(stmt, nodes.Assign) and isinstance(stmt.target, nodes.Name):
                name = stmt.target.name
                if output is not None or name in self.roots or name.startswith("_"):
                    raise FormulaError(
                        "Expected a temporary assignment before the result",
                        self.location(stmt),
                    )
                origins = self.expression(stmt.node)
                self.site(stmt, "set", path=(name,))
                self.aliases[name] = (stmt.site, origins)
            elif isinstance(stmt, nodes.Output):
                for node in stmt.nodes:
                    if isinstance(node, nodes.TemplateData) and not node.data.strip():
                        continue
                    if output is not None or isinstance(node, nodes.TemplateData):
                        raise FormulaError(
                            "Expected one result and no free text", self.location(node)
                        )
                    output = node
                    self.expression(node)
            else:
                raise FormulaError(
                    "Only simple set assignments and one result are allowed",
                    self.location(stmt),
                )
        if output is None:
            raise FormulaError(
                "Expected one output expression", SourceLocation(1, self.source)
            )
        if reference:
            self.reference(output)

    def reference(self, node):
        loc = self.sites[node.site].location
        if isinstance(node, nodes.Const) and isinstance(node.value, str):
            self.references.append(Reference(node.value, loc))
        elif isinstance(node, nodes.CondExpr) and node.expr2 is not None:
            self.reference(node.expr1)
            self.reference(node.expr2)
        else:
            raise FormulaError(
                "Expected a literal reference or a conditional with two literal alternatives",
                loc,
            )

    def resolve_path(self, node) -> Origins:
        loc = self.location(node)
        root = node
        parts = []
        while isinstance(root, (nodes.Getattr, nodes.Getitem)):
            parts.append(_segment(root, loc))
            root = root.node
        if not isinstance(root, nodes.Name):
            raise FormulaError("Only static input and temporary paths are allowed", loc)
        tail = tuple(reversed(parts))
        if root.name in self.aliases:
            slot, origins = self.aliases[root.name]
            resolved = frozenset(p + tail for p in origins)
            if tail:
                self.dependencies.update(resolved)
            self.site(node, "temporary", binding=slot, path=(root.name, *tail))
            return resolved
        if root.name not in self.roots or root.name.startswith("_"):
            raise FormulaError(f"Unknown input {root.name!r}", loc)
        path = (root.name, *tail)
        self.dependencies.add(path)
        self.site(node, "read", path=path)
        return frozenset({path})

    def expression(self, node) -> Origins:
        if isinstance(node, (nodes.Name, nodes.Getattr, nodes.Getitem)):
            return self.resolve_path(node)
        if isinstance(node, (nodes.Filter, nodes.Test)):
            return self.call(node)
        if isinstance(node, nodes.CondExpr):
            self.expression(node.test)
            origins = self.expression(node.expr1)
            if node.expr2 is not None:
                origins |= self.expression(node.expr2)
            self.site(node, "if", branches=(node.expr1.site,))
            return origins
        if isinstance(node, nodes.Compare):
            self.expression(node.expr)
            for operand in node.ops:
                self.expression(operand.expr)
            self.site(node, "compare", path=tuple(op.op for op in node.ops))
            return frozenset()
        if not isinstance(
            node,
            (
                nodes.Const,
                nodes.List,
                nodes.Tuple,
                nodes.BinExpr,
                nodes.UnaryExpr,
                nodes.Concat,
            ),
        ):
            raise FormulaError(
                f"Unsupported expression {type(node).__name__}", self.location(node)
            )
        origins = frozenset()
        for child in node.iter_child_nodes():
            origins |= self.expression(child)
        self.site(node, type(node).__name__.lower())
        return origins

    def call(self, node):
        loc = self.location(node)
        if node.dyn_args is not None or node.dyn_kwargs is not None:
            raise FormulaError("Dynamic arguments are not allowed", loc)
        origins = self.expression(node.node)
        args = list(node.args)
        name = node.name
        if node.kwargs:
            if (
                name != "map"
                or args
                or len(node.kwargs) != 1
                or node.kwargs[0].key != "attribute"
            ):
                raise FormulaError(
                    "Only map(attribute=...) accepts a named argument", loc
                )
            args = [node.kwargs[0].value]
        desc = tuple(
            Argument(
                self.expression(a),
                isinstance(a, nodes.Const),
                getattr(a, "value", None),
            )
            for a in args
        )
        loc = self.location(node)
        if isinstance(node, nodes.Test):
            func = self.tests.get(name)
            if func is None:
                raise FormulaError(f"Unknown test {name!r}", loc)
            _check_arity(func, desc, loc)
            self.site(node, "test:" + name, function=func)
            return frozenset()
        depth = 0
        # Keep literal filter names out of the runtime argument vector.
        while name == "map":
            call = FilterCall(name, origins, desc, loc)
            self.calls.append(call)
            if node.kwargs:
                selector = _parts(call.literal(0), loc)
                paths = field_argument(0)(call)
                self.dependencies.update(paths)
                self.site(node, "map_attribute", selector=selector)
                return paths
            name = call.literal(0)
            depth += 1
            desc = desc[1:]
        call = FilterCall(name, origins, desc, loc)
        self.calls.append(call)
        function = None
        selector = ()
        if name == "selectattr":
            selector = _parts(call.literal(0), loc)
            self.dependencies.update(field_argument(0)(call))
            if len(desc) > 1:
                test = call.literal(1)
                function = self.tests.get(test)
                if function is None:
                    raise FormulaError(f"Unknown test {test!r}", loc)
                _check_arity(function, desc[2:], loc)
        elif name in BUILTINS:
            required = int(name in ("on_error", "coalesce"))
            if len(desc) != required:
                raise FormulaError(f"{name} expects {required} arguments", loc)
        else:
            reg = self.filters.get(name)
            if reg is None:
                raise FormulaError(f"Unknown filter {name!r}", loc)
            function = reg.function
            _check_arity(function, desc, loc)
            if reg.dependencies:
                projected = frozenset(reg.dependencies(call))
                self.dependencies.update(projected)
                origins = projected
        self.site(node, name, depth=depth, function=function, selector=selector)
        return origins
