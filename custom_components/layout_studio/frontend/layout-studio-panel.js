/*
 * Layout-Studio – Panel
 * Rev. 3 · E0 Spike (Machbarkeitstests, Wegwerf-Code erlaubt)
 *
 * Changelog
 *   Rev. 3  Aufräumen: „schon registriert“ ist Info statt Warnung, Kiosk-Prüfung über
 *           Ressourcenliste, keine doppelten Protokollzeilen mehr.
 *   Rev. 2  Fix: Karten-Helfer fehlten beim direkten Öffnen → Lovelace selbst nachladen
 *           + Fallback-Erzeugung; Ressourcen parallel mit Timeout und ohne Doppel-Laden
 *           (card-mod-Warnung); Menü-Knopf; iframe erst wenn Entwurf existiert.
 *   Rev. 1  Spike: Umgebung/Messen, Fremd-Karten rendern + Bearbeiten-Overlay,
 *           Entwurfs-Dashboard per WebSocket anlegen/speichern,
 *           Vorschau skaliert vs. iframe in Gerätegröße, Kiosk-Test.
 */

const REV = 3;

const withTimeout = (p, ms, what = "Timeout") =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what)), ms))]);
const DRAFT_URL = "layout-studio-draft";
const DRAFT_VIEW = "spike";

const PROFILES = {
  fire: { name: "Fire HD 8 hochkant (Schätzung)", w: 600, h: 960 },
  a22: { name: "Samsung A22 hochkant (Schätzung)", w: 360, h: 800 },
  custom: { name: "Eigene Maße", w: 800, h: 1280 },
};

class LayoutStudioPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._started = false;
    this._cards = []; // alle erzeugten Karten-Elemente (bekommen hass)
    this._log = [];
    this._profile = "fire";
    this._zoom = 0.5;
    this._editMode = true;
    this._kioskInIframe = true;
    this._entity = null;
  }

  set hass(hass) {
    this._hass = hass;
    for (const c of this._cards) {
      try { c.hass = hass; } catch (e) { /* ignorieren */ }
    }
    const m = this.shadowRoot.querySelector("ha-menu-button");
    if (m) m.hass = hass;
    if (!this._started) {
      this._started = true;
      this._start();
    }
  }

  set panel(p) { this._panelCfg = p; }
  set narrow(n) {
    this._narrow = n;
    const m = this.shadowRoot.querySelector("ha-menu-button");
    if (m) m.narrow = n;
  }
  set route(r) { this._route = r; }

  /* ---------- Start ---------- */

  async _start() {
    const lights = Object.keys(this._hass.states).filter((e) => e.startsWith("light.") || e.startsWith("switch."));
    this._entity = lights.find((e) => e.startsWith("light.")) || lights[0] || null;
    this._entityOptions = lights.sort();
    this._renderShell();
    this._renderMeasure();
    this.log("info", `Layout-Studio Rev. ${REV} gestartet · HA ${this._hass.config.version}`);
    await this._ensureLovelace();
    await this._loadResources();
    this._checkHelpers();
    this._draftExists = await this._checkDraft();
    await this._renderCardsTest();
    await this._renderPreview();
  }

  /* ---------- Lovelace-Grundlagen nachladen ---------- */
  // loadCardHelpers + Standardkarten gibt's erst, wenn einmal ein Dashboard geladen wurde.
  // Öffnet man das Studio direkt, laden wir den Lovelace-Teil des Frontends selbst.

  async _ensureLovelace() {
    if (typeof window.loadCardHelpers === "function") {
      this.log("ok", "Karten-Helfer schon da");
      return;
    }
    try {
      await withTimeout(customElements.whenDefined("partial-panel-resolver"), 3000);
      const ppr = document.createElement("partial-panel-resolver");
      const routes = ppr._getRoutes([{ component_name: "lovelace", url_path: "a" }]);
      await withTimeout(routes.routes.a.load(), 8000, "Lovelace lädt nicht");
      await withTimeout(customElements.whenDefined("hui-view"), 5000, "hui-view fehlt");
    } catch (e) {
      this.log("warn", `Lovelace nachladen: ${e.message || e}`);
    }
    this.log(typeof window.loadCardHelpers === "function" ? "ok" : "warn",
      `Karten-Helfer ${typeof window.loadCardHelpers === "function" ? "nachgeladen" : "fehlen – nutze Fallback"}`);
  }

  async _checkDraft() {
    try {
      const list = await this._hass.callWS({ type: "lovelace/dashboards/list" });
      return list.some((d) => d.url_path === DRAFT_URL);
    } catch (e) {
      return false;
    }
  }

  /* ---------- Log ---------- */

  log(level, msg) {
    const icon = { ok: "✔", fail: "✖", info: "•", warn: "!" }[level] || "•";
    this._log.push(`${icon} ${msg}`);
    const el = this.shadowRoot.getElementById("log");
    if (el) el.textContent = this._log.join("\n");
  }

  /* ---------- Ressourcen (HACS-Karten) laden ---------- */
  // Custom Cards werden normalerweise erst geladen, wenn ein Dashboard geöffnet wird.
  // Öffnet man direkt das Studio, fehlen sie – darum laden wir sie selbst nach.

  _alreadyLoaded(url) {
    let path;
    try { path = new URL(url, location.origin).pathname; } catch (e) { return false; }
    const seen = [
      ...[...document.querySelectorAll("script[src], link[href]")].map((e) => e.src || e.href),
      ...performance.getEntriesByType("resource").map((e) => e.name),
    ];
    return seen.some((u) => { try { return new URL(u).pathname === path; } catch (e) { return false; } });
  }

  _loadOne(r) {
    if (r.type === "module") return import(r.url);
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

  async _loadResources() {
    let res = [];
    try {
      res = await this._hass.callWS({ type: "lovelace/resources" });
    } catch (e) {
      this.log("fail", `Ressourcenliste nicht lesbar: ${e.message || e}`);
      return;
    }
    const todo = res.filter((r) => !this._alreadyLoaded(r.url));
    const skipped = res.length - todo.length;
    // parallel, jede Datei max. 8 s – eine hängende Ressource blockiert nicht mehr alles
    const results = await Promise.allSettled(todo.map((r) => withTimeout(this._loadOne(r), 8000)));
    let fail = 0, dup = 0;
    results.forEach((x, i) => {
      if (x.status === "rejected") {
        if (/already been used/.test(x.reason?.message || "")) { dup++; return; }
        fail++;
        this.log("warn", `Ressource fehlgeschlagen: ${todo[i].url} (${x.reason?.message || x.reason})`);
      }
    });
    this.log(fail ? "warn" : "ok",
      `Ressourcen: ${todo.length - fail - dup} nachgeladen, ${skipped + dup} waren schon registriert, ${fail} Fehler`);
    this._resources = res;
  }

  _checkHelpers() {
    const tags = {
      "card-mod": "card-mod",
      "mushroom-entity-card": "Mushroom",
      "bubble-card": "Bubble Card",
      "button-card": "button-card",
      "grid-layout": "layout-card (grid-layout)",
    };
    for (const [tag, name] of Object.entries(tags)) {
      const found = !!customElements.get(tag);
      this.log(found ? "ok" : "warn", `${name}: ${found ? "verfügbar" : "nicht gefunden (Element " + tag + ")"}`);
    }
    // kiosk-mode legt kein eigenes Element an → in der Ressourcenliste suchen
    const kiosk = (this._resources || []).some((r) => /kiosk-mode/i.test(r.url));
    this.log(kiosk ? "ok" : "warn", `Kiosk Mode: ${kiosk ? "als Ressource eingebunden" : "nicht in den Ressourcen gefunden"}`);
  }

  /* ---------- Karten-Konfigurationen für den Test ---------- */

  _testCards() {
    const e = this._entity;
    return [
      {
        label: "Tile + card-mod (Glas)",
        config: {
          type: "tile", entity: e,
          card_mod: {
            style: "ha-card { border-radius: 22px !important; background: rgba(255,255,255,.08) !important; border: 1px solid rgba(255,255,255,.18) !important; }",
          },
        },
        checkCardMod: true,
      },
      { label: "Mushroom", config: { type: "custom:mushroom-entity-card", entity: e, tap_action: { action: "toggle" } } },
      { label: "Bubble Card", config: { type: "custom:bubble-card", card_type: "button", button_type: "switch", entity: e } },
      { label: "button-card", config: { type: "custom:button-card", entity: e, show_state: true } },
    ];
  }

  async _createCard(config) {
    let el;
    if (typeof window.loadCardHelpers === "function") {
      const helpers = await window.loadCardHelpers();
      el = helpers.createCardElement(config);
    } else {
      // Fallback: Element direkt erzeugen (custom:xyz → <xyz>, tile → <hui-tile-card>)
      const tag = config.type.startsWith("custom:") ? config.type.slice(7) : `hui-${config.type}-card`;
      await withTimeout(customElements.whenDefined(tag), 5000, `<${tag}> nicht definiert`);
      el = document.createElement(tag);
      el.setConfig(config);
    }
    el.hass = this._hass;
    this._cards.push(el);
    // Ist die Karte noch nicht definiert, meldet HA später „ll-rebuild“ → neu erzeugen
    el.addEventListener("ll-rebuild", async (ev) => {
      ev.stopPropagation();
      const fresh = await this._createCard(config);
      el.replaceWith(fresh);
    }, { once: true });
    return el;
  }

  /* ---------- Test 1: Fremd-Karten ---------- */

  async _renderCardsTest() {
    const gen = (this._gen = (this._gen || 0) + 1);
    const box = this.shadowRoot.getElementById("cards");
    box.innerHTML = "";
    if (!this._entity) {
      box.textContent = "Keine light./switch.-Entität gefunden.";
      return;
    }
    const defs = this._testCards();
    for (const d of defs) {
      const cell = document.createElement("div");
      cell.className = "cell";
      const title = document.createElement("div");
      title.className = "cell-title";
      title.textContent = d.label;
      const slot = document.createElement("div");
      slot.className = "slot";
      const overlay = document.createElement("div");
      overlay.className = "overlay";
      overlay.addEventListener("pointerdown", () => {
        this.log("ok", `Bearbeiten-Modus: Klick auf „${d.label}“ abgefangen – Licht bleibt unverändert`);
      });
      const status = document.createElement("div");
      status.className = "status";
      status.textContent = "prüfe …";
      cell.append(title, slot, overlay, status);
      box.appendChild(cell);

      try {
        const card = await this._createCard(d.config);
        slot.appendChild(card);
      } catch (e) {
        status.textContent = `✖ ${e.message || e}`;
        this.log("fail", `${d.label}: ${e.message || e}`);
        continue;
      }
      setTimeout(() => { if (gen === this._gen) this._checkCell(d, slot, status); }, 2500);
    }
    this._applyEditMode();
  }

  _checkCell(d, slot, status) {
    const card = slot.firstElementChild;
    if (!card) { status.textContent = "✖ leer"; return; }
    const isError = card.localName === "hui-error-card" || !!card.shadowRoot?.querySelector("hui-error-card");
    const h = card.getBoundingClientRect().height;
    let ok = !isError && h > 10;
    let extra = "";
    if (ok && d.checkCardMod) {
      const haCard = card.shadowRoot?.querySelector("ha-card");
      const radius = haCard ? getComputedStyle(haCard).borderTopLeftRadius : "";
      const modOk = radius === "22px";
      extra = modOk ? " · card-mod wirkt" : ` · card-mod NICHT sichtbar (Radius ${radius || "?"})`;
      this.log(modOk ? "ok" : "warn", `card-mod im Panel: ${modOk ? "wirkt" : "wirkt nicht"}`);
    }
    status.textContent = ok ? `✔ gerendert (${Math.round(h)} px)${extra}` : `✖ nicht gerendert (${card.localName})`;
    this.log(ok ? "ok" : "fail", `${d.label}: ${ok ? "rendert" : "rendert nicht"}`);
  }

  _applyEditMode() {
    this.shadowRoot.querySelectorAll(".overlay").forEach((o) => {
      o.style.display = this._editMode ? "block" : "none";
    });
  }

  /* ---------- Test 2: Entwurf speichern ---------- */

  _draftConfig() {
    const cards = this._testCards().map((d, i) => ({
      ...d.config,
      view_layout: { "grid-column": `${(i % 2) + 1}`, "grid-row": `${Math.floor(i / 2) + 1}` },
    }));
    return {
      kiosk_mode: { hide_header: true, hide_sidebar: true },
      views: [{
        title: "Spike",
        path: DRAFT_VIEW,
        type: "custom:grid-layout",
        layout: { "grid-template-columns": "1fr 1fr", "grid-gap": "12px", margin: "12px" },
        cards,
      }],
    };
  }

  async _saveDraft() {
    try {
      const list = await this._hass.callWS({ type: "lovelace/dashboards/list" });
      if (!list.some((d) => d.url_path === DRAFT_URL)) {
        await this._hass.callWS({
          type: "lovelace/dashboards/create",
          url_path: DRAFT_URL,
          title: "Layout-Studio Entwurf",
          icon: "mdi:pencil-ruler",
          show_in_sidebar: false,
          require_admin: true,
        });
        this.log("ok", `Verstecktes Dashboard „${DRAFT_URL}“ angelegt`);
      } else {
        this.log("info", `Dashboard „${DRAFT_URL}“ existiert schon`);
      }
      await this._hass.callWS({ type: "lovelace/config/save", url_path: DRAFT_URL, config: this._draftConfig() });
      this._draftExists = true;
      this.log("ok", "Entwurf gespeichert (grid-layout + Kiosk-Einstellung)");
      // Gegenprobe: wieder einlesen
      const back = await this._hass.callWS({ type: "lovelace/config", url_path: DRAFT_URL });
      const n = back?.views?.[0]?.cards?.length || 0;
      this.log(n === 4 ? "ok" : "fail", `Gegenprobe: ${n} Karten zurückgelesen`);
      this._reloadIframe();
    } catch (e) {
      this.log("fail", `Speichern fehlgeschlagen: ${e.message || e.code || e}`);
    }
  }

  /* ---------- Test 3: Vorschau & Skalierung ---------- */

  _size() {
    const p = PROFILES[this._profile];
    if (this._profile === "custom") {
      const w = parseInt(this.shadowRoot.getElementById("cw").value, 10) || p.w;
      const h = parseInt(this.shadowRoot.getElementById("ch").value, 10) || p.h;
      return { w, h };
    }
    return { w: p.w, h: p.h };
  }

  async _renderPreview() {
    const { w, h } = this._size();
    const z = this._zoom;

    // A) Karten direkt im Panel, skaliert per transform
    const outerA = this.shadowRoot.getElementById("scaled");
    outerA.innerHTML = "";
    outerA.style.width = `${w * z}px`;
    outerA.style.height = `${h * z}px`;
    const device = document.createElement("div");
    device.className = "device";
    device.style.width = `${w}px`;
    device.style.height = `${h}px`;
    device.style.transform = `scale(${z})`;
    outerA.appendChild(device);
    if (this._entity) {
      for (const d of this._testCards()) {
        const wrap = document.createElement("div");
        try {
          wrap.appendChild(await this._createCard(d.config));
        } catch (e) {
          wrap.textContent = `✖ ${d.label}`;
        }
        device.appendChild(wrap);
      }
    }

    // B) Echtes Dashboard im iframe in exakter Gerätegröße
    const outerB = this.shadowRoot.getElementById("framebox");
    outerB.style.width = `${w * z}px`;
    outerB.style.height = `${h * z}px`;
    const frame = this.shadowRoot.getElementById("frame");
    frame.style.width = `${w}px`;
    frame.style.height = `${h}px`;
    frame.style.transform = `scale(${z})`;
    this._reloadIframe();
  }

  _reloadIframe() {
    const frame = this.shadowRoot.getElementById("frame");
    if (!this._draftExists) {
      frame.removeAttribute("src");
      return;
    }
    const q = this._kioskInIframe ? "" : "?disable_km";
    frame.src = `/${DRAFT_URL}/${DRAFT_VIEW}${q}`;
  }

  /* ---------- Messen ---------- */

  _renderMeasure() {
    const el = this.shadowRoot.getElementById("measure");
    const upd = () => {
      el.textContent =
        `Dieses Fenster: ${window.innerWidth} × ${window.innerHeight} CSS-px · ` +
        `Pixeldichte ${window.devicePixelRatio} · Bildschirm ${screen.width} × ${screen.height}`;
    };
    upd();
    window.addEventListener("resize", upd);
  }

  /* ---------- Oberfläche ---------- */

  _renderShell() {
    const opts = (this._entityOptions || [])
      .map((e) => `<option value="${e}" ${e === this._entity ? "selected" : ""}>${e}</option>`).join("");
    const profs = Object.entries(PROFILES)
      .map(([k, p]) => `<option value="${k}" ${k === this._profile ? "selected" : ""}>${p.name}</option>`).join("");

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; height:100%; overflow:auto; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif); }
        header { display:flex; align-items:center; gap:12px; padding:8px 20px 8px 8px; background: var(--app-header-background-color, #1c1c1c); color: var(--app-header-text-color, #fff); position: sticky; top:0; z-index:5; }
        header h1 { font-size:20px; margin:0; font-weight:500; }
        header .rev { opacity:.6; font-size:12px; }
        main { padding:20px; display:grid; gap:20px; max-width:1400px; }
        section { background: var(--card-background-color); border-radius:16px; padding:16px; box-shadow: var(--ha-card-box-shadow, none); border:1px solid var(--divider-color); }
        h2 { font-size:16px; margin:0 0 4px; }
        p.hint { margin:0 0 12px; opacity:.7; font-size:13px; }
        .row { display:flex; flex-wrap:wrap; gap:12px; align-items:center; margin-bottom:12px; }
        select, input, button { font: inherit; padding:6px 10px; border-radius:8px; border:1px solid var(--divider-color); background: var(--secondary-background-color); color: inherit; }
        button { cursor:pointer; background: var(--primary-color); color: var(--text-primary-color, #fff); border:none; }
        #cards { display:grid; grid-template-columns: repeat(auto-fill, minmax(220px,1fr)); gap:12px; }
        .cell { position:relative; border:1px dashed var(--divider-color); border-radius:12px; padding:8px; }
        .cell-title { font-size:12px; opacity:.7; margin-bottom:6px; }
        .overlay { position:absolute; inset:24px 0 24px 0; cursor:move; background: rgba(3,169,244,.06); border-radius:10px; }
        .status { font-size:12px; margin-top:6px; }
        .previews { display:flex; gap:24px; flex-wrap:wrap; align-items:flex-start; }
        .pv-title { font-size:12px; opacity:.7; margin-bottom:6px; }
        #scaled, #framebox { position:relative; overflow:hidden; border-radius:12px; border:2px solid var(--divider-color); background:#111; }
        .device { transform-origin: top left; display:grid; grid-template-columns:1fr 1fr; gap:12px; padding:12px; box-sizing:border-box; align-content:start; }
        #frame { border:0; transform-origin: top left; background:#111; }
        #log { white-space:pre-wrap; font-family: monospace; font-size:12px; max-height:260px; overflow:auto; background: var(--secondary-background-color); padding:10px; border-radius:8px; margin:0; }
        #measure { font-family: monospace; font-size:13px; }
        ol { margin:0; padding-left:20px; font-size:14px; line-height:1.6; }
      </style>
      <header>
        <ha-menu-button></ha-menu-button>
        <h1>Layout-Studio</h1><span class="rev">Rev. ${REV} · Spike E0</span>
      </header>
      <main>
        <section>
          <h2>Was du testen sollst</h2>
          <ol>
            <li>Test 1: Zeigen alle 4 Karten echte Inhalte (✔)? Und wirkt card-mod (runde Ecken, Glas)?</li>
            <li>Test 1: Bearbeiten-Modus an → auf eine Karte tippen: Licht darf sich NICHT schalten.</li>
            <li>Test 2: „Entwurf speichern“ → im Protokoll zweimal ✔ (angelegt/gespeichert + Gegenprobe).</li>
            <li>Test 3: Sieht die iframe-Vorschau rechts aus wie dein Gerät? Kopf-/Seitenleiste dort ausgeblendet (Kiosk an), hier im Studio aber noch da?</li>
            <li>Messen: Dieses Panel einmal auf dem Fire-Tablet öffnen und die Zahlen notieren.</li>
          </ol>
        </section>

        <section>
          <h2>Messen</h2>
          <p class="hint">Auf dem Zielgerät öffnen – das sind die echten Maße, mit denen die Dashboards rechnen.</p>
          <div id="measure"></div>
        </section>

        <section>
          <h2>Test 1 – Fremd-Karten im Panel</h2>
          <p class="hint">Vier echte Karten mit derselben Entität. Das blaue Feld darüber ist das Bearbeiten-Overlay.</p>
          <div class="row">
            <label>Entität <select id="entity">${opts}</select></label>
            <label><input type="checkbox" id="edit" ${this._editMode ? "checked" : ""}> Bearbeiten-Modus</label>
          </div>
          <div id="cards"></div>
        </section>

        <section>
          <h2>Test 2 – Entwurf speichern</h2>
          <p class="hint">Legt das versteckte Dashboard „${DRAFT_URL}“ an (nicht in der Seitenleiste, nur Admins) und schreibt die 4 Karten als layout-card-Raster hinein – inkl. Kiosk-Einstellung.</p>
          <button id="save">Entwurf speichern</button>
        </section>

        <section>
          <h2>Test 3 – Vorschau & Skalierung</h2>
          <p class="hint">Links: Karten nur verkleinert. Rechts: das echte Entwurfs-Dashboard in exakter Gerätegröße. Erst Test 2 ausführen.</p>
          <div class="row">
            <label>Gerät <select id="profile">${profs}</select></label>
            <label>B <input id="cw" type="number" value="800" style="width:80px"></label>
            <label>H <input id="ch" type="number" value="1280" style="width:80px"></label>
            <label>Zoom <input id="zoom" type="range" min="0.25" max="1" step="0.05" value="${this._zoom}"></label>
            <label><input type="checkbox" id="kiosk" ${this._kioskInIframe ? "checked" : ""}> Kiosk im iframe aktiv</label>
            <button id="reload">Neu laden</button>
          </div>
          <div class="previews">
            <div><div class="pv-title">A) Skaliert im Panel</div><div id="scaled"></div></div>
            <div><div class="pv-title">B) Echtes Dashboard (iframe)</div><div id="framebox"><iframe id="frame"></iframe></div></div>
          </div>
        </section>

        <section>
          <h2>Protokoll</h2>
          <pre id="log"></pre>
        </section>
      </main>
    `;

    const menu = this.shadowRoot.querySelector("ha-menu-button");
    menu.hass = this._hass;
    menu.narrow = this._narrow;

    const $ = (id) => this.shadowRoot.getElementById(id);
    $("entity").addEventListener("change", (e) => { this._entity = e.target.value; this._resetCards(); });
    $("edit").addEventListener("change", (e) => { this._editMode = e.target.checked; this._applyEditMode(); });
    $("save").addEventListener("click", () => this._saveDraft());
    $("profile").addEventListener("change", (e) => { this._profile = e.target.value; this._resetPreview(); });
    $("cw").addEventListener("change", () => this._resetPreview());
    $("ch").addEventListener("change", () => this._resetPreview());
    $("zoom").addEventListener("input", (e) => { this._zoom = parseFloat(e.target.value); this._resetPreview(); });
    $("kiosk").addEventListener("change", (e) => { this._kioskInIframe = e.target.checked; this._reloadIframe(); });
    $("reload").addEventListener("click", () => this._resetPreview());
  }

  _resetCards() {
    this._cards = [];
    this._renderCardsTest();
    this._renderPreview();
  }

  _resetPreview() {
    // Karten der alten Vorschau aus der hass-Liste werfen
    const device = this.shadowRoot.querySelector(".device");
    if (device) {
      const old = new Set(device.querySelectorAll("*"));
      this._cards = this._cards.filter((c) => !old.has(c));
    }
    this._renderPreview();
  }
}

if (!customElements.get("layout-studio-panel")) {
  customElements.define("layout-studio-panel", LayoutStudioPanel);
}
