// WebSocket-Aufrufe: eigene Befehle + Lovelace
import type { Hass, Measurement, Profile, Project, StudioData } from "./types";
import { DRAFT_URL } from "./model";

export const loadData = (hass: Hass) => hass.callWS<StudioData>({ type: "layout_studio/data" });

export const saveProfile = (hass: Hass, profile: Profile) =>
  hass.callWS<Profile[]>({ type: "layout_studio/profile/save", profile });

export const deleteProfile = (hass: Hass, profileId: string) =>
  hass.callWS<Profile[]>({ type: "layout_studio/profile/delete", profile_id: profileId });

export const deleteMeasurement = (hass: Hass, measurementId: string) =>
  hass.callWS<Measurement[]>({ type: "layout_studio/measurement/delete", measurement_id: measurementId });

export const saveProject = (hass: Hass, project: Project) =>
  hass.callWS({ type: "layout_studio/project/save", project });

export const submitMeasurement = (hass: Hass, m: Omit<Measurement, "id" | "user" | "time">) =>
  hass.callWS({ type: "layout_studio/measurement/submit", ...m });

interface DashboardInfo { url_path: string; title: string; mode?: string }

export const listDashboards = (hass: Hass) =>
  hass.callWS<DashboardInfo[]>({ type: "lovelace/dashboards/list" });

/** Entwurf ins versteckte Dashboard schreiben und zur Kontrolle zurücklesen */
export async function saveDraft(hass: Hass, config: Record<string, unknown>): Promise<number> {
  const list = await listDashboards(hass);
  if (!list.some((d) => d.url_path === DRAFT_URL)) {
    await hass.callWS({
      type: "lovelace/dashboards/create",
      url_path: DRAFT_URL,
      title: "Layout-Studio Entwurf",
      icon: "mdi:pencil-ruler",
      show_in_sidebar: false,
      require_admin: true,
    });
  }
  await hass.callWS({ type: "lovelace/config/save", url_path: DRAFT_URL, config });
  const back = await hass.callWS<{ views?: { cards?: unknown[] }[] }>({ type: "lovelace/config", url_path: DRAFT_URL });
  return back?.views?.[0]?.cards?.length ?? 0;
}

export type TargetState = "neu" | "eigenes" | "fremd";

/** Gehört das Ziel dem Studio? Fremde Dashboards werden nie überschrieben */
export async function targetState(hass: Hass, urlPath: string, published: string[]): Promise<TargetState> {
  const list = await listDashboards(hass);
  if (!list.some((d) => d.url_path === urlPath)) return "neu";
  return published.includes(urlPath) ? "eigenes" : "fremd";
}

export async function publish(
  hass: Hass,
  urlPath: string,
  title: string,
  config: Record<string, unknown>,
  published: string[],
): Promise<void> {
  const state = await targetState(hass, urlPath, published);
  if (state === "fremd") throw new Error(`„${urlPath}“ gehört nicht dem Studio – wird nicht überschrieben`);
  if (state === "neu") {
    await hass.callWS({
      type: "lovelace/dashboards/create",
      url_path: urlPath,
      title,
      icon: "mdi:tablet-dashboard",
      show_in_sidebar: true,
      require_admin: false,
    });
  }
  await hass.callWS({ type: "layout_studio/published/add", url_path: urlPath });
  await hass.callWS({ type: "lovelace/config/save", url_path: urlPath, config });
}
