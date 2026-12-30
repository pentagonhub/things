"""Assemble explicit include destinations before any profile is resolved."""

from __future__ import annotations

from pathlib import Path

from ..domain.contracts import ModelError
from ..domain.intervals import INTERVAL_SCHEMA
from .source import Declaration, read_file

CATEGORIES = ("nodes", "sites", "spaces", "groups", "things", "indicators")
# Only structural mappings are traversed. A thing's children are HA bindings.
BRANCHES = {
    "sites": {
        "spaces": "spaces",
        "groups": "groups",
        "things": "things",
        "indicators": "indicators",
    },
    "spaces": {"children": "spaces", "things": "things"},
    "groups": {"children": "groups"},
}


def _matches(mask, files, path, source):
    if not isinstance(mask, str) or not mask or Path(mask).anchor:
        raise ModelError(path, f"Invalid relative include {mask!r}", source)
    root = files[0].parent
    directory = files[-1].parent
    try:
        # Check the directory before globbing, and each resolved match for symlinks.
        parts = list(Path(mask).parts)
        while parts and parts[0] == "..":
            directory = directory.parent
            parts.pop(0)
        if not directory.is_relative_to(root) or not parts or ".." in parts:
            raise ModelError(path, f"Invalid include path {mask!r}", source)
        matches = sorted(p for p in directory.glob(str(Path(*parts))) if p.is_file())
        if not matches:
            raise ModelError(path, f"No files match {mask!r}", source)
        for item in matches:
            target = item.resolve()
            if not target.is_relative_to(root):
                raise ModelError(
                    path, f"Include escapes configuration root: {item}", source
                )
            if target in files:
                chain = " -> ".join(str(p) for p in (*files, target))
                raise ModelError(path, f"Include cycle: {chain}", source)
            yield target
    except ModelError:
        raise
    except (OSError, ValueError, RuntimeError) as exc:
        raise ModelError(path, f"Invalid include {mask!r}: {exc}", source) from exc


def _collection(owner, key, category, path, includes, files):
    entries = owner.section(key, path)
    where = (*path, key)

    def visit(fragment, stack):
        for name in fragment:
            declaration = fragment.section(name, where)
            if category in BRANCHES:
                _nested(declaration, category, (*where, name), stack)

    visit(entries, files)
    if key not in includes:
        return
    source = includes.sources[key]
    masks = includes[key]
    ref = (*path, "include", key)
    if not files or not isinstance(masks, list):
        raise ModelError(
            ref, "Includes require a file root and a list of paths", source
        )
    if key not in owner:
        owner.put(key, entries, source)
    for mask in masks:
        for file in _matches(mask, files, ref, source):
            fragment = read_file(file, section=category)
            for name, declaration in fragment.items():
                if name in ("schema_version", "include"):
                    raise ModelError(
                        (*where, name),
                        "Expected a keyed fragment",
                        fragment.sources[name],
                    )
                if name in entries:
                    raise ModelError(
                        (*where, name),
                        f"Duplicate ID, first at {entries.sources[name]}",
                        fragment.sources[name],
                    )
                entries.put(name, declaration, fragment.sources[name])
            visit(fragment, (*files, file))


def _nested(data, category, path, files):
    branches = BRANCHES[category]
    if category == "sites":
        branches = {**branches, "schedules": "schedules"}
    includes = data.section("include", path)
    includes.check((*path, "include"), branches)
    for name, child in branches.items():
        _collection(data, name, child, path, includes, files)
    if "include" in data:
        del data["include"]
        del data.sources["include"]


def assemble(data: Declaration, file: Path | None, *, expected_version=None):
    version = data.get("schema_version")
    if (
        type(version) is not int
        or version not in (5, INTERVAL_SCHEMA)
        or (expected_version is not None and expected_version != version)
    ):
        raise ModelError(
            ("schema_version",),
            f"{file or 'Document'} requires integer {expected_version or '5 or 6'}",
            data.sources.get("schema_version"),
        )
    sections = ("profiles", "types", "sites")
    data.check((), ("schema_version", "include", *sections))
    includes = data.section("include", ())
    includes.check(("include",), sections)
    files = (file,) if file else ()
    for key in ("types", "sites"):
        _collection(data, key, key, (), includes, files)
    profiles = data.section("profiles", ())
    masks = includes.section("profiles", ("include",))
    profiles.check(("profiles",), CATEGORIES)
    masks.check(("include", "profiles"), CATEGORIES)
    if "profiles" in includes and "profiles" not in data:
        data.put("profiles", profiles, includes.sources["profiles"])
    for category in CATEGORIES:
        _collection(profiles, category, category, ("profiles",), masks, files)
