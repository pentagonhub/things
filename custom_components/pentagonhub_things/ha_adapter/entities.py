"""Virtual HA controls display committed choices. Feedback stays independent."""

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.components.climate import ClimateEntity
from homeassistant.components.climate.const import ClimateEntityFeature, HVACMode
from homeassistant.components.light import ColorMode, LightEntity
from homeassistant.components.select import SelectEntity
from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.components.switch import SwitchEntity
from homeassistant.const import UnitOfTemperature
from homeassistant.core import callback
from homeassistant.exceptions import ServiceValidationError, HomeAssistantError
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity

from .. import DOMAIN
from ..formulas import Value


class Publication(Entity):
    _attr_should_poll = False
    _attr_has_entity_name = True

    def __init__(self, controller, control):
        self.controller = controller
        self.session = controller.session
        # The released entry also uses these publications with a V4 session.
        self._intervals = getattr(self.session, "intervals", False)
        self.control = control
        node = self.session.controls.nodes[control.node]
        self._attr_name = control.spec.get("name", control.name)
        device, self._attr_unique_id, suggested_id = controller.identity(control)
        if suggested_id:
            self.entity_id = f"{control.domain}.{suggested_id}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, device)},
            name=node.name or node.id,
            manufacturer="PentagonHub",
            model=node.kind,
        )
        if "device_class" in control.spec:
            self._attr_device_class = control.spec["device_class"]

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        self.session.controls.entities[self.control.pair] = self.entity_id
        self.session.listeners.add(self.refresh)
        self.async_on_remove(self.detach)
        self.controller.directory_changed()

    @callback
    def detach(self):
        self.session.listeners.discard(self.refresh)
        if self.session.controls.entities.get(self.control.pair) == self.entity_id:
            self.session.controls.entities.pop(self.control.pair, None)
        self.controller.directory_changed()

    @callback
    def refresh(self, changes, replace):
        if self.session.closed or not self.hass:
            return
        if (
            replace
            or changes is None
            or not changes.changed.isdisjoint(self.control.fields.values())
        ):
            self.async_write_ha_state()

    @property
    def extra_state_attributes(self):
        if not self._intervals or self.control.domain not in (
            "light",
            "switch",
            "select",
            "climate",
        ):
            return None
        fields = {}
        inputs = self.session.inputs
        controls = self.session.controls
        for name, key in self.control.fields.items():
            if name not in ("is_on", "value", "hvac_mode", "target_temperature"):
                continue
            info = fields[name] = {
                "locked": self.session.readonly
                or key not in controls.model.initial
                or controls.write_restriction(key, inputs) is not None
            }
            if key in inputs.conflicts:
                info["problem"] = "incompatible_limits"
            if key in inputs.schedules:
                summary = inputs.schedules[key]
                info["schedule"] = (
                    {k: v for k, v in summary.items() if k != "active"}
                    if summary["active"]
                    else None
                )
        return {"fields": fields}

    def read(self, name="value"):
        k = self.control.fields.get(name)
        if k and isinstance(v := self.session.state.snapshot[k], Value):
            return v.value
        return None

    def field(self, name="value"):
        return self.session.controls.model.fields[self.control.fields[name]]

    async def write(self, **values):
        context = self._context
        try:
            if context is None:
                raise PermissionError
            result = await self.controller.request(
                context.user_id,
                {
                    "op": "write",
                    "node": self.control.node,
                    "control": self.control.name,
                    "values": values,
                },
                native=True,
            )
        except PermissionError as exc:
            raise ServiceValidationError("Control not authorized") from exc
        except (RuntimeError, OSError) as exc:
            raise HomeAssistantError("Model settings not saved") from exc
        if result["status"] != "accepted":
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key=result["status"],
                translation_placeholders={
                    "accepted": str(result["accepted"]),
                    "rejected": str(result["rejected"]),
                    "mode": str(self.read("hvac_mode")),
                },
            )


class Toggle(Publication):
    @property
    def is_on(self):
        return self.read(self.field_name)

    async def async_turn_on(self, **kwargs):
        await self.write(**{self.field_name: True})

    async def async_turn_off(self, **kwargs):
        await self.write(**{self.field_name: False})


class Light(Toggle, LightEntity):
    field_name = "is_on"
    _attr_supported_color_modes = {ColorMode.ONOFF}
    _attr_color_mode = ColorMode.ONOFF


class Switch(Toggle, SwitchEntity):
    field_name = "value"

    @property
    def extra_state_attributes(self):
        """Publish the model's restriction only. HA state is shared by all readers."""
        if self._intervals:
            return super().extra_state_attributes
        key = self.control.fields[self.field_name]
        controls = self.session.controls
        locked = (
            self.session.readonly
            or key not in controls.model.initial
            or controls.write_restriction(key, self.session.inputs) is not None
        )
        return {"locked": locked}


class Contact(Publication, BinarySensorEntity):
    @property
    def is_on(self):
        return self.read()


class Sensor(Publication, SensorEntity):
    def __init__(self, controller, control):
        super().__init__(controller, control)
        if control.spec.get("device_class") == "enum":
            self._attr_device_class = SensorDeviceClass.ENUM
            self._attr_options = list(self.field().type.options)

    @property
    def native_value(self):
        return self.read()

    @property
    def native_unit_of_measurement(self):
        t = self.field().type
        return t.unit if t else None


class Select(Publication, SelectEntity):
    @property
    def options(self):
        if self._intervals:
            return list(self.session.inputs.types[self.control.fields["value"]].options)
        return list(self.field().type.options)

    @property
    def current_option(self):
        return self.read()

    async def async_select_option(self, option):
        await self.write(value=option)


class Climate(Publication, ClimateEntity):
    _attr_temperature_unit = UnitOfTemperature.CELSIUS
    _attr_translation_key = "climate"
    _enable_turn_on_off_backwards_compatibility = False

    @property
    def supported_features(self):
        if (
            self._intervals
            and self.control.fields.get("target_temperature")
            in self.session.inputs.conflicts
        ):
            return ClimateEntityFeature(0)
        if self.control.fields.get(
            "target_temperature"
        ) in self.session.controls.model.initial and self.session.controls.bounds(
            self.control
        ).get("setpoint", True):
            return ClimateEntityFeature.TARGET_TEMPERATURE
        return ClimateEntityFeature(0)

    @property
    def hvac_modes(self):
        options = (
            self.field("hvac_mode").type.options
            if "hvac_mode" in self.control.fields
            else ("off",)
        )
        allowed = self.session.controls.bounds(self.control).get("modes", options)
        return [HVACMode(m) for m in options if m in allowed]

    @property
    def hvac_mode(self):
        value = self.read("hvac_mode")
        return HVACMode(value) if value else None

    @property
    def current_temperature(self):
        return self.read("current_temperature")

    @property
    def target_temperature(self):
        return self.read("target_temperature")

    def limit(self, key, default, merge):
        if "target_temperature" not in self.control.fields:
            return default
        if self._intervals:
            field = self.control.fields["target_temperature"]
            limits = self.session.controls.common(
                field, self.field("target_temperature").type
            )
            bound = getattr(limits, key, None)
            return bound if bound is not None else default
        own = getattr(self.field("target_temperature").type, key)
        external = self.session.controls.bounds(self.control).get(key)
        values = [v for v in (own, external) if v is not None]
        return merge(values) if values else default

    @property
    def min_temp(self):
        return self.limit("min", 7, max)

    @property
    def max_temp(self):
        return self.limit("max", 35, min)

    @property
    def target_temperature_step(self):
        return self.limit("step", 0.5, max)

    async def async_set_hvac_mode(self, hvac_mode):
        await self.write(hvac_mode=str(hvac_mode))

    async def async_set_temperature(self, **kwargs):
        values = {"target_temperature": kwargs["temperature"]}
        if "hvac_mode" in kwargs:
            values["hvac_mode"] = str(kwargs["hvac_mode"])
        await self.write(**values)


CLASSES = {
    "sensor": Sensor,
    "binary_sensor": Contact,
    "climate": Climate,
    "light": Light,
    "switch": Switch,
    "select": Select,
}


def entities(controller, platform):
    for binding in controller.bindings:
        for control in binding.session.controls.publications.values():
            if control.domain == platform:
                yield CLASSES[platform](binding, control)
