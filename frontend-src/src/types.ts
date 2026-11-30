// Gemeinsame Typen für Studio und Mess-Seite

export interface Hass {
  callWS<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  config: { version: string };
  user?: { name: string; is_admin: boolean };
}

export interface Profile {
  id: string;
  name: string;
  width: number;
  height: number;
  builtin?: boolean;
  measured?: boolean;
  dpr?: number;
}

export interface Measurement {
  id: string;
  label: string;
  width: number;
  height: number;
  dpr: number;
  screen_width: number;
  screen_height: number;
  orientation: "hoch" | "quer";
  user: string | null;
  time: string;
}

/** Eine Zelle im Raster – in E1a noch ein Platzhalter */
export interface Cell {
  id: string;
  name: string;
  col: number; // 1-basiert
  row: number; // 1-basiert
  colSpan: number;
  rowSpan: number;
}

/** Eigenes Modell = Wahrheitsquelle, daraus wird das Dashboard erzeugt */
export interface Model {
  cols: number;
  rows: number;
  gap: number;
  padding: number;
  kiosk: boolean; // Kopf- und Seitenleiste im Ziel-Dashboard ausblenden
  cells: Cell[];
}

export interface Project {
  name: string;
  profileId: string;
  model: Model;
  publishTarget?: { urlPath: string; title: string };
  draftSaved?: boolean;
}

export interface StudioData {
  profiles: Profile[];
  measurements: Measurement[];
  project: Project | null;
  published: string[];
}
