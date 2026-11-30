"""Layout-Studio – WYSIWYG-Dashboard-Editor als Seitenleisten-Panel."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from . import websocket
from .const import (
    DATA_STATIC_REGISTERED,
    DATA_STORE,
    DATA_WS_REGISTERED,
    DOMAIN,
    FRONTEND_FILE,
    MEASURE_ELEMENT,
    MEASURE_URL_PATH,
    PANEL_ELEMENT,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    REVISION,
    STATIC_URL,
    VERSION,
)
from .store import LayoutStudioStore

FRONTEND_DIR = Path(__file__).parent / "frontend"


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Store laden, WebSocket-Befehle und Panels registrieren."""
    data = hass.data.setdefault(DOMAIN, {})

    if DATA_STORE not in data:
        store = LayoutStudioStore(hass)
        await store.async_load()
        data[DATA_STORE] = store

    # WebSocket-Befehle und statischer Pfad lassen sich nicht abmelden → nur einmal pro Laufzeit
    if not data.get(DATA_WS_REGISTERED):
        websocket.async_register(hass)
        data[DATA_WS_REGISTERED] = True

    if not data.get(DATA_STATIC_REGISTERED):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), cache_headers=False)]
        )
        data[DATA_STATIC_REGISTERED] = True

    # ?v= sorgt dafür, dass der Browser nach Updates die neue Datei lädt
    module_url = f"{STATIC_URL}/{FRONTEND_FILE}?v={VERSION}-r{REVISION}"
    panel_config = {"revision": REVISION, "version": VERSION}

    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=module_url,
        require_admin=True,
        config=panel_config,
    )
    # Mess-Seite: für alle Benutzer, ohne Eintrag in der Seitenleiste
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=MEASURE_URL_PATH,
        webcomponent_name=MEASURE_ELEMENT,
        module_url=module_url,
        require_admin=False,
        config=panel_config,
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Panels wieder entfernen (Store und WebSocket-Befehle bleiben bis zum Neustart)."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    frontend.async_remove_panel(hass, MEASURE_URL_PATH)
    return True
