"""Expose binary_sensor publications for this config entry."""

from .ha_adapter.entities import entities


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(list(entities(entry.runtime_data, "binary_sensor")))
