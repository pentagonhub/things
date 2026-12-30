"""Stable HA identities. The registry owns the actual public entity ID."""

from homeassistant.core import callback
from homeassistant.helpers import device_registry as dr, entity_registry as er

from .. import DOMAIN


def device_key(node):
    return f"site:{node[0]}" + (f":node:{node[1]}" if len(node) == 2 else "")


def identity(control):
    device = device_key(control.node)
    suffix = (
        ""
        if len(control.node) == 2 and control.name == control.domain
        else "_" + control.name
    )
    return (
        device,
        f"{device}:control:{control.name}",
        "ph_" + "_".join(control.node) + suffix,
    )


class Binding:
    """One site as seen by the shared HA publication classes."""

    identity = staticmethod(identity)

    def __init__(self, owner, session):
        self.owner = owner
        self.session = session

    async def request(self, user_id, data, *, native):
        return await self.owner.request(self.session, user_id, data, native=native)

    @callback
    def directory_changed(self):
        # Initial platform setup publishes once, after all bindings exist.
        if self.owner.ready and not self.session.closed:
            self.session.publish(replace=True)


@callback
def reconcile(hass, entry, bindings):
    """Remove obsolete publications only after a successful configuration commit."""
    devices = dr.async_get(hass)
    entities = er.async_get(hass)
    desired = set()
    retained = set()
    for binding in bindings:
        session = binding.session
        for key, node in session.model.hierarchy.nodes.items():
            device = devices.async_get_or_create(
                config_entry_id=entry.entry_id,
                identifiers={(DOMAIN, device_key(key))},
                name=node.name or node.id,
                manufacturer="PentagonHub",
                model=node.kind,
            )
            retained.add(device.id)
        for control in session.controls.publications.values():
            desired.add((control.domain, identity(control)[1]))
    for entity in er.async_entries_for_config_entry(entities, entry.entry_id):
        if (
            entity.platform == DOMAIN
            and (entity.domain, entity.unique_id) not in desired
        ):
            entities.async_remove(entity.entity_id)
    for device in dr.async_entries_for_config_entry(devices, entry.entry_id):
        if device.id not in retained:
            devices.async_update_device(
                device.id, remove_config_entry_id=entry.entry_id
            )
