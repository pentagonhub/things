"""Ephemeral review fingerprints. Authorize before comparing a baseline."""

import json
from hashlib import sha256


class StaleReview(ValueError):
    pass


def _ordered(value):
    if isinstance(value, (set, frozenset)):
        return sorted(
            value, key=lambda item: json.dumps(item, sort_keys=True, default=_ordered)
        )
    raise TypeError(f"Unsupported review input: {type(value).__name__}")


def token(*facts):
    return sha256(
        json.dumps(facts, sort_keys=True, allow_nan=False, default=_ordered).encode()
    ).hexdigest()


def verify(submitted, expected):
    if not isinstance(submitted, str) or not submitted:
        raise ValueError("Missing review token")
    if submitted != expected:
        raise StaleReview("Review has changed")
