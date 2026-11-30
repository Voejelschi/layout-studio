// Karten-Laufzeit: Lovelace + HACS-Ressourcen nachladen, Karten erzeugen und live halten.
// Bewährt aus dem Spike (Rev. 1–3): Öffnet man das Studio direkt, fehlen sonst
// loadCardHelpers, Standardkarten und alle Custom Cards.
import { LitElement, css, html } from "lit";
import { property, state } from "lit/decorators.js";
import type { Hass } from "./types";

type CardEl = HTMLElement & { hass?: Hass; setConfig?(c: unknown): void };
interface Helpers { createCardElement(c: Record<string, unknown>): CardEl }
declare global { interface Window { loadCardHelpers?: () => Promise<Helpers> } }

function withTimeout<T>(p: Promise<T>, ms: number, msg = "Zeitüberschreitung"): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error(msg)), ms))]);
}

async function ensureLovelace(): Promise<void> {
  if (typeof window.loadCardHelpers === "function") return;
  try {
    await withTimeout(customElements.whenDefined("partial-panel-resolver"), 3000);
    const ppr = document.createElement("partial-panel-resolver") as any;
    const routes = ppr._getRoutes([{ component_name: "lovelace", url_path: "a" }]);
    await withTimeout(routes.routes.a.load(), 8000, "Lovelace lädt nicht");
    await withTimeout(customElements.whenDefined("hui-view"), 5000, "hui-view fehlt");
  } catch (e) {
    console.warn("[Layout-Studio] Lovelace nachladen:", e);
  }
}

function alreadyLoaded(url: string): boolean {
  let path: string;
  try { path = new URL(url, location.origin).pathname; } catch { return false; }
  const seen = [
    ...[...document.querySelectorAll<HTMLScriptElement | HTMLLinkElement>("script[src], link[href]")]
      .map((e) => (e as HTMLScriptElement).src || (e as HTMLLinkElement).href),
    ...performance.getEntriesByType("resource").map((e) => e.name),
  ];
  return seen.some((u) => { try { return new URL(u).pathname === path; } catch { return false; } });
}

function loadOne(r: { type: string; url: string }): Promise<unknown> {
  if (r.type === "module") return import(/* @vite-ignore */ r.url);
  if (r.type === "js") {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = r.url; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  if (r.type === "css") {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = r.url;
    document.head.appendChild(l);
  }
  return Promise.resolve();
}

export interface RuntimeInfo { helpers: boolean; loaded: number; failed: string[] }

let ready: Promise<RuntimeInfo> | null = null;

/** Einmal pro Seite: Lovelace + Ressourcen laden. Danach können Karten erzeugt werden */
export function initRuntime(hass: Hass): Promise<RuntimeInfo> {
  if (ready) return ready;
  ready = (async () => {
    await ensureLovelace();
    let res: { type: string; url: string }[] = [];
    try { res = await hass.callWS({ type: "lovelace/resources" }); } catch { /* YAML-Modus o. ä. */ }
    const todo = res.filter((r) => !alreadyLoaded(r.url));
    // parallel, jede Datei max. 8 s – eine hängende Ressource blockiert nicht alles
    const results = await Promise.allSettled(todo.map((r) => withTimeout(loadOne(r), 8000)));
    const failed: string[] = [];
    results.forEach((x, i) => {
      if (x.status === "rejected" && !/already been used/.test(String(x.reason?.message ?? ""))) failed.push(todo[i].url);
    });
    return { helpers: typeof window.loadCardHelpers === "function", loaded: todo.length - failed.length, failed };
  })();
  return ready;
}

async function createCard(config: Record<string, unknown>): Promise<CardEl> {
  if (typeof window.loadCardHelpers === "function") {
    const helpers = await window.loadCardHelpers();
    return helpers.createCardElement(config);
  }
  // Fallback: Element direkt erzeugen (custom:xyz → <xyz>, tile → <hui-tile-card>)
  const type = String(config.type);
  const tag = type.startsWith("custom:") ? type.slice(7) : `hui-${type}-card`;
  await withTimeout(customElements.whenDefined(tag), 5000, `<${tag}> nicht definiert`);
  const el = document.createElement(tag) as CardEl;
  el.setConfig?.(config);
  return el;
}

/** Zeigt eine Lovelace-Karte live an. Neu erzeugt wird nur, wenn sich die Konfiguration ändert */
export class LsCard extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ attribute: false }) config?: Record<string, unknown>;
  @state() private _error = "";

  private _el?: CardEl;
  private _key = "";
  private _gen = 0;
  private _ro?: ResizeObserver;
  private _lastH = -1;

  disconnectedCallback() {
    super.disconnectedCallback();
    this._ro?.disconnect();
  }

  /** Natürliche Höhe der Karte melden (ungezoomt), damit das Studio Zellen anpassen kann */
  private _watch(el: HTMLElement) {
    this._ro?.disconnect();
    this._lastH = -1;
    this._ro = new ResizeObserver(() => {
      const h = Math.round(el.offsetHeight);
      if (h === this._lastH || h === 0) return;
      this._lastH = h;
      this.dispatchEvent(new CustomEvent("ls-size", { detail: { height: h }, bubbles: true, composed: true }));
    });
    this._ro.observe(el);
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("config") || changed.has("hass")) {
      const key = JSON.stringify(this.config ?? null);
      if (key !== this._key && this.hass) { this._key = key; this._build(); }
      else if (this._el && this.hass) this._el.hass = this.hass;
    }
  }

  private async _build() {
    const gen = ++this._gen;
    const config = this.config;
    if (!config || !this.hass) return;
    try {
      await initRuntime(this.hass);
      const el = await createCard(config);
      if (gen !== this._gen) return; // inzwischen neue Konfiguration
      el.hass = this.hass;
      // Ist eine Custom Card noch nicht definiert, meldet HA später „ll-rebuild“
      el.addEventListener("ll-rebuild", (ev) => { ev.stopPropagation(); this._key = ""; this.requestUpdate("config"); }, { once: true });
      this._error = "";
      this._el = el;
      const box = this.renderRoot.querySelector(".box");
      box?.replaceChildren(el);
      this._watch(el);
    } catch (e: any) {
      if (gen === this._gen) this._error = e?.message || String(e);
    }
  }

  render() {
    return html`<div class="box"></div>${this._error ? html`<div class="err">✖ ${this._error}</div>` : ""}`;
  }

  static styles = css`
    :host { display: block; }
    .box { display: block; }
    .err { font-size: 12px; color: var(--error-color, #db4437); padding: 8px; }
  `;
}
