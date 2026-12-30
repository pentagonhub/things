"""Direct site and category-bound assignments. No persisted inherited permissions."""

from ..domain.contracts import ID
from ..execution.identity import Scope


def valid_access(section, *, intervals=False):
    levels = ("read", "control", "configure") if intervals else ("read", "control")
    if not (
        isinstance(section, dict)
        and section.keys() == {"revision", "users"}
        and type(section["revision"]) is int
        and section["revision"] >= 0
        and isinstance(section["users"], dict)
    ):
        return False
    for user, grant in section["users"].items():
        if not (
            isinstance(user, str)
            and user
            and isinstance(grant, dict)
            and grant.keys() <= {"site", "groups"}
            and grant.get("site", "read") in levels
            and isinstance(grant.get("groups", {}), dict)
        ):
            return False
        for key, assignment in grant.get("groups", {}).items():
            if not (
                isinstance(key, str)
                and ID.fullmatch(key)
                and isinstance(assignment, dict)
                and assignment.keys() == {"kind", "permission"}
                and assignment["kind"] in ("space", "group")
                and assignment["permission"] in levels
            ):
                return False
    return True


def reconcile(users, tree, active_users):
    """Only called on a private candidate, including when a site is absent."""
    for subject, grant in tuple(users.items()):
        if subject not in active_users:
            del users[subject]
            continue
        branches = grant.get("groups", {})
        for name, assignment in tuple(branches.items()):
            node = tree.nodes.get((*tree.root, name))
            if node is None or node.kind != assignment["kind"]:
                del branches[name]
        if not branches:
            grant.pop("groups", None)
        if not grant:
            del users[subject]


def assign(users, tree, subject, target, permission):
    if (
        not isinstance(subject, str)
        or not subject
        or permission not in (None, "read", "control", "configure")
    ):
        raise ValueError("Invalid grant")
    entry = users.setdefault(subject, {})
    if target == tree.root:
        if permission is None:
            entry.pop("site", None)
        else:
            entry["site"] = permission
    else:
        if target not in tree.branches:
            raise ValueError("Expected a space or semantic group in this site")
        groups = entry.setdefault("groups", {})
        if permission is None:
            groups.pop(target[1], None)
            if not groups:
                del entry["groups"]
        else:
            groups[target[1]] = {
                "kind": tree.nodes[target].kind,
                "permission": permission,
            }
    if not entry:
        users.pop(subject, None)


def descendants(tree, root):
    result = set()
    queue = [root]
    while queue:
        key = queue.pop()
        if key not in result:
            result.add(key)
            queue.extend(tree.children[key])
    return result


def sources(tree, grant):
    """Keep the direct assignment keys separate from their effective reach."""
    result = {}
    origins = [
        ((*tree.root, name), entry["permission"])
        for name, entry in grant.get("groups", {}).items()
    ]
    if "site" in grant:
        origins.append((tree.root, grant["site"]))
    for branch, permission in origins:
        for node in descendants(tree, branch):
            row = result.setdefault(node, {"read": [], "control": []})
            row["read"].append(branch)
            if permission in ("control", "configure"):
                row["control"].append(branch)
            if permission == "configure":
                row.setdefault("configure", []).append(branch)
    return result


def resolve(tree, users, principal):
    if principal.admin or principal.system:
        nodes = frozenset(tree.nodes)
        return Scope(nodes, nodes, nodes, nodes)
    permissions = sources(tree, users.get(principal.user_id, {}))
    visible = set(permissions)
    for key in reversed(tree.order):
        if key in visible:
            visible.update(tree.parents[key])
    return Scope(
        frozenset(permissions),
        frozenset(k for k, v in permissions.items() if v["control"]),
        frozenset(visible),
        frozenset(k for k, v in permissions.items() if v.get("configure")),
    )
