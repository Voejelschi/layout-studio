"""Einrichtung über die HA-Oberfläche (ein Klick, keine Optionen)."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN


class LayoutStudioConfigFlow(ConfigFlow, domain=DOMAIN):
    """Config-Flow für Layout-Studio."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(title="Layout-Studio", data={})
        return self.async_show_form(step_id="user")
