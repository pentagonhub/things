"""Staged HA entry for the site schema. Operator cutover is a separate step."""

from pathlib import Path

from homeassistant.exceptions import ConfigEntryError
from homeassistant.helpers import issue_registry as ir

from .. import DOMAIN
from .controller import Controller
from .storage import lifecycle, load, storage

OPERATOR_BUNDLE = "pentagonhub-things.js"


async def async_setup(hass, config):
    from .ws import register

    register(hass)
    if (server := getattr(hass, "http", None)) is not None:
        from homeassistant.components.http import StaticPathConfig

        bundle = Path(__file__).parents[1] / "frontend" / OPERATOR_BUNDLE
        if await hass.async_add_executor_job(bundle.is_file):
            await server.async_register_static_paths(
                [StaticPathConfig(f"/{DOMAIN}/{OPERATOR_BUNDLE}", str(bundle), False)]
            )
    return True


async def async_setup_entry(hass, entry):
    async with lifecycle(hass):
        if entry.unique_id != "sites" or any(
            item.entry_id != entry.entry_id
            for item in hass.config_entries.async_entries(DOMAIN)
        ):
            raise ConfigEntryError("Expected one site installation")
        ctrl = Controller(hass, entry)
        entry.runtime_data = ctrl
        try:
            await ctrl.install(await load(hass, entry.data["path"]))
        except BaseException as exc:
            await ctrl.close()
            if ctrl.platforms:
                await hass.config_entries.async_unload_platforms(entry, ctrl.platforms)
            if isinstance(exc, (ValueError, RuntimeError, OSError)):
                raise ConfigEntryError(str(exc)) from exc
            raise
    return True


async def async_unload_entry(hass, entry):
    async with lifecycle(hass):
        ctrl = entry.runtime_data
        if ctrl.platforms and not await hass.config_entries.async_unload_platforms(
            entry, ctrl.platforms
        ):
            return False
        await ctrl.close()
    return True


async def async_remove_entry(hass, entry):
    async with lifecycle(hass):
        if entry.unique_id == "sites":
            await storage(hass).remove()
            ir.async_delete_issue(hass, DOMAIN, "sites")
