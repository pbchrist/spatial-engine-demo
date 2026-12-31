from __future__ import annotations

import json
import time
from dataclasses import asdict, dataclass, field
from pathlib import Path
from threading import RLock
from typing import Any


@dataclass
class WorldState:
    revision: int = 0
    started_at: float = field(default_factory=time.time)
    last_event_at: float = 0.0
    visitors_seen: int = 0
    active_visitors: int = 0
    energy: float = 0.0
    mood: str = "dormant"
    memory: list[dict[str, Any]] = field(default_factory=list)


class World:
    def __init__(self, state_path: Path, max_memory: int = 200):
        self.state_path = state_path
        self.max_memory = max_memory
        self.lock = RLock()
        self.state = self._load()

    def _load(self) -> WorldState:
        if self.state_path.exists():
            return WorldState(**json.loads(self.state_path.read_text()))
        return WorldState()
    def snapshot(self) -> dict[str, Any]:
        with self.lock:
            return asdict(self.state)

    def apply(self, event_type: str, payload: dict[str, Any]) -> dict[str, Any]:
        now = time.time()
        with self.lock:
            s = self.state
            s.revision += 1
            s.last_event_at = now

            if event_type == "presence":
                count = max(0, int(payload.get("count", 0)))
                if count > s.active_visitors:
                    s.visitors_seen += count - s.active_visitors
                s.active_visitors = count
                s.energy = min(1.0, 0.15 + count * 0.2) if count else max(0.0, s.energy - 0.1)
            elif event_type == "motion":
                motion = max(0.0, min(1.0, float(payload.get("level", 0.0))))
                s.energy = max(s.energy * 0.75, motion)
            elif event_type == "reset":
                self.state = WorldState()
                s = self.state

            s.mood = self._derive_mood(s)
            s.memory.append({"t": now, "type": event_type, "payload": payload})
            s.memory = s.memory[-self.max_memory:]
            self._save()
            return asdict(s)

    @staticmethod
    def _derive_mood(s: WorldState) -> str:
        if s.active_visitors == 0 and s.energy < 0.2:
            return "dormant"
        if s.energy > 0.75:
            return "volatile"
        if s.active_visitors > 1:
            return "social"
        return "aware"

    def _save(self) -> None:
        self.state_path.parent.mkdir(parents=True, exist_ok=True)
        tmp = self.state_path.with_suffix(".tmp")
        tmp.write_text(json.dumps(asdict(self.state), indent=2))
        tmp.replace(self.state_path)
