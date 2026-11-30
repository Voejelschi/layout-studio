// Modell-Logik und Serializer: JSON-Modell → layout-card-Dashboard
import type { Cell, Model, Profile, Project } from "./types";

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
        { id: newId(), name: "Kopfzeile", col: 1, row: 1, colSpan: 4, rowSpan: 1 },
        { id: newId(), name: "Licht", col: 1, row: 2, colSpan: 2, rowSpan: 2 },
        { id: newId(), name: "Klima", col: 3, row: 2, colSpan: 2, rowSpan: 2 },
        { id: newId(), name: "Medien", col: 1, row: 4, colSpan: 4, rowSpan: 2 },
        { id: newId(), name: "Navigation", col: 1, row: 6, colSpan: 4, rowSpan: 1 },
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

/** Erste freie Position für eine neue 1×1-Zelle */
export function freeSpot(m: Model): { col: number; row: number } {
  for (let row = 1; row <= m.rows; row++) {
    for (let col = 1; col <= m.cols; col++) {
      const probe: Cell = { id: "_", name: "", col, row, colSpan: 1, rowSpan: 1 };
      if (!m.cells.some((c) => intersects(c, probe))) return { col, row };
    }
  }
  return { col: 1, row: 1 };
}

/** Lovelace-Konfiguration erzeugen (läuft auch ohne Studio – nur layout-card + optional card-mod) */
export function toLovelace(project: Project, profile: Profile): Record<string, unknown> {
  const m = project.model;
  const rh = rowHeight(m, profile);
  const cards = m.cells.map((raw) => {
    const c = clampCell(raw, m);
    return {
      type: "markdown",
      content: `### ${c.name}`,
      view_layout: {
        "grid-column": `${c.col} / span ${c.colSpan}`,
        "grid-row": `${c.row} / span ${c.rowSpan}`,
      },
      // Platzhalter füllt die Zelle; ohne card-mod wird die Zeile einfach ignoriert
      card_mod: { style: "ha-card { height: 100%; box-sizing: border-box; }" },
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
