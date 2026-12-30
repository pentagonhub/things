"""HA-independent identity and effective node scope."""

from dataclasses import dataclass
from ..domain.contracts import NodeId


@dataclass(frozen=True, slots=True)
class Principal:
    user_id: str | None
    admin: bool = False
    system: bool = False
    readable: frozenset[str] = frozenset()
    writable: frozenset[str] = frozenset()

    def __post_init__(self):
        if (
            self.system
            and (self.user_id or self.admin)
            or not self.system
            and not self.user_id
        ):
            raise PermissionError("No authenticated caller")
        for name in ("readable", "writable"):
            object.__setattr__(self, name, frozenset(getattr(self, name)))

    def permits(self, entity, *, write=False):
        return (
            self.admin
            or self.system
            or entity in (self.writable if write else self.readable)
        )


@dataclass(frozen=True, slots=True)
class Scope:
    read: frozenset[NodeId]
    control: frozenset[NodeId]
    visible: frozenset[NodeId]
    configure: frozenset[NodeId] = frozenset()
