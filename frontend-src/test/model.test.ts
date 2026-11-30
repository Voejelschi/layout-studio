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
