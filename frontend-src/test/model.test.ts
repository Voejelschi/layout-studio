import { test } from "node:test";
import assert from "node:assert/strict";
import { toLovelace, defaultProject, rowHeight, overlapping, clampCell, freeSpot, validUrlPath, slug } from "../src/model.ts";

const fire = { id: "f", name: "Fire", width: 600, height: 960 };

test("Serializer erzeugt grid-layout mit passenden Zeilen", () => {
  const p = defaultProject("f");
  const cfg: any = toLovelace(p, fire);
  const v = cfg.views[0];
  assert.equal(v.type, "custom:grid-layout");
  assert.equal(v.cards.length, 5);
  // 960 - 24 Rand - 5*12 Abstand = 876 / 6 = 146
  assert.equal(rowHeight(p.model, fire), 146);
  assert.equal(v.layout["grid-template-rows"], "repeat(6, 146px)");
  assert.equal(v.cards[0].view_layout["grid-column"], "1 / span 4");
  assert.deepEqual(cfg.kiosk_mode, { hide_header: true, hide_sidebar: true });
});

test("ohne Kiosk wird die Kopfzeile abgezogen und kein kiosk_mode geschrieben", () => {
  const p = defaultProject("f"); p.model.kiosk = false;
  assert.equal(rowHeight(p.model, fire), Math.floor((960 - 56 - 24 - 60) / 6));
  assert.equal((toLovelace(p, fire) as any).kiosk_mode, undefined);
});

test("Standardraster überlappt nicht, Überlappung wird erkannt", () => {
  const p = defaultProject("f");
  assert.equal(overlapping(p.model.cells).size, 0);
  const cells = [...p.model.cells, { id: "x", name: "x", col: 2, row: 2, colSpan: 1, rowSpan: 1 }];
  assert.ok(overlapping(cells).has("x"));
});

test("Zellen werden ins Raster gezwungen", () => {
  const m = defaultProject("f").model;
  const c = clampCell({ id: "a", name: "a", col: 9, row: 0, colSpan: 5, rowSpan: 99 }, m);
  assert.deepEqual([c.col, c.row, c.colSpan, c.rowSpan], [4, 1, 1, 6]);
});

test("freier Platz und URL-Prüfung", () => {
  const m = defaultProject("f").model;
  m.cells = m.cells.filter((c) => c.name !== "Klima");
  assert.deepEqual(freeSpot(m), { col: 3, row: 2 });
  assert.ok(validUrlPath("flur-tablet"));
  assert.ok(!validUrlPath("flur"));
  assert.ok(!validUrlPath("layout-studio-draft"));
  assert.equal(slug("Küche Wandtablet"), "kueche-wandtablet");
});

import { cellCard, canPlace, cellAt, pointToSlot, newCellAt, defaultCard, normalizeProject, switchType, entityList } from "../src/model.ts";

test("Zelle → Karte: leer = Platzhalter, 1 = Karte, mehrere = Stapel", () => {
  const c: any = { id: "c", name: "Licht", col: 1, row: 1, colSpan: 2, rowSpan: 1, cards: [] };
  assert.equal((cellCard(c) as any).type, "markdown");
  c.cards = [{ id: "a", config: { type: "tile", entity: "light.a" } }];
  assert.deepEqual(cellCard(c), { type: "tile", entity: "light.a" });
  c.cards.push({ id: "b", config: { type: "tile", entity: "light.b" } });
  const st: any = cellCard(c);
  assert.equal(st.type, "vertical-stack");
  assert.deepEqual(st.cards.map((k: any) => k.entity), ["light.a", "light.b"]);
  // Studio-IDs landen nie im Dashboard
  const p = defaultProject("f"); p.model.cells[0].cards = c.cards;
  assert.ok(!JSON.stringify(toLovelace(p, fire)).includes('"id"'));
  assert.equal((toLovelace(p, fire) as any).views[0].cards[0].view_layout["grid-column"], "1 / span 4");
});

test("Platz-Prüfung, Zelle finden, Pixel → Rasterplatz", () => {
  const m = defaultProject("f").model;
  assert.equal(cellAt(m, 3, 3)?.name, "Klima");
  assert.equal(cellAt(m, 4, 6)?.name, "Navigation");
  const free = { ...m.cells[1], col: 1, row: 2 };
  assert.ok(canPlace(m, free));                                   // an alter Stelle ok
  assert.ok(!canPlace(m, { ...free, col: 2 }));                    // ragt in Klima
  assert.ok(!canPlace(m, { ...free, col: 4 }));                    // ragt aus dem Raster
  // Fire 600 px: Spalte = (600-24-36)/4 = 135, Zeile 146, Abstand 12
  assert.deepEqual(pointToSlot(m, fire, 12 + 10, 12 + 10), { col: 1, row: 1 });
  assert.deepEqual(pointToSlot(m, fire, 12 + 147 + 10, 12 + 158 + 10), { col: 2, row: 2 });
  assert.deepEqual(pointToSlot(m, fire, 9999, -50), { col: 4, row: 1 });
});

test("Neue Zelle beim Ablegen: 2 breit wenn möglich, sonst 1, sonst keine", () => {
  const m = defaultProject("f").model;
  m.cells = m.cells.filter((c) => c.name !== "Klima");
  assert.equal(newCellAt(m, 3, 2, "x", defaultCard("light.x"))?.colSpan, 2);
  assert.equal(newCellAt(m, 4, 2, "x", defaultCard("light.x"))?.colSpan, 1);
  assert.equal(newCellAt(m, 1, 1, "x", defaultCard("light.x")), null);
  assert.deepEqual(defaultCard("light.x").config, { type: "tile", entity: "light.x" });
});

test("Alte Projekte bekommen leere Kartenlisten, Typwechsel behält die Entität", () => {
  const p: any = defaultProject("f");
  p.model.cells.forEach((c: any) => delete c.cards);
  p.model.cells[0].cards = [{ config: { type: "tile", entity: "light.a" } }, { id: "kaputt" }];
  const n = normalizeProject(p);
  assert.ok(n.model.cells.every((c) => Array.isArray(c.cards)));
  assert.equal(n.model.cells[0].cards.length, 1);
  assert.ok(n.model.cells[0].cards[0].id);
  const k = switchType({ id: "k", config: { type: "tile", entity: "light.a", features: [] } }, "light");
  assert.deepEqual(k.config, { type: "light", entity: "light.a" });
});

test("Bibliothek: Raum über Gerät, versteckte/Diagnose-Entitäten raus, Suche", () => {
  const hass: any = {
    states: {
      "light.kueche": { entity_id: "light.kueche", state: "on", attributes: { friendly_name: "Küche Decke" } },
      "light.flur": { entity_id: "light.flur", state: "off", attributes: { friendly_name: "Flur" } },
      "sensor.rssi": { entity_id: "sensor.rssi", state: "-60", attributes: {} },
      "switch.alt": { entity_id: "switch.alt", state: "off", attributes: {} },
    },
    entities: {
      "light.kueche": { entity_id: "light.kueche", device_id: "d1" },
      "sensor.rssi": { entity_id: "sensor.rssi", entity_category: "diagnostic" },
      "switch.alt": { entity_id: "switch.alt", hidden: true },
    },
    devices: { d1: { area_id: "kueche" } },
    areas: { kueche: { area_id: "kueche", name: "Küche" } },
  };
  assert.deepEqual(entityList(hass).map((e) => e.id), ["light.flur", "light.kueche"]);
  assert.deepEqual(entityList(hass, "", "", "kueche").map((e) => e.id), ["light.kueche"]);
  assert.deepEqual(entityList(hass, "", "", "_none").map((e) => e.id), ["light.flur"]);
  assert.deepEqual(entityList(hass, "küche").map((e) => e.id), ["light.kueche"]);
});

import { neededRows, cellHeight } from "../src/model.ts";

test("Zeilenbedarf aus Inhaltshöhe (Fire: Zeile 146, Abstand 12)", () => {
  const m = defaultProject("f").model;
  assert.equal(cellHeight(m, fire, 1), 146);
  assert.equal(cellHeight(m, fire, 2), 304);
  assert.equal(neededRows(m, fire, 0), 1);
  assert.equal(neededRows(m, fire, 146), 1);
  assert.equal(neededRows(m, fire, 147), 2);
  assert.equal(neededRows(m, fire, 304), 2);
  assert.equal(neededRows(m, fire, 305), 3);
});

import { typeFits } from "../src/model.ts";

test("Kartentyp passt zur Entität", () => {
  assert.ok(!typeFits("thermostat", "sensor.klima_sensor_1_temperatur"));
  assert.ok(typeFits("thermostat", "climate.wohnen"));
  assert.ok(typeFits("gauge", "sensor.temp"));
  assert.ok(typeFits("tile", "sensor.temp"));
  assert.ok(typeFits("custom:mushroom-entity-card", "sensor.temp")); // HACS: nicht bewerten
  assert.ok(typeFits("thermostat", undefined));
});
