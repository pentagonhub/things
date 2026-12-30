"""Disk boundary shared by setup, reconfiguration and permanent removal."""

import asyncio
from hashlib import sha256
from pathlib import Path

from .. import DOMAIN
from ..application import JsonStorage
from ..compiler import compile_models
from ..config import load_definitions


def storage(hass):
    return JsonStorage(hass.config.path(".storage", f"{DOMAIN}.sites.v5.json"))


def lifecycle(hass):
    return hass.data.setdefault(f"{DOMAIN}.lifecycle", asyncio.Lock())


async def fingerprint(hass):
    path = storage(hass).path

    def read():
        try:
            return sha256(path.read_bytes()).digest()
        except FileNotFoundError:
            return None

    return await hass.async_add_executor_job(read)


async def load(hass, path):
    def read():
        root = Path(hass.config.config_dir).resolve()
        candidate = (root / path).resolve()
        if Path(path).anchor or not candidate.is_relative_to(root):
            raise ValueError("Expected a path in the HA configuration directory")
        return compile_models(load_definitions(candidate))

    return await hass.async_add_executor_job(read)
