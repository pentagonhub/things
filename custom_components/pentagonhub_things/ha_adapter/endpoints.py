"""HA endpoint translation shared by native entity and site adapters."""

from contextvars import ContextVar
from homeassistant.components.climate import ClimateEntityFeature
from homeassistant.core import Context
from homeassistant.util import dt as dt_util

from ..domain.types import number

_ORIGIN = ContextVar("things_origin", default=None)


def numeric(value):
    try:
        return float(value) if type(value) in (str, int, float) else None
    except ValueError:
        return None


def climate_limits(attrs, entry, fahrenheit):
    """Prefer each live attribute, then its registry counterpart, then YAML."""
    registered = (entry.capabilities or {}) if entry else {}
    limits = {}
    for name, attr in (
        ("min", "min_temp"),
        ("max", "max_temp"),
        ("step", "target_temp_step"),
    ):
        for source in (attrs, registered):
            value = source.get(attr)
            if number(value) and (name != "step" or value > 0):
                if fahrenheit:
                    value = round((value - (0 if name == "step" else 32)) * 5 / 9, 4)
                limits[name] = value
                break
    for source in (attrs, registered):
        modes = source.get("hvac_modes")
        if isinstance(modes, (list, tuple)) and all(isinstance(m, str) for m in modes):
            limits["modes"] = tuple(modes)
            break
    features = attrs.get("supported_features")
    if features is None and entry:
        features = entry.supported_features
    if isinstance(features, int):
        limits["setpoint"] = bool(features & ClimateEntityFeature.TARGET_TEMPERATURE)
    return limits


def readings(state, max_age, fahrenheit):
    ok = bool(state and state.state not in ("unavailable", "unknown"))
    if ok and max_age:
        ok = (dt_util.utcnow() - state.last_reported).total_seconds() <= max_age
    attrs = state.attributes if ok else {}
    raw = state.state if ok else None
    fields = {
        "available": ok,
        "hvac_mode": raw,
        "value": numeric(raw),
        "is_on": raw == "on" if raw in ("on", "off") else None,
        "current_temperature": attrs.get("current_temperature"),
        "hvac_action": attrs.get("hvac_action"),
        "target_temperature": attrs.get("temperature"),
    }
    if attrs.get("unit_of_measurement") == "°F" and fields["value"] is not None:
        fields["value"] = round((fields["value"] - 32) * 5 / 9, 4)
    if fahrenheit:
        for k in ("current_temperature", "target_temperature"):
            value = numeric(fields[k])
            fields[k] = round((value - 32) * 5 / 9, 4) if value is not None else None
    return fields, attrs


class ServicePort:
    async def send(self, cmd, correlation):
        entity, op = cmd.address
        domain = entity.split(".")[0]
        value = cmd.target.value
        data = {"entity_id": entity}
        if op == "is_on":
            action = "turn_on" if value else "turn_off"
        elif op == "hvac_mode":
            action = "set_hvac_mode"
            data["hvac_mode"] = value
        elif op == "target_temperature":
            action = "set_temperature"
            data["temperature"] = (
                value * 1.8 + 32
                if self.hass.config.units.temperature_unit == "°F"
                else value
            )
        else:
            raise ValueError("Unsupported operation")
        await self.hass.services.async_call(
            domain,
            action,
            data,
            blocking=True,
            context=Context(id=correlation, user_id=_ORIGIN.get()),
        )
