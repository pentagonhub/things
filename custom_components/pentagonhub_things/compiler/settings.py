"""Compile storage identities and ordering without reading the settings document."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from dataclasses import dataclass
from graphlib import CycleError, TopologicalSorter
from types import MappingProxyType

from ..domain.contracts import FieldKey, ModelError, mapping
from ..domain.fields import Field
from ..domain.intervals import ScheduleDefinition, initial_assignment
from ..formulas import Value
from .graph import FieldGraph
from .references import ReferenceBinding


@dataclass(frozen=True, slots=True)
class SettingValue:
    value: bool | str | int | float
    schedule_id: str | None


Selection = tuple[FieldKey, str | bool]


@dataclass(frozen=True, slots=True)
class SettingKey:
    field: FieldKey
    memory: tuple[Selection, ...]
    variant: Selection | None


@dataclass(frozen=True, slots=True)
class SettingBinding:
    field: FieldKey
    initial: SettingValue
    schedulable: bool
    memory: tuple[FieldKey, ...]
    variant: FieldKey | None
    write_access: str

    @property
    def dependencies(self) -> tuple[FieldKey, ...]:
        return self.memory if self.variant is None else (*self.memory, self.variant)

    def resolve(self, read: Callable[[FieldKey], object]) -> SettingKey | None:
        """Only complete, known selections identify a record. False is a valid ID."""
        memory = []
        for key in self.memory:
            selection = read(key)
            if not isinstance(selection, Value) or type(selection.value) not in (
                str,
                bool,
            ):
                return None
            memory.append((key, selection.value))
        variant = None
        if self.variant is not None:
            selection = read(self.variant)
            if not isinstance(selection, Value) or type(selection.value) not in (
                str,
                bool,
            ):
                return None
            variant = (self.variant, selection.value)
        return SettingKey(self.field, tuple(memory), variant)


def _references(key: FieldKey, field: Field, name: str, program: FieldGraph):
    if name not in field.spec:
        return ()
    path = (*field.path, name)
    block = mapping(field.spec[name], path, ("by",))
    path = (*path, "by")
    raw = block.get("by")
    refs = raw if name == "memory" and isinstance(raw, (list, tuple)) else (raw,)
    if not refs:
        raise ModelError(path, "Expected at least one local selector")
    result = set()
    for ref in refs:
        if not isinstance(ref, str) or not ref.startswith("local."):
            raise ModelError(path, "Expected a local field reference")
        selector = FieldKey(key.node_id, tuple(ref.split(".")))
        # A renamed alias or a second path must not create another household.
        link = program.bindings.get(selector)
        if isinstance(link, ReferenceBinding):
            selector = link.owner
        source = program.fields.get(selector)
        if (
            source is None
            or source.type is None
            or source.type.primitive not in ("boolean", "enum")
        ):
            raise ModelError(path, f"Expected a typed boolean or enum selector: {ref}")
        if selector in result:
            raise ModelError(path, f"Duplicate selector {ref}")
        result.add(selector)
    return tuple(sorted(result, key=str))


def compile_settings(
    program: FieldGraph, schedules: Mapping[str, ScheduleDefinition]
) -> Mapping[FieldKey, SettingBinding]:
    """Check implicit selector edges together with explicit formula dependencies."""
    bindings = {}
    order = TopologicalSorter()
    for key, binding in program.bindings.items():
        order.add(key, *binding.dependencies)
    for key in program.initial:
        field = program.fields[key]
        memory = _references(key, field, "memory", program)
        variants = _references(key, field, "variants", program)
        if (
            variants
            and variants[0].node_id != key.node_id
            and program.fields[variants[0]].editable_options
        ):
            raise ModelError(
                (*field.path, "variants", "by"),
                "A forwarded editable list can only select memory",
            )
        if variants and variants[0] in memory:
            raise ModelError(
                (*field.path, "variants", "by"),
                "Selector already selects the memory owner",
            )
        enabled = "schedule" in field.spec
        schedule_id = initial_assignment(field, schedules) if enabled else None
        bindings[key] = SettingBinding(
            key,
            SettingValue(field.spec["initial"], schedule_id),
            enabled,
            memory,
            variants[0] if variants else None,
            field.spec.get("write_access", "control"),
        )
        order.add(key, *bindings[key].dependencies)
    try:
        return MappingProxyType(
            {k: bindings[k] for k in order.static_order() if k in bindings}
        )
    except CycleError as exc:
        cycle = exc.args[1]
        # The field compiler already rejected cycles made only of formulas.
        index = next(i for i, key in enumerate(cycle) if key in bindings)
        key = cycle[index]
        source = cycle[index - 1] if index else cycle[-2]
        name = "variants" if source == bindings[key].variant else "memory"
        raise ModelError(
            (*program.fields[key].path, name, "by"),
            "Selector cycle " + " -> ".join(map(str, cycle)),
        ) from exc
