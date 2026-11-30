// Gemeinsame Typen für Studio und Mess-Seite

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: { friendly_name?: string; icon?: string; [k: string]: unknown };
}

/** Auszug aus den Registries, die das HA-Frontend im hass-Objekt mitliefert */
export interface HassEntityReg { entity_id: string; area_id?: string | null; device_id?: string | null; hidden?: boolean; entity_category?: string | null }
export interface HassDeviceReg { id?: string; area_id?: string | null }
export interface HassArea { area_id: string; name: string }

export interface Hass {
  callWS<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  config: { version: string };
  user?: { name: string; is_admin: boolean };
  states?: Record<string, HassEntity>;
  entities?: Record<string, HassEntityReg>;
  devices?: Record<string, HassDeviceReg>;
  areas?: Record<string, HassArea>;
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

/** Eine Karte = normale Lovelace-Kartenkonfiguration + eigene ID fürs Studio */
export interface CardConf {
  id: string;
  config: Record<string, unknown> & { type: string };
}

/** Eine Zelle im Raster: 0 Karten = Platzhalter, 1 = Karte, mehrere = Stapel */
export interface Cell {
  id: string;
  name: string;
  col: number; // 1-basiert
  row: number; // 1-basiert
  colSpan: number;
  rowSpan: number;
  cards: CardConf[];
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
