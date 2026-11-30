# Layout-Studio

WYSIWYG-Dashboard-Editor als eigener Menüpunkt in der Home-Assistant-Seitenleiste.
Display-Profil wählen, echte Karten live platzieren, Ergebnis ist ein normales layout-card-Dashboard.

> **Status: Rev. 1 – Spike (E0).** Noch kein Editor, sondern eine Testseite, die prüft, ob die Technik trägt.

## Installation (HACS)

1. HACS → ⋮ → **Benutzerdefinierte Repositories** → `https://github.com/Voejelschi/layout-studio`, Typ **Integration**
2. „Layout-Studio“ in HACS installieren → Home Assistant **neu starten**
3. Einstellungen → Geräte & Dienste → **Integration hinzufügen** → „Layout-Studio“
4. In der Seitenleiste erscheint **Layout-Studio** (nur für Admins)

## Voraussetzungen

Für die Tests im Spike: layout-card, card-mod, mushroom, bubble-card, button-card, kiosk-mode (alle per HACS).

## Was der Spike prüft

| Test | Frage |
|---|---|
| Messen | Wie groß ist das Zielgerät wirklich (CSS-Pixel)? |
| Test 1 | Rendern fremde Custom Cards im Panel? Wirkt card-mod? Fängt das Bearbeiten-Overlay Klicks ab? |
| Test 2 | Lässt sich ein verstecktes Dashboard per WebSocket anlegen und beschreiben? |
| Test 3 | Skaliert die Vorschau korrekt (transform vs. iframe in Gerätegröße)? Blendet Kiosk Mode nur das Ziel-Dashboard aus, nicht das Studio? |

Der Spike legt das versteckte Dashboard `layout-studio-draft` an. Löschen kannst du es unter Einstellungen → Dashboards.
