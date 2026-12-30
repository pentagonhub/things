"""One installation document. Site writers can replace only their own record."""

from __future__ import annotations

import asyncio
from copy import deepcopy
from dataclasses import dataclass

from ..domain.contracts import ID
from ..execution.persistence import (
    ModelStorage,
    Unverified,
    confirm,
    identical,
    revise,
    valid_settings,
)
from .access import valid_access
from . import preferences


def validate(document):
    if not (
        isinstance(document, dict)
        and document.keys() == {"version", "sites"}
        and type(document["version"]) is int
        and document["version"] in (1, 2)
        and isinstance(document["sites"], dict)
    ):
        raise Unverified("Invalid installation document")
    intervals = document["version"] == 2
    check = preferences.valid if intervals else valid_settings
    for name, record in document["sites"].items():
        if not (
            isinstance(name, str)
            and ID.fullmatch(name)
            and isinstance(record, dict)
            and record.keys() == {"settings", "access"}
            and check(record["settings"])
            and valid_access(record["access"], intervals=intervals)
        ):
            raise Unverified(f"Invalid stored data for {name}")


class Writer:
    """Own the last confirmed document. Never mutate a committed record in place."""

    def __init__(self, storage: ModelStorage, suspend):
        self.storage = storage
        self.lock = asyncio.Lock()
        self.document = None
        self.verified = True
        self.suspend = suspend

    async def load(self, *, create):
        async with self.lock:
            if self.document is None:
                try:
                    document = await self.storage.load()
                except (OSError, ValueError) as exc:
                    raise Unverified("Cannot read installation document") from exc
                if document is not None:
                    validate(document)
                    self.document = document
            if create and self.document is not None:
                raise FileExistsError("Existing settings require explicit recovery")
            if not create and self.document is None:
                raise Unverified("Missing installation document")
            return self.document

    async def replace(self, document):
        """Caller holds lock through the in-memory commit."""
        if not self.verified:
            raise Unverified("Storage requires recovery")
        validate(document)
        try:
            await confirm(self.storage, self.document, document)
        except Unverified:
            self.verified = False
            self.suspend()
            raise
        self.document = document

    async def clear_unused(self, site):
        async with self.lock:
            sites = self.document["sites"].copy()
            del sites[site]
            await self.replace({**self.document, "sites": sites})


@dataclass(frozen=True, slots=True)
class SiteWriter:
    owner: Writer
    site: str

    async def save(self, previous, candidate):
        if identical(previous, candidate):
            return previous
        async with self.owner.lock:
            sites = self.owner.document["sites"].copy()
            if sites.get(self.site) is not previous:
                raise RuntimeError("Retired site record")
            sites[self.site] = revise(previous, candidate)
            await self.owner.replace({**self.owner.document, "sites": sites})
            return candidate


def without_grants(record):
    if not record["access"]["users"]:
        return record
    candidate = deepcopy(record)
    candidate["access"]["users"].clear()
    return revise(record, candidate)
