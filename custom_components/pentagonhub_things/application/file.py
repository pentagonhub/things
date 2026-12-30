"""Optional standalone atomic JSON adapter. No I/O runs on the event loop."""

import asyncio
import json
import os
from pathlib import Path
from tempfile import NamedTemporaryFile

from ..execution.persistence import Save


def _unique(pairs):
    result = dict(pairs)
    if len(result) != len(pairs):
        raise ValueError("Duplicate JSON key")
    return result


def _reject_constant(value):
    raise ValueError(f"Invalid JSON number {value}")


class JsonStorage:
    def __init__(self, path):
        self.path = Path(path)

    def _load(self):
        try:
            data = self.path.read_text(encoding="utf8")
        except FileNotFoundError:
            return None
        doc = json.loads(
            data, object_pairs_hook=_unique, parse_constant=_reject_constant
        )
        if not isinstance(doc, dict):
            raise ValueError("Expected a JSON document")
        return doc

    async def load(self):
        return await asyncio.to_thread(self._load)

    def _save(self, document):
        temp = None
        try:
            with NamedTemporaryFile(
                dir=self.path.parent, mode="w", encoding="utf8", delete=False
            ) as file:
                temp = Path(file.name)
                json.dump(document, file, ensure_ascii=False, allow_nan=False)
                file.flush()
                os.fsync(file.fileno())
            os.replace(temp, self.path)
            temp = None
        except (OSError, TypeError, ValueError):
            return Save.FAILED
        finally:
            if temp is not None:
                temp.unlink(missing_ok=True)
        if os.name == "posix":
            try:
                directory = os.open(self.path.parent, os.O_RDONLY)
                try:
                    os.fsync(directory)
                finally:
                    os.close(directory)
            except OSError:
                return Save.UNCERTAIN
        return Save.SAVED

    async def save(self, document):
        return await asyncio.to_thread(self._save, document)

    async def remove(self):
        await asyncio.to_thread(self.path.unlink, missing_ok=True)
