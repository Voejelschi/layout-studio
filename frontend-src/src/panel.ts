// Studio-Panel /layout-studio – Ebenen | Leinwand | Inspector
import { LitElement, css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { dump } from "js-yaml";
import type { Cell, Hass, Measurement, Model, Profile, Project, StudioData } from "./types";
import * as api from "./api";
import {
  DRAFT_URL, HEADER_HEIGHT, VIEW_PATH, clampCell, defaultProject, freeSpot, newId,
  overlapping, rowHeight, slug, toLovelace, validUrlPath,
} from "./model";
import { REV } from "./version";

type Tab = "raster" | "zelle" | "profile" | "code";
type Mode = "raster" | "vorschau";

export class LayoutStudioPanel extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean }) narrow = false;

  @state() private _data?: StudioData;
  @state() private _error = "";
  @state() private _selected: string | null = null;
  @state() private _tab: Tab = "raster";
  @state() private _mode: Mode = "raster";
  @state() private _zoom = 0.6;
  @state() private _status = "";
  @state() private _busy = false;
  @state() private _publishOpen = false;
  @state() private _publishState: api.TargetState | "" = "";
  @state() private _confirmOverwrite = false;
  @state() private _frameKey = 0;

  private _loading = false;
  private _saveTimer?: number;

  /* ---------- Laden & Speichern ---------- */

  protected updated(changed: Map<string, unknown>) {
    if (changed.has("hass") && this.hass && !this._data && !this._loading) this._load();
  }

  private async _load() {
    this._loading = true;
    try {
      const data = await api.loadData(this.hass!);
      if (!data.project) {
        data.project = defaultProject(data.profiles[0]?.id ?? "");
        await api.saveProject(this.hass!, data.project);
      }
      this._data = data;
    } catch (e: any) {
      this._error = `Daten nicht lesbar: ${e?.message || e}`;
    } finally {
      this._loading = false;
    }
  }

  private get _project(): Project { return this._data!.project!; }
  private get _model(): Model { return this._project.model; }

  private get _profile(): Profile {
    const ps = this._data!.profiles;
    return ps.find((p) => p.id === this._project.profileId) ?? ps[0] ?? { id: "_", name: "Standard", width: 600, height: 960 };
  }

  /** Projekt ändern + verzögert speichern */
  private _setProject(patch: Partial<Project>) {
    this._data = { ...this._data!, project: { ...this._project, ...patch } };
    window.clearTimeout(this._saveTimer);
    this._saveTimer = window.setTimeout(() => {
      api.saveProject(this.hass!, this._project).catch((e) => this._flash(`✖ Speichern: ${e?.message || e}`));
    }, 600);
  }

  private _setModel(patch: Partial<Model>) {
    const model = { ...this._model, ...patch };
    model.cells = model.cells.map((c) => clampCell(c, model));
    this._setProject({ model, draftSaved: false });
  }

  private _setCell(id: string, patch: Partial<Cell>) {
    this._setModel({ cells: this._model.cells.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
  }

  private _flash(msg: string) {
    this._status = msg;
  }

  /* ---------- Aktionen ---------- */

  private _addCell() {
    const { col, row } = freeSpot(this._model);
    const cell: Cell = { id: newId(), name: `Zelle ${this._model.cells.length + 1}`, col, row, colSpan: 1, rowSpan: 1 };
    this._setModel({ cells: [...this._model.cells, cell] });
    this._selected = cell.id;
    this._tab = "zelle";
  }

  private _deleteCell(id: string) {
    this._setModel({ cells: this._model.cells.filter((c) => c.id !== id) });
    this._selected = null;
    this._tab = "raster";
  }

  private async _saveDraft() {
    this._busy = true;
    try {
      const n = await api.saveDraft(this.hass!, toLovelace(this._project, this._profile));
      const ok = n === this._model.cells.length;
      this._setProject({ draftSaved: ok });
      this._frameKey++;
      this._flash(ok ? `✔ Entwurf gespeichert (${n} Zellen, Gegenprobe ok)` : `✖ Gegenprobe: ${n} statt ${this._model.cells.length} Zellen`);
      if (ok) this._mode = "vorschau";
    } catch (e: any) {
      this._flash(`✖ Entwurf: ${e?.message || e}`);
    } finally {
      this._busy = false;
    }
  }

  private async _openPublish() {
    if (!this._project.publishTarget) {
      const title = this._project.name;
      this._setProject({ publishTarget: { title, urlPath: this._suggestUrl(title) } });
    }
    this._publishOpen = true;
    this._confirmOverwrite = false;
    await this._checkTarget();
  }

  private _suggestUrl(title: string): string {
    const s = slug(title);
    return s.includes("-") ? s : `${s || "tablet"}-dashboard`;
  }

  private async _checkTarget() {
    const t = this._project.publishTarget!;
    this._publishState = "";
    if (!validUrlPath(t.urlPath)) return;
    try {
      this._publishState = await api.targetState(this.hass!, t.urlPath, this._data!.published);
    } catch (e: any) {
      this._flash(`✖ ${e?.message || e}`);
    }
  }

  private async _publish() {
    const t = this._project.publishTarget!;
    if (this._publishState === "eigenes" && !this._confirmOverwrite) {
      this._confirmOverwrite = true;
      return;
    }
    this._busy = true;
    try {
      await api.publish(this.hass!, t.urlPath, t.title, toLovelace(this._project, this._profile), this._data!.published);
      if (!this._data!.published.includes(t.urlPath)) {
        this._data = { ...this._data!, published: [...this._data!.published, t.urlPath] };
      }
      this._publishOpen = false;
      this._flash(`✔ Veröffentlicht: /${t.urlPath}/${VIEW_PATH}`);
    } catch (e: any) {
      this._flash(`✖ Veröffentlichen: ${e?.message || e}`);
    } finally {
      this._busy = false;
    }
  }

  /* ---------- Profile ---------- */

  private async _saveProfile(p: Profile) {
    try {
      const profiles = await api.saveProfile(this.hass!, p);
      this._data = { ...this._data!, profiles };
    } catch (e: any) {
      this._flash(`✖ Profil: ${e?.message || e}`);
    }
  }

  private async _newProfile() {
    const p: Profile = { id: `eigen-${newId()}`, name: "Neues Gerät", width: 800, height: 1280 };
    await this._saveProfile(p);
    this._setProject({ profileId: p.id, draftSaved: false });
  }

  private async _deleteProfile(p: Profile) {
    try {
      const profiles = await api.deleteProfile(this.hass!, p.id);
      this._data = { ...this._data!, profiles };
      if (this._project.profileId === p.id) this._setProject({ profileId: profiles[0]?.id ?? "" });
    } catch (e: any) {
      this._flash(`✖ ${e?.message || e}`);
    }
  }

  /** Messung ins aktuelle Profil übernehmen */
  private async _applyMeasurement(m: Measurement) {
    const p = this._profile;
    await this._saveProfile({ ...p, width: m.width, height: m.height, dpr: m.dpr, measured: true });
    this._setProject({ draftSaved: false });
    this._flash(`✔ ${p.name}: jetzt ${m.width} × ${m.height} (gemessen)`);
  }

  private async _measurementAsNew(m: Measurement) {
    const p: Profile = {
      id: `${slug(m.label) || "geraet"}-${m.orientation}-${newId().slice(0, 4)}`,
      name: `${m.label} ${m.orientation}`, width: m.width, height: m.height, dpr: m.dpr, measured: true,
    };
    await this._saveProfile(p);
    this._setProject({ profileId: p.id, draftSaved: false });
    this._flash(`✔ Neues Profil „${p.name}“`);
  }

  private async _deleteMeasurement(m: Measurement) {
    try {
      const measurements = await api.deleteMeasurement(this.hass!, m.id);
      this._data = { ...this._data!, measurements };
    } catch (e: any) {
      this._flash(`✖ ${e?.message || e}`);
    }
  }

  /* ---------- Rendern ---------- */

  render() {
    if (this._error) return html`${this._header()}<div class="center">✖ ${this._error}</div>`;
    if (!this._data) return html`${this._header()}<div class="center">Lade …</div>`;
    return html`
      ${this._header()}
      <div class="status ${this._status.startsWith("✖") ? "err" : ""}">${this._status}</div>
      <div class="body">
        ${this._layers()}
        <section class="canvas">${this._mode === "raster" ? this._grid() : this._preview()}</section>
        ${this._inspector()}
      </div>
      ${this._publishOpen ? this._publishDialog() : nothing}
    `;
  }

  private _header() {
    const ready = !!this._data;
    return html`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Layout-Studio</h1><span class="rev">Rev. ${REV} · E1a</span>
        ${ready ? html`
          <div class="spacer"></div>
          <select title="Gerät" @change=${(e: Event) => this._setProject({ profileId: (e.target as HTMLSelectElement).value, draftSaved: false })}>
            ${this._data!.profiles.map((p) => html`<option value=${p.id} ?selected=${p.id === this._profile.id}>${p.name} · ${p.width}×${p.height}</option>`)}
          </select>
          <div class="seg">
            <button class=${this._mode === "raster" ? "on" : ""} @click=${() => (this._mode = "raster")}>Raster</button>
            <button class=${this._mode === "vorschau" ? "on" : ""} @click=${() => (this._mode = "vorschau")}>Vorschau</button>
          </div>
          <label class="zoom">Zoom
            <input type="range" min="0.25" max="1" step="0.05" .value=${String(this._zoom)}
              @input=${(e: Event) => (this._zoom = parseFloat((e.target as HTMLInputElement).value))} />
          </label>
          <button class="primary" ?disabled=${this._busy} @click=${this._saveDraft}>Entwurf speichern</button>
          <button class="primary" ?disabled=${this._busy} @click=${this._openPublish}>Veröffentlichen …</button>
        ` : nothing}
      </header>
    `;
  }

  private _layers() {
    const bad = overlapping(this._model.cells);
    return html`
      <aside class="layers">
        <h2>Ebenen</h2>
        <ul>
          ${this._model.cells.map((c) => html`
            <li class="${c.id === this._selected ? "sel" : ""} ${bad.has(c.id) ? "bad" : ""}"
              @click=${() => { this._selected = c.id; this._tab = "zelle"; }}>
              <span>${c.name}</span><small>${c.col},${c.row} · ${c.colSpan}×${c.rowSpan}</small>
            </li>`)}
        </ul>
        <button @click=${this._addCell}>+ Zelle</button>
        ${bad.size ? html`<p class="warn">Rot = überlappt sich</p>` : nothing}
      </aside>
    `;
  }

  private _deviceBox(inner: unknown) {
    const p = this._profile;
    const z = this._zoom;
    return html`
      <div class="device-title">${p.name} · ${p.width} × ${p.height} CSS-px ${p.measured ? "· gemessen ✔" : "· geschätzt"}</div>
      <div class="device-outer" style="width:${p.width * z}px;height:${p.height * z}px">
        <div class="device" style="width:${p.width}px;height:${p.height}px;transform:scale(${z})">${inner}</div>
      </div>
    `;
  }

  private _grid() {
    const m = this._model;
    const rh = rowHeight(m, this._profile);
    const bad = overlapping(m.cells);
    const bg = [];
    for (let r = 1; r <= m.rows; r++) for (let c = 1; c <= m.cols; c++) {
      bg.push(html`<div class="slot" style="grid-column:${c};grid-row:${r}"></div>`);
    }
    return this._deviceBox(html`
      ${m.kiosk ? nothing : html`<div class="fake-header" style="height:${HEADER_HEIGHT}px">HA-Kopfzeile</div>`}
      <div class="grid" style="grid-template-columns:repeat(${m.cols},minmax(0,1fr));grid-template-rows:repeat(${m.rows},${rh}px);gap:${m.gap}px;padding:${m.padding}px">
        ${bg}
        ${m.cells.map((c) => html`
          <div class="cell ${c.id === this._selected ? "sel" : ""} ${bad.has(c.id) ? "bad" : ""}"
            style="grid-column:${c.col} / span ${c.colSpan};grid-row:${c.row} / span ${c.rowSpan}"
            @click=${() => { this._selected = c.id; this._tab = "zelle"; }}>${c.name}</div>`)}
      </div>
    `);
  }

  private _preview() {
    if (!this._project.draftSaved) {
      return html`<div class="center">Erst „Entwurf speichern“ – die Vorschau zeigt das echte Entwurfs-Dashboard.</div>`;
    }
    return html`
      ${this._deviceBox(html`<iframe src="/${DRAFT_URL}/${VIEW_PATH}?ls=${this._frameKey}"></iframe>`)}
      <button class="small" @click=${() => this._frameKey++}>Neu laden</button>
    `;
  }

  private _inspector() {
    const tabs: [Tab, string][] = [["raster", "Raster"], ["zelle", "Zelle"], ["profile", "Profile"], ["code", "Code"]];
    return html`
      <aside class="inspector">
        <nav>${tabs.map(([k, l]) => html`<button class=${this._tab === k ? "on" : ""} @click=${() => (this._tab = k)}>${l}</button>`)}</nav>
        <div class="pane">
          ${this._tab === "raster" ? this._paneRaster() : nothing}
          ${this._tab === "zelle" ? this._paneCell() : nothing}
          ${this._tab === "profile" ? this._paneProfiles() : nothing}
          ${this._tab === "code" ? this._paneCode() : nothing}
        </div>
      </aside>
    `;
  }

  private _num(label: string, value: number, min: number, max: number, set: (v: number) => void) {
    return html`<label>${label}<input type="number" min=${min} max=${max} .value=${String(value)}
      @change=${(e: Event) => {
        const v = parseInt((e.target as HTMLInputElement).value, 10);
        if (!Number.isNaN(v)) set(Math.min(Math.max(v, min), max));
        this.requestUpdate();
      }} /></label>`;
  }

  private _paneRaster() {
    const m = this._model;
    return html`
      <label>Projektname<input .value=${this._project.name}
        @change=${(e: Event) => this._setProject({ name: (e.target as HTMLInputElement).value || "Mein Tablet" })} /></label>
      <div class="two">
        ${this._num("Spalten", m.cols, 1, 24, (cols) => this._setModel({ cols }))}
        ${this._num("Zeilen", m.rows, 1, 24, (rows) => this._setModel({ rows }))}
        ${this._num("Abstand px", m.gap, 0, 64, (gap) => this._setModel({ gap }))}
        ${this._num("Rand px", m.padding, 0, 64, (padding) => this._setModel({ padding }))}
      </div>
      <label class="check"><input type="checkbox" .checked=${m.kiosk}
        @change=${(e: Event) => this._setModel({ kiosk: (e.target as HTMLInputElement).checked })} />
        Kiosk: Kopf- und Seitenleiste im Dashboard ausblenden</label>
      <p class="hint">Zeilenhöhe ergibt sich aus der Gerätehöhe: ${rowHeight(m, this._profile)} px.</p>
    `;
  }

  private _paneCell() {
    const c = this._model.cells.find((x) => x.id === this._selected);
    if (!c) return html`<p class="hint">Zelle links in den Ebenen oder auf der Leinwand anklicken.</p>`;
    const m = this._model;
    return html`
      <label>Name<input .value=${c.name}
        @change=${(e: Event) => this._setCell(c.id, { name: (e.target as HTMLInputElement).value || "Zelle" })} /></label>
      <div class="two">
        ${this._num("Spalte", c.col, 1, m.cols, (col) => this._setCell(c.id, { col }))}
        ${this._num("Zeile", c.row, 1, m.rows, (row) => this._setCell(c.id, { row }))}
        ${this._num("Breite", c.colSpan, 1, m.cols, (colSpan) => this._setCell(c.id, { colSpan }))}
        ${this._num("Höhe", c.rowSpan, 1, m.rows, (rowSpan) => this._setCell(c.id, { rowSpan }))}
      </div>
      <p class="hint">In E1a sind Zellen Platzhalter. Echte Karten + Ziehen kommen in E1b.</p>
      <button class="danger" @click=${() => this._deleteCell(c.id)}>Zelle löschen</button>
    `;
  }

  private _paneProfiles() {
    const p = this._profile;
    const ms = this._data!.measurements;
    return html`
      <h3>Aktuelles Profil</h3>
      <label>Name<input .value=${p.name}
        @change=${(e: Event) => this._saveProfile({ ...p, name: (e.target as HTMLInputElement).value || p.name })} /></label>
      <div class="two">
        ${this._num("Breite CSS-px", p.width, 200, 4000, (width) => { this._saveProfile({ ...p, width, measured: false }); this._setProject({ draftSaved: false }); })}
        ${this._num("Höhe CSS-px", p.height, 200, 4000, (height) => { this._saveProfile({ ...p, height, measured: false }); this._setProject({ draftSaved: false }); })}
      </div>
      <div class="row">
        <button @click=${this._newProfile}>+ Neues Profil</button>
        ${p.builtin ? nothing : html`<button class="danger" @click=${() => this._deleteProfile(p)}>Löschen</button>`}
      </div>

      <h3>Messungen</h3>
      <p class="hint">Auf dem Gerät <code>/layout-studio-messen</code> öffnen (geht auch mit normalem Benutzer) und „An Studio senden“ tippen.</p>
      ${ms.length === 0 ? html`<p class="hint">Noch keine Messungen.</p>` : nothing}
      ${ms.map((m) => html`
        <div class="meas">
          <div><b>${m.label}</b> · ${m.width} × ${m.height} · ${m.orientation} · DPR ${m.dpr}
            <small>${m.user ?? ""} · ${new Date(m.time).toLocaleString("de-DE")}</small></div>
          <div class="row">
            <button class="small" @click=${() => this._applyMeasurement(m)}>→ „${p.name}“</button>
            <button class="small" @click=${() => this._measurementAsNew(m)}>Als neues Profil</button>
            <button class="small danger" @click=${() => this._deleteMeasurement(m)}>✕</button>
          </div>
        </div>`)}
    `;
  }

  private _paneCode() {
    const yaml = dump(toLovelace(this._project, this._profile), { lineWidth: 120, noRefs: true });
    return html`
      <p class="hint">Erzeugter Dashboard-Code (nur lesen). Läuft mit layout-card auch ohne Studio.</p>
      <pre>${yaml}</pre>
    `;
  }

  private _publishDialog() {
    const t = this._project.publishTarget!;
    const valid = validUrlPath(t.urlPath);
    const info: Record<string, string> = {
      neu: "Neues Dashboard wird angelegt.",
      eigenes: "Existiert schon (vom Studio angelegt) – wird überschrieben.",
      fremd: "Existiert schon und gehört NICHT dem Studio – wird nicht angefasst. Anderen Pfad wählen.",
    };
    const canGo = valid && (this._publishState === "neu" || this._publishState === "eigenes") && !this._busy;
    return html`
      <div class="backdrop" @click=${(e: Event) => { if (e.target === e.currentTarget) this._publishOpen = false; }}>
        <div class="dialog">
          <h2>Veröffentlichen</h2>
          <p class="hint">Schreibt das Raster für „${this._profile.name}“ in ein eigenes Dashboard. Bestehende Dashboards, die nicht vom Studio stammen, werden nie überschrieben.</p>
          <label>Titel<input .value=${t.title}
            @input=${(e: Event) => this._setProject({ publishTarget: { ...t, title: (e.target as HTMLInputElement).value } })} /></label>
          <label>URL-Pfad<input .value=${t.urlPath}
            @change=${async (e: Event) => {
              this._setProject({ publishTarget: { ...t, urlPath: (e.target as HTMLInputElement).value.trim().toLowerCase() } });
              this._confirmOverwrite = false;
              await this._checkTarget();
            }} /></label>
          <p class="hint ${this._publishState === "fremd" || !valid ? "err" : ""}">
            ${!valid ? "Nur Kleinbuchstaben/Ziffern, mindestens ein Bindestrich (z. B. flur-tablet)." : info[this._publishState] ?? "prüfe …"}
          </p>
          <div class="row end">
            <button @click=${() => (this._publishOpen = false)}>Abbrechen</button>
            <button class="primary ${this._confirmOverwrite ? "danger" : ""}" ?disabled=${!canGo} @click=${this._publish}>
              ${this._confirmOverwrite ? "Wirklich überschreiben" : "Veröffentlichen"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  static styles = css`
    :host { display: flex; flex-direction: column; height: 100%; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--ha-font-family-body, Roboto, sans-serif); font-size: 14px; }
    header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 4px 12px 4px 4px; background: var(--app-header-background-color); color: var(--app-header-text-color, #fff); }
    header h1 { font-size: 20px; font-weight: 500; margin: 0; }
    .rev { opacity: .6; font-size: 12px; }
    .spacer { flex: 1; }
    button, select, input { font: inherit; color: inherit; }
    button { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); cursor: pointer; }
    button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: transparent; }
    button.danger { background: var(--error-color, #db4437); color: #fff; border-color: transparent; }
    button.small { padding: 3px 8px; font-size: 12px; }
    button[disabled] { opacity: .5; cursor: default; }
    select, input { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); }
    header select { max-width: 260px; }
    .seg { display: flex; }
    .seg button { border-radius: 0; }
    .seg button:first-child { border-radius: 8px 0 0 8px; }
    .seg button:last-child { border-radius: 0 8px 8px 0; }
    .seg button.on, nav button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .zoom { display: flex; align-items: center; gap: 6px; }
    .status { min-height: 20px; padding: 2px 16px; font-size: 13px; }
    .status.err, .err { color: var(--error-color, #db4437); }
    .body { flex: 1; min-height: 0; display: grid; grid-template-columns: 220px 1fr 320px; }
    aside { overflow: auto; padding: 12px; border-color: var(--divider-color); }
    .layers { border-right: 1px solid var(--divider-color); }
    .inspector { border-left: 1px solid var(--divider-color); display: flex; flex-direction: column; padding: 0; }
    h2 { font-size: 15px; margin: 0 0 8px; }
    h3 { font-size: 14px; margin: 14px 0 6px; }
    ul { list-style: none; margin: 0 0 10px; padding: 0; }
    li { padding: 6px 8px; border-radius: 8px; cursor: pointer; display: flex; justify-content: space-between; gap: 6px; }
    li:hover { background: var(--secondary-background-color); }
    li.sel { background: rgba(3, 169, 244, .18); }
    li.bad span, .warn { color: var(--error-color, #db4437); }
    li small, .meas small { opacity: .6; display: block; }
    .canvas { overflow: auto; padding: 16px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .device-title { font-size: 12px; opacity: .7; }
    .device-outer { position: relative; overflow: hidden; border-radius: 14px; border: 2px solid var(--divider-color); background: #111; flex: none; }
    .device { transform-origin: top left; position: absolute; top: 0; left: 0; display: flex; flex-direction: column; }
    .fake-header { background: var(--app-header-background-color, #222); color: #aaa; display: flex; align-items: center; padding: 0 16px; font-size: 14px; flex: none; }
    .grid { display: grid; box-sizing: border-box; width: 100%; position: relative; }
    .slot { border: 1px dashed rgba(255, 255, 255, .08); border-radius: 10px; }
    .cell { z-index: 1; border-radius: 12px; background: rgba(3, 169, 244, .18); border: 2px solid rgba(3, 169, 244, .5); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; cursor: pointer; overflow: hidden; text-align: center; }
    .cell.sel { border-color: #fff; background: rgba(3, 169, 244, .35); }
    .cell.bad { border-color: var(--error-color, #db4437); background: rgba(219, 68, 55, .3); }
    iframe { border: 0; width: 100%; height: 100%; background: #111; }
    nav { display: flex; border-bottom: 1px solid var(--divider-color); }
    nav button { flex: 1; border-radius: 0; border: none; background: none; padding: 10px 4px; }
    .pane { padding: 12px; overflow: auto; display: grid; gap: 10px; align-content: start; }
    label { display: grid; gap: 4px; font-size: 13px; }
    label.check { display: flex; align-items: center; gap: 8px; }
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .row { display: flex; gap: 6px; flex-wrap: wrap; }
    .row.end { justify-content: flex-end; }
    .hint { font-size: 12px; opacity: .75; margin: 0; }
    .meas { border: 1px solid var(--divider-color); border-radius: 10px; padding: 8px; display: grid; gap: 6px; }
    pre { font-size: 11px; background: var(--secondary-background-color); padding: 10px; border-radius: 8px; overflow: auto; margin: 0; white-space: pre; }
    .center { padding: 40px; text-align: center; opacity: .8; }
    .backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, .5); display: flex; align-items: center; justify-content: center; z-index: 10; }
    .dialog { background: var(--card-background-color); border-radius: 16px; padding: 20px; width: min(440px, 92vw); display: grid; gap: 12px; }
    @media (max-width: 900px) {
      .body { grid-template-columns: 1fr; }
      .layers, .inspector { border: none; border-top: 1px solid var(--divider-color); }
    }
  `;
}
