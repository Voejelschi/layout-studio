"""Layout-Studio – WYSIWYG-Dashboard-Editor als Seitenleisten-Panel."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import (
    DATA_STATIC_REGISTERED,
    PANEL_ELEMENT,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    REVISION,
    STATIC_URL,
    VERSION,
)

FRONTEND_DIR = Path(__file__).parent / "frontend"


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Panel registrieren, sobald die Integration hinzugefügt wurde."""
    # Statischer Pfad darf pro HA-Laufzeit nur einmal registriert werden
    if not hass.data.get(DATA_STATIC_REGISTERED):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), cache_headers=False)]
        )
        hass.data[DATA_STATIC_REGISTERED] = True

    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        # ?v= sorgt dafür, dass der Browser nach Updates die neue Datei lädt
        module_url=f"{STATIC_URL}/layout-studio-panel.js?v={VERSION}-r{REVISION}",
        require_admin=True,
        config={"revision": REVISION, "version": VERSION},
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Panel wieder entfernen."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    return True
