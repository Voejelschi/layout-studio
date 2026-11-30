// Mess-Seite /layout-studio-messen – für alle Benutzer, misst die echten CSS-Pixel des Geräts
import { LitElement, css, html } from "lit";
import { property, state } from "lit/decorators.js";
import type { Hass } from "./types";
import { submitMeasurement } from "./api";
import { REV } from "./version";

const LABEL_KEY = "layout-studio-measure-label";

function readLabel(): string {
  try { return localStorage.getItem(LABEL_KEY) || ""; } catch { return ""; }
}
function writeLabel(v: string) {
  try { localStorage.setItem(LABEL_KEY, v); } catch { /* egal */ }
}

export class LayoutStudioMeasure extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean }) narrow = false;

  @state() private _w = window.innerWidth;
  @state() private _h = window.innerHeight;
  @state() private _label = readLabel();
  @state() private _msg = "";
  @state() private _busy = false;

  private _onResize = () => {
    this._w = window.innerWidth;
    this._h = window.innerHeight;
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("resize", this._onResize);
    window.addEventListener("orientationchange", this._onResize);
  }

  disconnectedCallback() {
    window.removeEventListener("resize", this._onResize);
    window.removeEventListener("orientationchange", this._onResize);
    super.disconnectedCallback();
  }

  private get _orientation(): "hoch" | "quer" {
    return this._h >= this._w ? "hoch" : "quer";
  }

  private async _send() {
    if (!this.hass) return;
    const label = this._label.trim() || "Unbenannt";
    writeLabel(label);
    this._busy = true;
    this._msg = "";
    try {
      await submitMeasurement(this.hass, {
        label,
        width: this._w,
        height: this._h,
        dpr: Math.round(window.devicePixelRatio * 100) / 100,
        screen_width: screen.width,
        screen_height: screen.height,
        orientation: this._orientation,
      });
      this._msg = "✔ Gesendet – im Studio unter „Profile → Messungen“ übernehmen.";
    } catch (e: any) {
      this._msg = `✖ Senden fehlgeschlagen: ${e?.message || e}`;
    } finally {
      this._busy = false;
    }
  }

  render() {
    return html`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio · Messen</h1><span class="rev">Rev. ${REV}</span>
      </header>
      <main>
        <div class="big">${this._w} × ${this._h}</div>
        <div class="sub">CSS-Pixel · ${this._orientation}</div>
        <dl>
          <dt>Pixeldichte</dt><dd>${window.devicePixelRatio}</dd>
          <dt>Bildschirm</dt><dd>${screen.width} × ${screen.height}</dd>
          <dt>Physisch ca.</dt><dd>${Math.round(this._w * window.devicePixelRatio)} × ${Math.round(this._h * window.devicePixelRatio)}</dd>
        </dl>
        <p class="hint">
          Gemessen wird das ganze Browserfenster. Für echte Werte die Seite so öffnen, wie das Dashboard später
          läuft (z. B. Fully Kiosk im Vollbild) und das Gerät so halten, wie es hängt.
        </p>
        <label>Gerätename
          <input .value=${this._label} placeholder="z. B. Fire Flur"
            @input=${(e: Event) => (this._label = (e.target as HTMLInputElement).value)} />
        </label>
        <button ?disabled=${this._busy} @click=${this._send}>An Studio senden</button>
        <div class="msg">${this._msg}</div>
      </main>
    `;
  }

  static styles = css`
    :host { display: block; min-height: 100%; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--ha-font-family-body, Roboto, sans-serif); }
    header { display: flex; align-items: center; gap: 8px; padding: 4px 16px 4px 4px; background: var(--app-header-background-color); color: var(--app-header-text-color, #fff); }
    h1 { font-size: 20px; font-weight: 500; margin: 0; }
    .rev { opacity: .6; font-size: 12px; }
    main { max-width: 520px; margin: 24px auto; padding: 0 16px; display: grid; gap: 14px; }
    .big { font-size: 56px; font-weight: 600; line-height: 1; text-align: center; font-variant-numeric: tabular-nums; }
    .sub { text-align: center; opacity: .7; margin-top: -6px; }
    dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; margin: 8px 0 0; }
    dt { opacity: .7; } dd { margin: 0; font-variant-numeric: tabular-nums; }
    .hint { font-size: 13px; opacity: .75; margin: 0; }
    label { display: grid; gap: 4px; font-size: 14px; }
    input { font: inherit; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: inherit; }
    button { font: inherit; padding: 12px; border-radius: 10px; border: none; background: var(--primary-color); color: var(--text-primary-color, #fff); cursor: pointer; }
    button[disabled] { opacity: .5; }
    .msg { min-height: 1.4em; }
  `;
}
