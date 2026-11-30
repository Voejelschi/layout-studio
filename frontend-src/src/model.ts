// Modell-Logik und Serializer: JSON-Modell → layout-card-Dashboard
import type { CardConf, Cell, Hass, Model, Profile, Project } from "./types";

export const HEADER_HEIGHT = 56; // HA-Kopfzeile, wenn Kiosk aus
export const DRAFT_URL = "layout-studio-draft";
export const VIEW_PATH = "main";

export const newId = () => Math.random().toString(36).slice(2, 10);

export function defaultProject(profileId: string): Project {
  return {
    name: "Mein Tablet",
    profileId,
    model: {
      cols: 4,
      rows: 6,
      gap: 12,
      padding: 12,
      kiosk: true,
      cells: [
        { id: newId(), name: "Kopfzeile", col: 1, row: 1, colSpan: 4, rowSpan: 1, cards: [] },
        { id: newId(), name: "Licht", col: 1, row: 2, colSpan: 2, rowSpan: 2, cards: [] },
        { id: newId(), name: "Klima", col: 3, row: 2, colSpan: 2, rowSpan: 2, cards: [] },
        { id: newId(), name: "Medien", col: 1, row: 4, colSpan: 4, rowSpan: 2, cards: [] },
        { id: newId(), name: "Navigation", col: 1, row: 6, colSpan: 4, rowSpan: 1, cards: [] },
      ],
    },
  };
}

/** Zelle in die Rastergrenzen zwingen */
export function clampCell(c: Cell, m: Model): Cell {
  const col = Math.min(Math.max(1, Math.round(c.col)), m.cols);
  const row = Math.min(Math.max(1, Math.round(c.row)), m.rows);
  const colSpan = Math.min(Math.max(1, Math.round(c.colSpan)), m.cols - col + 1);
  const rowSpan = Math.min(Math.max(1, Math.round(c.rowSpan)), m.rows - row + 1);
  return { ...c, col, row, colSpan, rowSpan };
}

/** IDs aller Zellen, die sich mit einer anderen überlappen */
export function intersects(a: Cell, b: Cell): boolean {
  const x = a.col < b.col + b.colSpan && b.col < a.col + a.colSpan;
  const y = a.row < b.row + b.rowSpan && b.row < a.row + a.rowSpan;
  return x && y;
}

export function overlapping(cells: Cell[]): Set<string> {
  const hit = new Set<string>();
  for (let i = 0; i < cells.length; i++) {
    for (let j = i + 1; j < cells.length; j++) {
      if (intersects(cells[i], cells[j])) { hit.add(cells[i].id); hit.add(cells[j].id); }
    }
  }
  return hit;
}

/** Nutzbare Höhe und daraus die feste Zeilenhöhe in px */
export function rowHeight(m: Model, p: Profile): number {
  const avail = p.height - (m.kiosk ? 0 : HEADER_HEIGHT);
  const h = Math.floor((avail - 2 * m.padding - (m.rows - 1) * m.gap) / m.rows);
  return Math.max(h, 20);
}

/** Höhe einer Zelle in px (Zeilen + Abstände dazwischen) */
export function cellHeight(m: Model, p: Profile, rowSpan: number): number {
  return rowSpan * rowHeight(m, p) + (rowSpan - 1) * m.gap;
}

/** Wie viele Rasterzeilen braucht Inhalt mit dieser Höhe? */
export function neededRows(m: Model, p: Profile, contentHeight: number): number {
  const rh = rowHeight(m, p);
  return Math.max(1, Math.ceil((contentHeight + m.gap) / (rh + m.gap)));
}

/** Erste freie Position für eine neue 1×1-Zelle */
export function freeSpot(m: Model): { col: number; row: number } {
  for (let row = 1; row <= m.rows; row++) {
    for (let col = 1; col <= m.cols; col++) {
      const probe: Cell = { id: "_", name: "", col, row, colSpan: 1, rowSpan: 1, cards: [] };
      if (!m.cells.some((c) => intersects(c, probe))) return { col, row };
    }
  }
  return { col: 1, row: 1 };
}

/** Ältere Projekte (E1a) auf das aktuelle Modell bringen */
export function normalizeProject(p: Project): Project {
  const cells = (p.model?.cells ?? []).map((c) => ({
    ...c,
    cards: Array.isArray(c.cards)
      ? c.cards.filter((k) => k && typeof k.config?.type === "string").map((k) => ({ id: k.id || newId(), config: k.config }))
      : [],
  }));
  return { ...p, model: { ...p.model, cells } };
}

/** Lovelace-Karte einer Zelle (ohne Rasterposition). Leere Zelle = Platzhalter */
export function cellCard(c: Cell): Record<string, unknown> {
  if (c.cards.length === 0) {
    return {
      type: "markdown",
      content: `### ${c.name}`,
      // Platzhalter füllt die Zelle; ohne card-mod wird die Zeile einfach ignoriert
      card_mod: { style: "ha-card { height: 100%; box-sizing: border-box; }" },
    };
  }
  if (c.cards.length === 1) return { ...c.cards[0].config };
  return { type: "vertical-stack", cards: c.cards.map((k) => ({ ...k.config })) };
}

/** Passt die Zelle ins Raster, ohne andere zu überdecken? */
export function canPlace(m: Model, c: Cell, ignoreId = c.id): boolean {
  if (c.col < 1 || c.row < 1 || c.colSpan < 1 || c.rowSpan < 1) return false;
  if (c.col + c.colSpan - 1 > m.cols || c.row + c.rowSpan - 1 > m.rows) return false;
  return !m.cells.some((o) => o.id !== ignoreId && intersects(o, c));
}

/** Welche Zelle liegt auf diesem Rasterplatz? */
export function cellAt(m: Model, col: number, row: number): Cell | undefined {
  return m.cells.find((c) => col >= c.col && col < c.col + c.colSpan && row >= c.row && row < c.row + c.rowSpan);
}

/** Pixel (relativ zur Raster-Fläche, ungezoomt) → Rasterplatz, immer innerhalb des Rasters */
export function pointToSlot(m: Model, p: Profile, x: number, y: number): { col: number; row: number } {
  const cw = (p.width - 2 * m.padding - (m.cols - 1) * m.gap) / m.cols;
  const rh = rowHeight(m, p);
  const col = Math.floor((x - m.padding + m.gap / 2) / (cw + m.gap)) + 1;
  const row = Math.floor((y - m.padding + m.gap / 2) / (rh + m.gap)) + 1;
  return { col: Math.min(Math.max(col, 1), m.cols), row: Math.min(Math.max(row, 1), m.rows) };
}

/** Neue Zelle für eine abgelegte Karte: 2 breit, wenn rechts Platz ist, sonst 1 */
export function newCellAt(m: Model, col: number, row: number, name: string, card: CardConf): Cell | null {
  for (const colSpan of [2, 1]) {
    const c: Cell = { id: newId(), name, col, row, colSpan, rowSpan: 1, cards: [card] };
    if (canPlace(m, c)) return c;
  }
  return null;
}

/** Standardkarte für eine Entität: HA-Tile (nativ, läuft ohne HACS) */
export function defaultCard(entityId: string): CardConf {
  return { id: newId(), config: { type: "tile", entity: entityId } };
}

/** Kartentypen im Inspector; alles andere geht über das YAML-Feld.
 *  domains = Entitäts-Domains, mit denen die Karte funktioniert (fehlt = alle) */
export const CARD_TYPES: { type: string; label: string; entity: boolean; domains?: string[] }[] = [
  { type: "tile", label: "Tile (Standard)", entity: true },
  { type: "button", label: "Button", entity: true },
  { type: "entity", label: "Entität", entity: true },
  { type: "light", label: "Licht (Rad)", entity: true, domains: ["light"] },
  { type: "thermostat", label: "Thermostat", entity: true, domains: ["climate", "water_heater"] },
  { type: "media-control", label: "Medien", entity: true, domains: ["media_player"] },
  { type: "gauge", label: "Anzeige (Gauge)", entity: true, domains: ["sensor", "number", "input_number", "counter"] },
  { type: "sensor", label: "Sensor (Verlauf)", entity: true, domains: ["sensor", "binary_sensor"] },
  { type: "picture-entity", label: "Bild / Kamera", entity: true, domains: ["camera", "image", "person"] },
  { type: "markdown", label: "Text (Markdown)", entity: false },
];

/** Passt der Kartentyp zur Entität? Unbekannte Typen (HACS/YAML) gelten als passend */
export function typeFits(type: string, entityId: unknown): boolean {
  const meta = CARD_TYPES.find((t) => t.type === type);
  if (!meta?.domains || typeof entityId !== "string" || !entityId) return true;
  return meta.domains.includes(entityId.split(".")[0]);
}

/** Typ wechseln, Entität mitnehmen, typfremde Felder verwerfen */
export function switchType(card: CardConf, type: string): CardConf {
  const entity = card.config.entity;
  const meta = CARD_TYPES.find((t) => t.type === type);
  const config: CardConf["config"] = { type };
  if (meta?.entity && typeof entity === "string") config.entity = entity;
  if (type === "markdown") config.content = typeof entity === "string" ? `{{ states('${entity}') }}` : "Text";
  return { ...card, config };
}

export function cardLabel(k: CardConf, hass?: Hass): string {
  const e = k.config.entity;
  if (typeof e === "string") return String(hass?.states?.[e]?.attributes?.friendly_name ?? e);
  return k.config.type;
}

export interface EntityItem { id: string; name: string; domain: string; areaId: string | null }

/** Raum einer Entität: direkt an der Entität oder über ihr Gerät */
export function areaOf(hass: Hass, entityId: string): string | null {
  const reg = hass.entities?.[entityId];
  if (reg?.area_id) return reg.area_id;
  const dev = reg?.device_id ? hass.devices?.[reg.device_id] : undefined;
  return dev?.area_id ?? null;
}

/** Entitäten für die Bibliothek: ohne versteckte und Diagnose-/Konfig-Entitäten */
export function entityList(hass: Hass, query = "", domain = "", area = ""): EntityItem[] {
  const q = query.trim().toLowerCase();
  const out: EntityItem[] = [];
  for (const [id, st] of Object.entries(hass.states ?? {})) {
    const reg = hass.entities?.[id];
    if (reg?.hidden || reg?.entity_category) continue;
    const d = id.split(".")[0];
    if (domain && d !== domain) continue;
    const a = areaOf(hass, id);
    if (area && (area === "_none" ? a !== null : a !== area)) continue;
    const name = String(st.attributes?.friendly_name ?? id);
    if (q && !name.toLowerCase().includes(q) && !id.includes(q)) continue;
    out.push({ id, name, domain: d, areaId: a });
  }
  return out.sort((x, y) => x.name.localeCompare(y.name, "de"));
}

/** Lovelace-Konfiguration erzeugen (läuft auch ohne Studio – nur layout-card + optional card-mod) */
export function toLovelace(project: Project, profile: Profile): Record<string, unknown> {
  const m = project.model;
  const rh = rowHeight(m, profile);
  const cards = m.cells.map((raw) => {
    const c = clampCell(raw, m);
    return {
      ...cellCard(c),
      view_layout: {
        "grid-column": `${c.col} / span ${c.colSpan}`,
        "grid-row": `${c.row} / span ${c.rowSpan}`,
      },
    };
  });
  const config: Record<string, unknown> = {
    title: project.name,
    views: [
      {
        title: project.name,
        path: VIEW_PATH,
        type: "custom:grid-layout",
        layout: {
          "grid-template-columns": `repeat(${m.cols}, minmax(0, 1fr))`,
          "grid-template-rows": `repeat(${m.rows}, ${rh}px)`,
          "grid-gap": `${m.gap}px`,
          padding: `${m.padding}px`,
          margin: "0",
        },
        cards,
      },
    ],
  };
  if (m.kiosk) config.kiosk_mode = { hide_header: true, hide_sidebar: true };
  return config;
}

export function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** HA verlangt für Dashboard-URLs Kleinbuchstaben und mindestens einen Bindestrich */
export function validUrlPath(s: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)+$/.test(s) && s !== DRAFT_URL;
}
