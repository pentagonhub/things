"""Check a normalized physical capability against one proposed value."""

from ..domain.types import ValueType


def supports(limits, operation, value):
    if operation == "hvac_mode":
        return "modes" not in limits or value in limits["modes"]
    if operation == "target_temperature":
        return limits.get("setpoint", True) and ValueType(
            "number", limits.get("min"), limits.get("max"), limits.get("step")
        ).accepts(value)
    return True
