"""Site interval definitions and field assignment rules, independent of storage."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from typing import TYPE_CHECKING

from .contracts import ModelError, Path, identifier, mapping
from .types import ValueType, resolve_type

if TYPE_CHECKING:
    from ..scheduling import Program

INTERVAL_SCHEMA = 6


@dataclass(frozen=True, slots=True)
class ScheduleDefinition:
    name: str
    type: ValueType
    program: Program
    editor: str = "intervals"


def compile_interval(raw, types, path: Path) -> ScheduleDefinition:
    # The shared domain is also present in the point-only release archive.
    from ..scheduling import ProgramError, compile_program

    mapping(raw, path, ("name", "type", "editor", "program"))
    name = raw.get("name")
    if not isinstance(name, str) or not name.strip():
        raise ModelError((*path, "name"), "Expected a nonempty schedule name")
    if raw.get("editor") != "intervals":
        raise ModelError((*path, "editor"), "Expected intervals")
    kind = resolve_type(raw, types, path)
    try:
        program = compile_program(raw.get("program"), kind.accepts)
    except ProgramError as exc:
        # YAML source locations index array items as string path components.
        parts = exc.path.replace("[", ".").replace("]", "").split(".")
        raise ModelError((*path, *parts), exc.message) from exc
    return ScheduleDefinition(name, kind, program)


def compatible(source: ValueType, target: ValueType) -> bool:
    if source.primitive != "number":
        return source.fits_field(target)
    if target.primitive != "number" or source.unit != target.unit:
        return False
    return not (
        source.min is not None
        and target.max is not None
        and source.min > target.max
        or target.min is not None
        and source.max is not None
        and target.min > source.max
    )


def initial_assignment(
    field, schedules: Mapping[str, ScheduleDefinition]
) -> str | None:
    path = (*field.path, "schedule")
    if "initial" not in field.spec or field.editable_options:
        raise ModelError(path, "Schedules require a saved field with a static type")
    raw = field.spec["schedule"]
    if raw is True:
        return None
    data = mapping(raw, path, ("initial",))
    target = (*path, "initial")
    name = identifier(data.get("initial"), target)
    if name not in schedules or not compatible(schedules[name].type, field.type):
        raise ModelError(target, f"Missing or incompatible schedule {name}")
    return name
