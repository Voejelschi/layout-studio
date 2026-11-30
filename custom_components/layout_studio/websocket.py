"""Eigene WebSocket-Befehle. Alles nur für Admins – außer Messwerte abliefern."""

from __future__ import annotations

import uuid
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from .const import DATA_STORE, DOMAIN
from .store import LayoutStudioStore


def _store(hass: HomeAssistant) -> LayoutStudioStore:
    return hass.data[DOMAIN][DATA_STORE]


@callback
def async_register(hass: HomeAssistant) -> None:
    for handler in (
        ws_get_data,
        ws_save_profile,
        ws_delete_profile,
        ws_submit_measurement,
        ws_delete_measurement,
        ws_save_project,
        ws_add_published,
    ):
        websocket_api.async_register_command(hass, handler)


@websocket_api.websocket_command({vol.Required("type"): "layout_studio/data"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_get_data(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], _store(hass).data)


PROFILE_SCHEMA = vol.Schema(
    {
        vol.Required("id"): vol.All(str, vol.Length(min=1, max=64)),
        vol.Required("name"): vol.All(str, vol.Length(min=1, max=80)),
        vol.Required("width"): vol.All(int, vol.Range(min=200, max=4000)),
        vol.Required("height"): vol.All(int, vol.Range(min=200, max=4000)),
        vol.Optional("builtin", default=False): bool,
        vol.Optional("measured", default=False): bool,
        vol.Optional("dpr"): vol.Coerce(float),
    }
)


@websocket_api.websocket_command(
    {vol.Required("type"): "layout_studio/profile/save", vol.Required("profile"): PROFILE_SCHEMA}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_profile(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    await _store(hass).async_save_profile(msg["profile"])
    connection.send_result(msg["id"], _store(hass).data["profiles"])


@websocket_api.websocket_command(
    {vol.Required("type"): "layout_studio/profile/delete", vol.Required("profile_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete_profile(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    await _store(hass).async_delete_profile(msg["profile_id"])
    connection.send_result(msg["id"], _store(hass).data["profiles"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "layout_studio/measurement/submit",
        vol.Required("label"): vol.All(str, vol.Length(min=1, max=80)),
        vol.Required("width"): vol.All(int, vol.Range(min=100, max=8000)),
        vol.Required("height"): vol.All(int, vol.Range(min=100, max=8000)),
        vol.Required("dpr"): vol.All(vol.Coerce(float), vol.Range(min=0.5, max=8)),
        vol.Required("screen_width"): vol.All(int, vol.Range(min=0, max=16000)),
        vol.Required("screen_height"): vol.All(int, vol.Range(min=0, max=16000)),
        vol.Required("orientation"): vol.In(["hoch", "quer"]),
    }
)
@websocket_api.async_response
async def ws_submit_measurement(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    """Darf jeder angemeldete Benutzer – speichert nur Zahlen."""
    user = connection.user
    measurement = {
        "id": uuid.uuid4().hex[:12],
        "label": msg["label"],
        "width": msg["width"],
        "height": msg["height"],
        "dpr": msg["dpr"],
        "screen_width": msg["screen_width"],
        "screen_height": msg["screen_height"],
        "orientation": msg["orientation"],
        "user": user.name if user else None,
        "time": dt_util.utcnow().isoformat(),
    }
    await _store(hass).async_add_measurement(measurement)
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command(
    {vol.Required("type"): "layout_studio/measurement/delete", vol.Required("measurement_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete_measurement(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    await _store(hass).async_delete_measurement(msg["measurement_id"])
    connection.send_result(msg["id"], _store(hass).data["measurements"])


@websocket_api.websocket_command(
    {vol.Required("type"): "layout_studio/project/save", vol.Required("project"): dict}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_project(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    await _store(hass).async_save_project(msg["project"])
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command(
    {vol.Required("type"): "layout_studio/published/add", vol.Required("url_path"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_add_published(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    await _store(hass).async_add_published(msg["url_path"])
    connection.send_result(msg["id"], _store(hass).data["published"])
