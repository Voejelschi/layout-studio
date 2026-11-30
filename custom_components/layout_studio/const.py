"""Konstanten für Layout-Studio."""

DOMAIN = "layout_studio"

# Revisionsnummer – wird auch im Panel angezeigt (mit REV im Frontend gemeinsam hochzählen)
REVISION = 7
VERSION = "0.3.0"

# Studio (nur Admins, in der Seitenleiste)
PANEL_URL_PATH = "layout-studio"
PANEL_TITLE = "Layout-Studio"
PANEL_ICON = "mdi:view-dashboard-edit"
PANEL_ELEMENT = "layout-studio-panel"

# Mess-Seite (alle angemeldeten Benutzer, nicht in der Seitenleiste)
MEASURE_URL_PATH = "layout-studio-messen"
MEASURE_ELEMENT = "layout-studio-measure"

STATIC_URL = "/layout_studio_static"
FRONTEND_FILE = "layout-studio-panel.js"

STORAGE_KEY = "layout_studio"
STORAGE_VERSION = 1
MAX_MEASUREMENTS = 20

DATA_STORE = "store"
DATA_STATIC_REGISTERED = "static_registered"
DATA_WS_REGISTERED = "ws_registered"
