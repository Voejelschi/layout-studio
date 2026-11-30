# Layout-Studio – Projektkontext
Stand: 30.11.2026 · Projektphase: E1b in Arbeit (Rev. 7)

## 1. Worum geht's
Ein WYSIWYG-Dashboard-Editor als **eigener Menüpunkt in der Home-Assistant-Seitenleiste** (Custom Panel), ausgeliefert als **eigene HACS-Integration**.
Vision: Dashboards für echte Geräte direkt in HA visuell bauen und testen, ohne YAML anzufassen. Das Ergebnis ist sauberer layout-card-Code, der auch ohne das Studio läuft (kein Lock-in).

Entstanden aus einem früheren Test-Planer (Artifact, Drag-&-Drop-Raster 12×6, Export als layout-card-YAML/JSON):
https://claude.ai/artifact/WPj7X5nnAtrFLTzhN4CFsb

Projekt-Whiteboard (Etappen, DoD, Risiken, Ideen-Parkplatz):
https://claude.ai/artifact/Jf98repog3Mm9ss7XApa9k

## 2. Über mich (Alex)
- Triebfahrzeugführer, unregelmäßiger Schichtdienst → Arbeit in Sessions an Freischichten
- Früher IT-Teamlead im Rechenzentrum, technisch fit; Home Assistant ist meine eigene Bastelei
- Sprache: Deutsch, lockerer, direkter Ton

## 3. Arbeitsweise mit Claude
- Claude schreibt den Code, Alex testet und gibt Feedback
- Erst kurz abstimmen, dann umsetzen. Fragen **einzeln nacheinander** stellen, nicht gebündelt
- Eigene Ideen und Verbesserungsvorschläge ausdrücklich erwünscht
- Technische Optionen: Claude entscheidet selbst und wählt immer die robusteste, fehlerärmste Variante (kurz begründen statt fragen). Gefragt wird nur bei Produkt-/UX-Entscheidungen und Dingen, die nur Alex weiß
- Technik: Code + kurze Erklärung, was er macht
- Jeder Code-Stand bekommt eine **Revisionsnummer** (im Code + Changelog)
- Lösungen gründlich durchdenken und gegen meine installierten HACS-Karten/Integrationen prüfen, ob es dort etwas Besseres gibt
- Fertiger Code → ins GitHub-Repo pushen + Notion-Doku aktualisieren, ohne jedes Mal zu fragen; Zwischenschnipsel nicht committen

**Takt & Ad-hoc-Regel**
- 1 Session = 1 klares Ziel; immer nur 1 Baustelle offen
- Pro Revision: Commit, 3-Zeilen-Changelog, max. 5 Testpunkte für Alex
- Feedback als Bug / Wunsch / Idee – Bugs zuerst
- Ad-hoc: Klein (< 1 Session, kein neues Risiko) → sofort rein. Größer → Ideen-Parkplatz, Entscheid im Etappen-Review (15 min). 20–30 % Puffer pro Etappe
- Session-Ende: „Stand + nächster Schritt“ in Notion notieren
- Pro Etappe ein HACS-Release (Git-Tag); Rollback über HACS-Version

## 4. Repo & Ablage
- Code: https://github.com/Voejelschi/layout-studio (öffentlich, für HACS). Stand: Rev. 4 = Release v0.2.0-rev4 (E1a abgeschlossen)
- Releases entstehen automatisch: `.github/workflows/release.yml` legt bei jeder Änderung an `const.py` ein Release `v<VERSION>-rev<REVISION>` an (HACS-Marktplatz lädt ohne Releases nicht – 404 auf refs/heads/<sha>.zip). Claude darf selbst keine Tags/Releases anlegen → REVISION/VERSION hochzählen und pushen genügt. Vor dem Push `git pull --ff-only`, Alex/andere Sessions committen auch
- Bestehendes Repo für Dashboards/Config: Voejelschi/homeassistant
- Doku: Notion-Hub „Home Assistant“

## 5. Etappen
| Etappe | Inhalt | Abnahme |
|---|---|---|
| **E0 Spike** | Machbarkeit (Wegwerf-Code ok): fremde Custom Cards im Panel rendern, Skalierung (scale vs. iframe), Schreiben per Lovelace-WebSocket auf verstecktes Dashboard, Kiosk-Mode-Test | 3 Fremd-Karten korrekt, Speichern klappt, Kiosk blendet Studio nicht aus |
| **E1a Gerüst** | Panel, Display-Profile, Mess-Knopf (echte CSS-Pixel vom Gerät), Entwurf/Veröffentlichen eines statischen Rasters | Messwert vom Fire = Profil, veröffentlichtes Dashboard läuft |
| **E1b Editor** | Drag & Drop mit Live-Karten, Raster-Snap, iframe-Vorschau in Gerätegröße, Bearbeiten-/Bedienen-Modus | Tablet-Seite in < 30 min gebaut, Vorschau = Gerät |
| **E2 Bestand** | Import bestehender Dashboards, Snapshots/Versionen, Rückgängig, Ebenen inkl. Bubble-Pop-ups | Round-Trip ohne Verlust, MVP-DoD erfüllt |
| **E3a Stil** | CSS-Baukasten: Ebenen Theme → Rolle → Karte → Zustand, Effekt-Katalog (= CSS-Guideline) | Glas-Theme komplett per Baukasten |
| **E3b Feinschliff** | Performance- & Kontrast-Ampel, Fake-Glas fürs Fire, Kiosk-Reiter mit Schaltern + Anleitung | Flüssig auf dem Fire, Kontrast überall grün |
| **E4 Kür** | KI-Freitext → CSS (HA ai_task), Vorlagen-Galerie, Mehrgeräte-Varianten | je Feature |

**MVP = E0–E2.** Definition of Done:
- Fire-Tablet-Dashboard komplett im Studio nachgebaut, veröffentlicht, 7 Tage stabil
- Import → bearbeiten → speichern → erneut importieren ohne Verlust
- Rückgängig + Snapshot-Wiederherstellung funktionieren
- Installation per HACS-Release, kurze Doku in Notion
- Output läuft auch ohne Studio

## 6. Architektur (Empfehlung)
- **Python-Integration bewusst dünn:** registriert das Panel (panel_custom), eigene WebSocket-Befehle für Store (`.storage/layout_studio`), Versionen, Lint; später AI-Task-Aufruf
- **Panel = Lit-Element mit zwei Ebenen:** oben schneller Canvas (Raster, Drag & Drop, Platzhalter), dazu echte iframe-Vorschau eines versteckten Entwurfs-Dashboards (`layout-studio-draft`) in exakter CSS-Pixelgröße
- **Eigenes JSON-Modell als Wahrheitsquelle** (Zellen, Ebenen, Effekt-IDs) → Serializer erzeugt grid-layout + card-mod; Parser liest so viel wie möglich zurück. Nicht direkt YAML editieren
- Karten im Editor über `loadCardHelpers().createCardElement`, `hass` zentral durchreichen; Drag-Overlay über der Karte, Pointer-Events der Karte im Bearbeiten-Modus aus
- Speichern über `lovelace/config/save` (mit `url_path`), neue Dashboards über `lovelace/dashboards/create`; HACS-Ressourcen prüfen über `lovelace/resources`
- Unbekannte/nicht renderbare Karten → bearbeitbarer YAML-Platzhalter statt Absturz
- Kiosk-Config nur ins Ziel-Dashboard schreiben, nie ins Studio

## 7. CSS-Baukasten (Konzept für E3)
- Ebenen: globales Theme → Rolle (Raumkarte, Chip, Kopfzeile, Status-Kachel) → Karte (nur Abweichungen) → Zustand (Bedingung → Effekt)
- Kategorien: Fläche, Kante, Tiefe, Typo, Icon, Motion, Zustand
- Tokens als CSS-Variablen (`--ls-glass-blur`, `--ls-radius-m`, `--ls-accent` …), Stufen statt freier Werte (Rundung S/M/L, Blur 0/8/16), Profi-Schalter für Freiwerte
- Jeder Effekt: Vorschau, Regler, Performance-Ampel, Kontrast-Ampel → Katalog = Guideline
- Presets, „Stil übernehmen“, Pipette, Linter („3 Karten weichen vom Theme ab“)
- Effekt-Ideen: Glanzkante, Icon-Bubble, Füllstand-Hintergrund, Grain, Shimmer bei unavailable, Entsättigen wenn aus, Akzentstreifen, Atmen bei laufenden Geräten, Badge-Pop, rotierendes Lüfter-Icon, Temperatur-Farbskala, Inner-Shadow, Fokus-Karte, Nachtmodus-Dimmer, Zähler-Tick
- Regeln: nur `transform`/`opacity` animieren; jeder Motion-Effekt hat statische Alternative (prefers-reduced-motion + globaler Schalter); Fake-Glas ohne Blur fürs Fire; Mindest-Deckkraft/Kontrast WCAG 4.5:1; pro Kartentyp getestete card-mod-Selektoren; bei mushroom/button-card lieber deren native Style-Optionen nutzen

## 8. UX-Leitlinien
- Aufbau wie Figma: links Ebenen + Entitäten-Bibliothek (Suche, Filter Raum/Domain), Mitte Canvas mit Profil-Umschalter, rechts Inspector (Layout / Karte / Stil / Code); Kiosk als eigener Reiter oben
- Entwurf vs. Veröffentlicht – Wandtablet nie mitten im Bearbeiten kaputt machen
- Raster sichtbar machen (layout-card = CSS-Grid, keine freie Pixel-Positionierung suggerieren)
- Hand-Code im YAML erkennen und schützen („unverwaltet“), nie überschreiben
- Code-Ansicht synchron (mind. lesend)

## 9. Risiko-Register
| Risiko | Gegenmaßnahme | Prüfen |
|---|---|---|
| Fremd-Karten rendern nicht | Card-Helper + Platzhalter | E0 |
| Skalierung / Media-Queries | iframe in echter Gerätegröße | E0 / E1b |
| Bubble-Pop-ups (location.hash) | Im iframe isolieren, Ebene simulieren | E2 |
| card-mod-Selektoren brechen | Zentral im Katalog, Smoke-Test nach HA-Update | E3 + monatlich |
| Kiosk versteckt das Studio | Studio/Admin ausnehmen | E0 |
| Fire-Tablet zu langsam | Performance-Ampel, Fake-Glas, Gerätetest | E1b, E3 |
| HA-Update ändert Lovelace-API | Versions-Check + Snapshot vor jedem Speichern | jedes Update |

Typische Fallen: Scope-Wildwuchs (→ Parkplatz, WIP = 1), Faden verlieren nach Schichtpause (→ Übergabe-Notiz), Perfektion vor Nutzen (→ ab E1b am echten Fire-Dashboard benutzen).

## 10. Ideen-Parkplatz
**Geräte-Bibliothek** (Wunsch Alex, für final): große Auswahl gängiger Tablet-/Handy-Formate als Profile (hoch/quer, echte CSS-px), statt nur Fire/A22/Eigene Maße – Kandidat für E1a-Erweiterung bzw. vor Release 1.0 · Smart Guides & Ausrichten · Tastenkürzel (laufend) · Zustands-Simulator · QR-Link: Entwurf auf Gerät testen · Live-Push aufs Tablet (Fully Kiosk REST) · Git-Export ins Repo · Nachtmodus-Dimmer · Füllstand-Effekt · Mehrfachauswahl/Gruppieren · Performance-Budget-Zähler · Kommentare an Karten

## 11. Meine HA-Umgebung
- Geräte: Wandtablet **Fire HD 8 (12. Gen) hochkant**, 800×1280 physisch, vermutlich ~600×960 CSS-px (per Mess-Knopf verifizieren); **Samsung Galaxy A22 5G** hochkant (~360×800 CSS-px)
- Bestehende Dashboards: Fire-Tablet-Hauptdashboard (Rev. 29, layout-card grid, Glas-Stil, Navbar, Bubble-Pop-up #sport), A22-Handy-Dashboard, Arbeitszimmer (Glassmorphism), Bahn-Dashboard
- Stil-Vorliebe: dunkler Glassmorphism
- Installiert über HACS (Auswahl): layout-card, card-mod, button-card, bubble-card, mushroom, kiosk-mode, navbar-card, config-template-card, ultra-card, tailwindcss-template-card, bootstrap-grid-card, themable-grid, vertical-stack-in-card, mini-media-player, Music Assistant Player Card, Advanced Camera Card, WebRTC Camera, Team Tracker Card, DB Info Card, db-infoscreen, Digital Clock, Logbook Card, Device Pulse, Liquid Glass by Studio Prisma, Custom-ui, Hass Hue Icons
- Claude ist per MCP mit HA verbunden

## 12. Vergleichbare Lösungen (Recherche)
- HA Sections-Ansicht: Drag & Drop + Größe ändern, aber festes Spaltenraster, keine Display-Profile
- Drag And Drop Card (Prosono, HACS, v1.0.1 Jan 2026): Karten ziehen/skalieren/einrasten, nutzt card-mod; kein CSS-Baukasten, keine Display-Profile
- Lücke = Display-Profile + Live-Editor + CSS-Baukasten mit Guideline + Kiosk-Konfiguration in einem

## 13. Stand + nächster Schritt
- Rev. 1: Integrations-Gerüst (config_flow, Panel nur für Admins) + Spike-Testseite (Messen, 4 Fremd-Karten inkl. card-mod-Check, Bearbeiten-Overlay, Entwurf `layout-studio-draft` per WebSocket, Vorschau skaliert vs. iframe, Kiosk-Schalter). Das Panel lädt die Dashboard-Ressourcen selbst nach, weil Custom Cards sonst erst beim Öffnen eines Dashboards geladen werden.
- Rev. 2: Fix „Fehler beim Erzeugen“ bei allen Karten – loadCardHelpers fehlt, wenn das Studio direkt geöffnet wird → Lovelace-Frontend selbst nachladen + Fallback-Erzeugung; Ressourcen parallel mit Timeout, schon geladene überspringen (card-mod doppelt geladen); Menü-Knopf; iframe erst nach gespeichertem Entwurf.
- Rev. 3 (= v0.1.0): Aufräumen – „schon registriert“ als Info, Kiosk-Prüfung über Ressourcenliste, keine doppelten Protokollzeilen.
- E0-Abnahme (30.11.): 4 Fremd-Karten inkl. card-mod rendern ✔, Overlay fängt Klicks ab ✔, Speichern + Gegenprobe ✔, Kiosk nur im Entwurf ✔. Funde in Alex' HA: mushroom + mushroom-better-sliders kollidieren, tote Ressource /local/logbook-card.js.
- Fire-Tablet ist mit normalem (Nicht-Admin-)Benutzer angemeldet → Mess-Seite für alle Benutzer.
- Rev. 4 (E1a): Neuaufbau in Lit/TS (Vite). Studio: Ebenen | Raster-Leinwand | Inspector (Raster/Zelle/Profile/Code), Profile + Messungen in `.storage/layout_studio`, Mess-Seite `/layout-studio-messen` (ohne Seitenleisten-Eintrag, auch Nicht-Admins), Entwurf → Vorschau (iframe) → Veröffentlichen in eigenes Dashboard; fremde Dashboards werden nie überschrieben, eigene nur nach Bestätigung. Zellen sind noch Platzhalter (markdown).
- E1a-Abnahme (30.11.): alle 5 Testpunkte ok (Studio lädt, Mess-Seite auf dem Fire, Messung → Profil, Entwurf/Vorschau, veröffentlichtes Dashboard füllt das Fire ohne Scrollen).
- Repo-Härtung (30.11.): CI „Prüfen“ (HACS, hassfest, Typen/Tests), Dependabot, SECURITY.md, MIT-Lizenz, Ruleset main. Direkt auf `main` pushen ist für Claude gesperrt → Änderungen als Branch + PR, Alex merged.
- Rev. 5: vite 8, js-yaml 5 (keine Funktionsänderung).
- E1b-Entscheidungen (Alex): Karten kommen per Entität aus der Bibliothek (Ziehen oder ＋), Standardkarte = HA-Tile, Ablegen auf belegte Zelle = stapeln (vertical-stack).
- Rev. 6 (E1b Teil 1, v0.3.0): Zellen haben `cards[]` (0 = Platzhalter, 1 = Karte, mehrere = vertical-stack); Live-Karten auf der Leinwand (`ls-card`, Laufzeit aus dem Spike in `cards.ts`); Entitäten-Bibliothek (Suche, Raum, Domain, ohne versteckte/Diagnose); Zellen ziehen + Größe ändern mit Raster-Snap, belegte Plätze werden abgelehnt; Modi Bearbeiten/Bedienen/Vorschau; Inspector mit Kartenstapel (↑↓✕), Typ, Entität, YAML.
- Rev. 6 im echten HA installiert (30.11.). Bug von Alex: gestapelte Karten ragen in die Zelle darunter.
- Rev. 7: Fix – `<ls-card>` meldet die natürliche Kartenhöhe (ResizeObserver); nach Kartenänderungen wächst die Zelle 4 s lang automatisch mit (nur wachsen, nur wenn frei), sonst Warnung + Markierung „⚠ zu hoch“; Inspector-Knopf „Höhe anpassen“ (wächst/schrumpft). Dazu Fix: Kartentypen nur passend zur Entität wählbar (`typeFits`, z. B. Thermostat nur climate/water_heater), neu Anzeige (Gauge) für Sensoren.
- Nächster Schritt: Alex testet Rev. 6/7 im echten HA → Feedback (Bugs zuerst) → E1b Teil 2 (Kandidaten: Vorschau = Gerät prüfen, Karten-Höhe füllt Zelle, Undo light) → E1b-Abnahme (Tablet-Seite in < 30 min).

## 14. Code-Aufbau
- `custom_components/layout_studio/__init__.py` – Store laden, WebSocket-Befehle, statischer Pfad, zwei Panels (Studio admin-only, Mess-Seite für alle)
- `store.py` – `.storage/layout_studio`: profiles, measurements, project, published
- `websocket.py` – `layout_studio/*`-Befehle; nur `measurement/submit` ohne Admin
- `frontend-src/` – Lit + TS: `panel.ts` (Studio), `measure.ts` (Mess-Seite), `model.ts` (Modell + Serializer → grid-layout, Raster-Logik, Bibliothek), `cards.ts` (Lovelace/Ressourcen nachladen + `<ls-card>`), `api.ts`; Tests `npm test`, Build `npm run build` → schreibt `frontend/layout-studio-panel.js` (wird committet)
- `custom_components/layout_studio/frontend/layout-studio-panel.js` – Panel; ab E1a gebaut aus `frontend-src/` (Lit + TypeScript, Vite), Build-Ergebnis wird committet
- Revisionsnummer: `const.py` (REVISION) und `frontend-src/src/version.ts` (REV) gemeinsam hochzählen
