// Studio-Panel /layout-studio – Ebenen | Leinwand | Inspector
import { LitElement, css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { guard } from "lit/directives/guard.js";
import { dump, load } from "js-yaml";
import type { CardConf, Cell, Hass, Measurement, Model, Profile, Project, StudioData } from "./types";
import * as api from "./api";
import {
  CARD_TYPES, DRAFT_URL, HEADER_HEIGHT, VIEW_PATH, canPlace, cardLabel, cellAt, cellCard, clampCell,
  cellHeight, defaultCard, defaultProject, entityList, neededRows, freeSpot, newCellAt, newId, normalizeProject, overlapping,
  pointToSlot, rowHeight, slug, switchType, toLovelace, typeFits, validUrlPath,
} from "./model";
import { initRuntime } from "./cards";
import { REV } from "./version";

type Tab = "raster" | "zelle" | "profile" | "code";
type Mode = "bearbeiten" | "bedienen" | "vorschau";
type LeftTab = "ebenen" | "entitaeten";

/** Laufendes Ziehen/Größe ändern einer Zelle auf der Leinwand */
interface Drag {
  kind: "move" | "resize";
  id: string;
  orig: Cell;
  start: { col: number; row: number };
  ghost: Cell;
  ok: boolean;
}

const ENTITY_MIME = "text/x-layout-studio-entity";
const LIST_MAX = 150;

export class LayoutStudioPanel extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean }) narrow = false;

  @state() private _data?: StudioData;
  @state() private _error = "";
  @state() private _selected: string | null = null;
  @state() private _tab: Tab = "raster";
  @state() private _mode: Mode = "bearbeiten";
  @state() private _left: LeftTab = "ebenen";
  @state() private _selCard: string | null = null;
  @state() private _q = "";
  @state() private _domain = "";
  @state() private _area = "";
  @state() private _drag: Drag | null = null;
  @state() private _dropSlot: { col: number; row: number } | null = null;
  @state() private _yaml = "";
  @state() private _yamlErr = "";
  @state() private _confirmDel = false;
  @state() private _cardsReady = false;
  /** Gemessene natürliche Inhaltshöhe je Zelle (px, ungezoomt) */
  @state() private _heights: Record<string, number> = {};
  /** Zellen, die nach einer Kartenänderung kurz automatisch mitwachsen dürfen (ID → bis Zeitpunkt) */
  private _autoGrow = new Map<string, number>();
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
      data.project = normalizeProject(data.project);
      this._data = data;
      // Lovelace + HACS-Karten im Hintergrund laden; Karten erscheinen, sobald fertig
      initRuntime(this.hass!).then((info) => {
        this._cardsReady = true;
        if (!info.helpers) this._flash("! Karten-Helfer fehlen – Karten werden direkt erzeugt (Fallback)");
        else if (info.failed.length) this._flash(`! ${info.failed.length} Ressource(n) nicht ladbar: ${info.failed.join(", ")}`);
      });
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
    const cell: Cell = { id: newId(), name: `Zelle ${this._model.cells.length + 1}`, col, row, colSpan: 1, rowSpan: 1, cards: [] };
    this._setModel({ cells: [...this._model.cells, cell] });
    this._select(cell.id);
  }

  private _deleteCell(id: string) {
    this._setModel({ cells: this._model.cells.filter((c) => c.id !== id) });
    this._selected = null;
    this._selCard = null;
    this._confirmDel = false;
    this._tab = "raster";
  }

  private _select(cellId: string, cardId: string | null = null) {
    if (this._selected !== cellId) this._confirmDel = false;
    this._selected = cellId;
    const cell = this._model.cells.find((c) => c.id === cellId);
    this._selCard = cardId ?? cell?.cards[0]?.id ?? null;
    this._tab = "zelle";
    this._syncYaml();
  }

  private _selectedCard(): CardConf | undefined {
    return this._model.cells.find((c) => c.id === this._selected)?.cards.find((k) => k.id === this._selCard);
  }

  private _syncYaml() {
    const k = this._selectedCard();
    this._yaml = k ? dump(k.config, { lineWidth: 120, noRefs: true }) : "";
    this._yamlErr = "";
  }

  private _setCards(cellId: string, cards: CardConf[]) {
    this._setCell(cellId, { cards });
    // Custom Cards laden teils verzögert → 4 s lang darf die Zelle mitwachsen
    this._autoGrow.set(cellId, Date.now() + 4000);
    this._syncYaml();
  }

  /** Meldung von <ls-card>: natürliche Höhe des Inhalts */
  private _onSize(cellId: string, height: number) {
    if (this._heights[cellId] === height) return;
    this._heights = { ...this._heights, [cellId]: height };
    const until = this._autoGrow.get(cellId);
    if (until && Date.now() < until) this._fit(cellId, true);
    else this._autoGrow.delete(cellId);
  }

  /** Zellhöhe an den Inhalt anpassen. auto = nur wachsen und leise bleiben, wenn es passt */
  private _fit(cellId: string, auto = false) {
    const c = this._model.cells.find((x) => x.id === cellId);
    const h = this._heights[cellId];
    if (!c || !h) return;
    const need = Math.min(neededRows(this._model, this._profile, h), this._model.rows);
    if (need === c.rowSpan || (auto && need < c.rowSpan)) return;
    const next = { ...c, rowSpan: need };
    if (canPlace(this._model, next)) {
      this._setCell(cellId, { rowSpan: need });
      this._flash(`✔ „${c.name}“ ist jetzt ${need} Zeile${need === 1 ? "" : "n"} hoch`);
    } else {
      this._autoGrow.delete(cellId);
      this._flash(`! „${c.name}“ braucht ${need} Zeilen – darunter ist belegt. Platz schaffen, dann „Höhe anpassen“.`);
    }
  }

  /** Ragt der Inhalt über die Zelle hinaus? (2 px Toleranz) */
  private _tooTall(c: Cell): boolean {
    const h = this._heights[c.id];
    return !!h && c.cards.length > 0 && h > cellHeight(this._model, this._profile, c.rowSpan) + 2;
  }

  private _updateCard(cellId: string, card: CardConf) {
    const cell = this._model.cells.find((c) => c.id === cellId);
    if (!cell) return;
    this._setCards(cellId, cell.cards.map((k) => (k.id === card.id ? card : k)));
  }

  private _moveCard(cellId: string, cardId: string, dir: -1 | 1) {
    const cell = this._model.cells.find((c) => c.id === cellId);
    if (!cell) return;
    const i = cell.cards.findIndex((k) => k.id === cardId);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= cell.cards.length) return;
    const cards = [...cell.cards];
    [cards[i], cards[j]] = [cards[j], cards[i]];
    this._setCards(cellId, cards);
  }

  private _removeCard(cellId: string, cardId: string) {
    const cell = this._model.cells.find((c) => c.id === cellId);
    if (!cell) return;
    const cards = cell.cards.filter((k) => k.id !== cardId);
    if (this._selCard === cardId) this._selCard = cards[0]?.id ?? null;
    this._setCards(cellId, cards);
  }

  private _applyYaml(cellId: string, card: CardConf) {
    try {
      const v = load(this._yaml);
      if (!v || typeof v !== "object" || Array.isArray(v) || typeof (v as any).type !== "string") {
        throw new Error("Muss eine Karte mit „type:“ sein");
      }
      this._updateCard(cellId, { ...card, config: v as CardConf["config"] });
      this._flash("✔ Karte übernommen");
    } catch (e: any) {
      this._yamlErr = e?.message || String(e);
    }
  }

  /** Entität ablegen: auf Zelle = stapeln, auf freien Platz = neue Zelle, ohne Platz = ausgewählte Zelle/erster freier Platz */
  private _dropEntity(entityId: string, slot: { col: number; row: number } | null) {
    if (!this.hass?.states?.[entityId]) return;
    const card = defaultCard(entityId);
    const name = String(this.hass.states[entityId].attributes?.friendly_name ?? entityId);
    const m = this._model;
    const target = slot ? cellAt(m, slot.col, slot.row) : m.cells.find((c) => c.id === this._selected);
    if (target) {
      this._setCards(target.id, [...target.cards, card]);
      this._select(target.id, card.id);
      this._flash(`✔ „${name}“ in „${target.name}“ gestapelt`);
      return;
    }
    const at = slot ?? freeSpot(m);
    const cell = cellAt(m, at.col, at.row) ? null : newCellAt(m, at.col, at.row, name, card);
    if (!cell) { this._flash("✖ Kein freier Platz im Raster – Zelle auswählen oder Raster vergrößern"); return; }
    this._setModel({ cells: [...m.cells, cell] });
    this._select(cell.id, card.id);
    this._flash(`✔ „${name}“ als neue Zelle angelegt`);
  }

  /* ---------- Ziehen & Größe ändern ---------- */

  private _slotFromEvent(e: { clientX: number; clientY: number }) {
    const grid = this.renderRoot.querySelector<HTMLElement>(".grid");
    if (!grid) return null;
    const r = grid.getBoundingClientRect();
    return pointToSlot(this._model, this._profile, (e.clientX - r.left) / this._zoom, (e.clientY - r.top) / this._zoom);
  }

  private _dragStart(e: PointerEvent, cell: Cell, kind: Drag["kind"]) {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    this._select(cell.id, this._selected === cell.id ? this._selCard : null);
    const start = this._slotFromEvent(e);
    if (!start) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this._drag = { kind, id: cell.id, orig: cell, start, ghost: cell, ok: true };
  }

  private _dragMove(e: PointerEvent) {
    const d = this._drag;
    if (!d) return;
    const s = this._slotFromEvent(e);
    if (!s) return;
    const m = this._model;
    const o = d.orig;
    let ghost: Cell;
    if (d.kind === "move") {
      const col = Math.min(Math.max(o.col + s.col - d.start.col, 1), m.cols - o.colSpan + 1);
      const row = Math.min(Math.max(o.row + s.row - d.start.row, 1), m.rows - o.rowSpan + 1);
      ghost = { ...o, col, row };
    } else {
      ghost = {
        ...o,
        colSpan: Math.min(Math.max(1, s.col - o.col + 1), m.cols - o.col + 1),
        rowSpan: Math.min(Math.max(1, s.row - o.row + 1), m.rows - o.row + 1),
      };
    }
    if (ghost.col !== d.ghost.col || ghost.row !== d.ghost.row || ghost.colSpan !== d.ghost.colSpan || ghost.rowSpan !== d.ghost.rowSpan) {
      this._drag = { ...d, ghost, ok: canPlace(m, ghost) };
    }
  }

  private _dragEnd() {
    const d = this._drag;
    this._drag = null;
    if (!d) return;
    const g = d.ghost;
    const changed = g.col !== d.orig.col || g.row !== d.orig.row || g.colSpan !== d.orig.colSpan || g.rowSpan !== d.orig.rowSpan;
    if (!changed) return;
    if (!d.ok) { this._flash("✖ Platz belegt – Zelle bleibt, wo sie war"); return; }
    this._setCell(d.id, { col: g.col, row: g.row, colSpan: g.colSpan, rowSpan: g.rowSpan });
  }

  private _onDragOver(e: DragEvent) {
    if (!e.dataTransfer?.types.includes(ENTITY_MIME)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    const s = this._slotFromEvent(e);
    if (s && (s.col !== this._dropSlot?.col || s.row !== this._dropSlot?.row)) this._dropSlot = s;
  }

  private _onDrop(e: DragEvent) {
    const id = e.dataTransfer?.getData(ENTITY_MIME);
    const s = this._slotFromEvent(e);
    this._dropSlot = null;
    if (!id) return;
    e.preventDefault();
    this._dropEntity(id, s);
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
        <section class="canvas">${this._mode === "vorschau" ? this._preview() : this._grid()}</section>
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
        <h1>Layout-Studio</h1><span class="rev">Rev. ${REV} · E1b</span>
        ${ready ? html`
          <div class="spacer"></div>
          <select title="Gerät" @change=${(e: Event) => this._setProject({ profileId: (e.target as HTMLSelectElement).value, draftSaved: false })}>
            ${this._data!.profiles.map((p) => html`<option value=${p.id} ?selected=${p.id === this._profile.id}>${p.name} · ${p.width}×${p.height}</option>`)}
          </select>
          <div class="seg">
            ${([["bearbeiten", "Bearbeiten", "Zellen ziehen, Größe ändern, Entitäten ablegen"],
                ["bedienen", "Bedienen", "Karten sind echt bedienbar"],
                ["vorschau", "Vorschau", "Gespeicherter Entwurf als echtes Dashboard"]] as [Mode, string, string][])
              .map(([k, l, t]) => html`<button title=${t} class=${this._mode === k ? "on" : ""} @click=${() => (this._mode = k)}>${l}</button>`)}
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
    return html`
      <aside class="layers">
        <nav>
          <button class=${this._left === "ebenen" ? "on" : ""} @click=${() => (this._left = "ebenen")}>Ebenen</button>
          <button class=${this._left === "entitaeten" ? "on" : ""} @click=${() => (this._left = "entitaeten")}>Entitäten</button>
        </nav>
        <div class="pane">${this._left === "ebenen" ? this._paneLayers() : this._paneLibrary()}</div>
      </aside>
    `;
  }

  private _paneLayers() {
    const bad = overlapping(this._model.cells);
    return html`
      <ul>
        ${this._model.cells.map((c) => html`
          <li class="${c.id === this._selected ? "sel" : ""} ${bad.has(c.id) || this._tooTall(c) ? "bad" : ""}" @click=${() => this._select(c.id)}>
            <span>${c.name}</span><small>${c.col},${c.row} · ${c.colSpan}×${c.rowSpan}</small>
          </li>
          ${c.cards.map((k) => html`
            <li class="sub ${k.id === this._selCard && c.id === this._selected ? "sel" : ""}"
              @click=${() => this._select(c.id, k.id)}><span>↳ ${cardLabel(k, this.hass)}</span><small>${k.config.type}</small></li>`)}`)}
      </ul>
      <button @click=${this._addCell}>+ Leere Zelle</button>
      ${bad.size || this._model.cells.some((c) => this._tooTall(c)) ? html`<p class="warn">Rot = überlappt sich oder Inhalt zu hoch</p>` : nothing}
    `;
  }

  private _paneLibrary() {
    const hass = this.hass!;
    const all = entityList(hass);
    const list = entityList(hass, this._q, this._domain, this._area);
    const domains = [...new Set(all.map((e) => e.domain))].sort();
    const areas = Object.values(hass.areas ?? {}).sort((a, b) => a.name.localeCompare(b.name, "de"));
    const areaName = (id: string | null) => (id ? hass.areas?.[id]?.name ?? id : "");
    return html`
      <input type="search" placeholder="Suchen …" .value=${this._q}
        @input=${(e: Event) => (this._q = (e.target as HTMLInputElement).value)} />
      <div class="two">
        <select title="Raum" @change=${(e: Event) => (this._area = (e.target as HTMLSelectElement).value)}>
          <option value="" ?selected=${!this._area}>Alle Räume</option>
          ${areas.map((a) => html`<option value=${a.area_id} ?selected=${this._area === a.area_id}>${a.name}</option>`)}
          <option value="_none" ?selected=${this._area === "_none"}>Ohne Raum</option>
        </select>
        <select title="Domain" @change=${(e: Event) => (this._domain = (e.target as HTMLSelectElement).value)}>
          <option value="" ?selected=${!this._domain}>Alle Typen</option>
          ${domains.map((d) => html`<option value=${d} ?selected=${this._domain === d}>${d}</option>`)}
        </select>
      </div>
      <p class="hint">${list.length} von ${all.length} · auf die Leinwand ziehen oder ＋ (→ ausgewählte Zelle)</p>
      <ul class="lib">
        ${list.slice(0, LIST_MAX).map((it) => html`
          <li draggable="true" title=${it.id}
            @dragstart=${(e: DragEvent) => { e.dataTransfer?.setData(ENTITY_MIME, it.id); e.dataTransfer?.setData("text/plain", it.id); if (e.dataTransfer) e.dataTransfer.effectAllowed = "copy"; }}
            @dragend=${() => (this._dropSlot = null)}>
            <span><b>${it.name}</b><small>${it.id}${it.areaId ? ` · ${areaName(it.areaId)}` : ""}</small></span>
            <button class="small" title="Hinzufügen" @click=${() => this._dropEntity(it.id, null)}>＋</button>
          </li>`)}
      </ul>
      ${list.length > LIST_MAX ? html`<p class="hint">Nur die ersten ${LIST_MAX} – Suche eingrenzen.</p>` : nothing}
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
    const edit = this._mode === "bearbeiten";
    const d = this._drag;
    const bg = [];
    for (let r = 1; r <= m.rows; r++) for (let c = 1; c <= m.cols; c++) {
      const hot = this._dropSlot?.col === c && this._dropSlot?.row === r;
      bg.push(html`<div class="slot ${hot ? "hot" : ""}" style="grid-column:${c};grid-row:${r}"></div>`);
    }
    const pos = (c: Cell) => `grid-column:${c.col} / span ${c.colSpan};grid-row:${c.row} / span ${c.rowSpan}`;
    return this._deviceBox(html`
      ${m.kiosk ? nothing : html`<div class="fake-header" style="height:${HEADER_HEIGHT}px">HA-Kopfzeile</div>`}
      <div class="grid ${edit ? "edit" : "use"}"
        style="grid-template-columns:repeat(${m.cols},minmax(0,1fr));grid-template-rows:repeat(${m.rows},${rh}px);gap:${m.gap}px;padding:${m.padding}px"
        @dragover=${this._onDragOver} @drop=${this._onDrop}
        @dragleave=${(e: DragEvent) => { if (e.target === e.currentTarget) this._dropSlot = null; }}>
        ${bg}
        ${repeat(m.cells, (c) => c.id, (c) => {
          const sel = c.id === this._selected;
          const dragging = d?.id === c.id;
          return html`
            <div class="cell ${c.cards.length ? "live" : "ph"} ${sel ? "sel" : ""} ${bad.has(c.id) || this._tooTall(c) ? "bad" : ""} ${dragging ? "dragging" : ""}"
              style=${pos(c)} @click=${() => { if (!edit) this._select(c.id, this._selected === c.id ? this._selCard : null); }}>
              ${c.cards.length
                ? (this._cardsReady
                    ? html`<ls-card .hass=${this.hass} .config=${cellCard(c)}
                        @ls-size=${(e: CustomEvent) => this._onSize(c.id, e.detail.height)}></ls-card>`
                    : html`<div class="loading">Karten laden …</div>`)
                : html`<span class="label">${c.name}</span>`}
              ${edit ? html`
                <div class="overlay" title=${`${c.name} – ziehen zum Verschieben`}
                  @pointerdown=${(e: PointerEvent) => this._dragStart(e, c, "move")}
                  @pointermove=${this._dragMove} @pointerup=${this._dragEnd} @pointercancel=${this._dragEnd}>
                  ${c.cards.length ? html`<span class="tag">${c.name}${c.cards.length > 1 ? ` · ${c.cards.length}` : ""}</span>` : nothing}
                  ${this._tooTall(c) ? html`<span class="over" title="Inhalt ragt über die Zelle – Zelle auswählen → „Höhe anpassen“">⚠ zu hoch</span>` : nothing}
                  <div class="handle" title="Größe ändern"
                    @pointerdown=${(e: PointerEvent) => this._dragStart(e, c, "resize")}
                    @pointermove=${this._dragMove} @pointerup=${this._dragEnd} @pointercancel=${this._dragEnd}></div>
                </div>` : nothing}
            </div>`;
        })}
        ${d ? html`<div class="ghost ${d.ok ? "" : "no"}" style=${pos(d.ghost)}></div>` : nothing}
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
    if (!c) return html`<p class="hint">Zelle auf der Leinwand oder in den Ebenen anklicken – oder eine Entität aus der Bibliothek auf die Leinwand ziehen.</p>`;
    const m = this._model;
    const card = c.cards.find((k) => k.id === this._selCard);
    return html`
      <label>Name<input .value=${c.name}
        @change=${(e: Event) => this._setCell(c.id, { name: (e.target as HTMLInputElement).value || "Zelle" })} /></label>
      <div class="two">
        ${this._num("Spalte", c.col, 1, m.cols, (col) => this._setCell(c.id, { col }))}
        ${this._num("Zeile", c.row, 1, m.rows, (row) => this._setCell(c.id, { row }))}
        ${this._num("Breite", c.colSpan, 1, m.cols, (colSpan) => this._setCell(c.id, { colSpan }))}
        ${this._num("Höhe", c.rowSpan, 1, m.rows, (rowSpan) => this._setCell(c.id, { rowSpan }))}
      </div>

      ${c.cards.length ? html`
        <div class="row">
          <button class="small" @click=${() => this._fit(c.id)}
            title="Zellhöhe auf den Inhalt setzen (wächst oder schrumpft)">Höhe anpassen</button>
          ${this._tooTall(c) ? html`<span class="hint err">Inhalt ist höher als die Zelle</span>` : nothing}
        </div>` : nothing}

      <h3>Karten ${c.cards.length > 1 ? html`<small class="hint">(Stapel, oben → unten)</small>` : nothing}</h3>
      ${c.cards.length === 0 ? html`<p class="hint">Leer = Platzhalter. Entität aus der Bibliothek hierher ziehen oder dort ＋ tippen.</p>` : nothing}
      <ul class="cards">
        ${c.cards.map((k, i) => html`
          <li class=${k.id === this._selCard ? "sel" : ""} @click=${() => { this._selCard = k.id; this._syncYaml(); }}>
            <span>${cardLabel(k, this.hass)}<small>${k.config.type}</small></span>
            <span class="row">
              <button class="small" ?disabled=${i === 0} title="Nach oben" @click=${(e: Event) => { e.stopPropagation(); this._moveCard(c.id, k.id, -1); }}>↑</button>
              <button class="small" ?disabled=${i === c.cards.length - 1} title="Nach unten" @click=${(e: Event) => { e.stopPropagation(); this._moveCard(c.id, k.id, 1); }}>↓</button>
              <button class="small danger" title="Karte entfernen" @click=${(e: Event) => { e.stopPropagation(); this._removeCard(c.id, k.id); }}>✕</button>
            </span>
          </li>`)}
      </ul>
      ${card ? this._cardEditor(c, card) : nothing}

      <button class="danger" @click=${() => (this._confirmDel || c.cards.length === 0 ? this._deleteCell(c.id) : (this._confirmDel = true))}>
        ${this._confirmDel ? `Wirklich löschen (${c.cards.length} Karte${c.cards.length === 1 ? "" : "n"})?` : "Zelle löschen"}
      </button>
    `;
  }

  private _cardEditor(c: Cell, card: CardConf) {
    const type = card.config.type;
    const known = CARD_TYPES.find((t) => t.type === type);
    const states = this.hass?.states ?? {};
    const entity = typeof card.config.entity === "string" ? card.config.entity : "";
    return html`
      <div class="editor">
        <div class="two">
          <label>Kartentyp
            <select @change=${(e: Event) => this._updateCard(c.id, switchType(card, (e.target as HTMLSelectElement).value))}>
              ${known ? nothing : html`<option selected value=${type}>${type} (eigener)</option>`}
              ${CARD_TYPES.map((t) => {
                const fits = typeFits(t.type, entity);
                return html`<option value=${t.type} ?selected=${t.type === type} ?disabled=${!fits && t.type !== type}>
                  ${t.label}${fits ? "" : ` – braucht ${t.domains!.join("/")}`}</option>`;
              })}
            </select>
          </label>
          ${known?.entity || entity ? html`
            <label>Entität
              <input list="ls-entities" .value=${entity}
                @change=${(e: Event) => {
                  const v = (e.target as HTMLInputElement).value.trim();
                  if (v && !this.hass?.states?.[v]) { this._flash(`✖ Entität „${v}“ gibt es nicht`); this.requestUpdate(); return; }
                  this._updateCard(c.id, { ...card, config: { ...card.config, entity: v } });
                }} />
            </label>` : nothing}
        </div>
        ${typeFits(type, entity) ? nothing : html`<p class="hint err">✖ „${known?.label ?? type}“ funktioniert nur mit ${known?.domains?.join(" / ")}-Entitäten – „${entity}“ ist ${entity.split(".")[0]}. Anderen Kartentyp wählen.</p>`}
        <datalist id="ls-entities">${guard([Object.keys(states).length], () =>
          Object.keys(states).sort().map((id) => html`<option value=${id}></option>`))}</datalist>
        <label>YAML (für alles, was oben fehlt – auch HACS-Karten)
          <textarea rows="8" spellcheck="false" .value=${this._yaml}
            @input=${(e: Event) => { this._yaml = (e.target as HTMLTextAreaElement).value; this._yamlErr = ""; }}></textarea>
        </label>
        ${this._yamlErr ? html`<p class="hint err">✖ ${this._yamlErr}</p>` : nothing}
        <div class="row end">
          <button class="small" @click=${() => this._syncYaml()}>Zurücksetzen</button>
          <button class="small primary" @click=${() => this._applyYaml(c.id, card)}>YAML übernehmen</button>
        </div>
      </div>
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
    .layers { border-right: 1px solid var(--divider-color); display: flex; flex-direction: column; padding: 0; }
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
    .slot.hot { background: rgba(3, 169, 244, .25); border-color: rgba(3, 169, 244, .9); }
    .cell { z-index: 1; position: relative; border-radius: 12px; min-width: 0; min-height: 0; }
    .cell.ph { background: rgba(3, 169, 244, .18); border: 2px solid rgba(3, 169, 244, .5); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; overflow: hidden; text-align: center; }
    .cell.live { overflow: hidden; }
    .cell.live > ls-card { height: 100%; }
    .cell .loading { opacity: .6; font-size: 13px; padding: 8px; color: #fff; }
    .use .cell { cursor: default; }
    .edit .cell.live > ls-card { pointer-events: none; }
    .overlay { position: absolute; inset: 0; border-radius: 12px; cursor: grab; touch-action: none; z-index: 2; }
    .edit .cell.live .overlay { outline: 1px dashed rgba(255, 255, 255, .25); outline-offset: -1px; }
    .cell.sel .overlay { outline: 2px solid #fff !important; outline-offset: -2px; }
    .cell.sel.ph { background: rgba(3, 169, 244, .35); }
    .cell.bad .overlay, .cell.bad.ph { outline: 2px solid var(--error-color, #db4437) !important; }
    .cell.dragging { opacity: .4; }
    .tag { position: absolute; top: 4px; left: 4px; font-size: 11px; padding: 1px 6px; border-radius: 6px; background: rgba(0, 0, 0, .55); color: #fff; pointer-events: none; }
    .tag { opacity: 0; transition: opacity .15s; }
    .cell:hover .tag, .cell.sel .tag { opacity: 1; }
    .handle { position: absolute; right: 0; bottom: 0; width: 22px; height: 22px; cursor: nwse-resize; touch-action: none;
      background: linear-gradient(135deg, transparent 50%, rgba(255, 255, 255, .7) 50%); border-bottom-right-radius: 12px; opacity: 0; }
    .cell:hover .handle, .cell.sel .handle { opacity: 1; }
    .over { position: absolute; bottom: 4px; left: 4px; font-size: 11px; padding: 1px 6px; border-radius: 6px; background: var(--error-color, #db4437); color: #fff; pointer-events: none; }
    .ghost { z-index: 3; border-radius: 12px; border: 2px dashed #fff; background: rgba(3, 169, 244, .25); pointer-events: none; }
    .ghost.no { border-color: var(--error-color, #db4437); background: rgba(219, 68, 55, .3); }
    li.sub { padding-left: 18px; font-size: 13px; }
    .lib li { cursor: grab; align-items: center; }
    .lib li b { font-weight: 500; display: block; }
    .lib li > span { min-width: 0; overflow: hidden; }
    .lib small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    ul.cards li { align-items: center; border: 1px solid var(--divider-color); margin-bottom: 4px; }
    ul.cards small { opacity: .6; display: block; }
    .editor { display: grid; gap: 8px; padding: 8px; border-radius: 10px; background: var(--secondary-background-color); }
    textarea { font: 12px/1.4 ui-monospace, Menlo, Consolas, monospace; padding: 8px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--primary-background-color); color: inherit; resize: vertical; }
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
