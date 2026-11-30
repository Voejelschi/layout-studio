"""Ablage in .storage/layout_studio – Profile, Messungen, Projekt, veröffentlichte Dashboards."""

from __future__ import annotations

import copy
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import MAX_MEASUREMENTS, STORAGE_KEY, STORAGE_VERSION

DEFAULT_PROFILES: list[dict[str, Any]] = [
    {
        "id": "fire-hd8-hoch",
        "name": "Fire HD 8 hochkant",
        "width": 600,
        "height": 960,
        "builtin": True,
        "measured": False,
    },
    {
        "id": "a22-hoch",
        "name": "Samsung A22 hochkant",
        "width": 360,
        "height": 800,
        "builtin": True,
        "measured": False,
    },
]

DEFAULT_DATA: dict[str, Any] = {
    "profiles": DEFAULT_PROFILES,
    "measurements": [],
    "project": None,  # wird vom Frontend beim ersten Start angelegt
    "published": [],  # url_paths, die das Studio selbst angelegt hat
}


class LayoutStudioStore:
    """Dünne Hülle um den HA-Store."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.data: dict[str, Any] = copy.deepcopy(DEFAULT_DATA)

    async def async_load(self) -> None:
        stored = await self._store.async_load()
        if stored:
            # fehlende Schlüssel aus den Defaults ergänzen (spätere Erweiterungen)
            for key, value in DEFAULT_DATA.items():
                stored.setdefault(key, copy.deepcopy(value))
            self.data = stored

    async def async_save(self) -> None:
        await self._store.async_save(self.data)

    # --- Profile ---

    async def async_save_profile(self, profile: dict[str, Any]) -> None:
        profiles = self.data["profiles"]
        for i, p in enumerate(profiles):
            if p["id"] == profile["id"]:
                profiles[i] = {**p, **profile}
                break
        else:
            profiles.append(profile)
        await self.async_save()

    async def async_delete_profile(self, profile_id: str) -> None:
        self.data["profiles"] = [p for p in self.data["profiles"] if p["id"] != profile_id]
        await self.async_save()

    # --- Messungen ---

    async def async_add_measurement(self, measurement: dict[str, Any]) -> None:
        items = [measurement, *self.data["measurements"]]
        self.data["measurements"] = items[:MAX_MEASUREMENTS]
        await self.async_save()

    async def async_delete_measurement(self, measurement_id: str) -> None:
        self.data["measurements"] = [
            m for m in self.data["measurements"] if m["id"] != measurement_id
        ]
        await self.async_save()

    # --- Projekt & Veröffentlichen ---

    async def async_save_project(self, project: dict[str, Any]) -> None:
        self.data["project"] = project
        await self.async_save()

    async def async_add_published(self, url_path: str) -> None:
        if url_path not in self.data["published"]:
            self.data["published"].append(url_path)
            await self.async_save()
