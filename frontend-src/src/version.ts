// Mit REVISION in const.py gemeinsam hochzählen
export const REV = 7;

/*
 * Changelog
 *   Rev. 7  Fix: Stapel ragten in die Zelle darunter. Studio misst die Kartenhöhe, Zelle wächst nach dem
 *           Stapeln automatisch (wenn darunter frei), sonst Warnung „⚠ zu hoch“; Knopf „Höhe anpassen“.
 *           Fix: Kartentypen passend zur Entität (Thermostat nur climate usw.), neu: Anzeige (Gauge).
 *   Rev. 6  E1b Teil 1: echte Live-Karten in den Zellen, Entitäten-Bibliothek (Suche, Raum, Typ), Ablegen per
 *           Ziehen/＋ (Tile, gestapelt in belegter Zelle), Zellen ziehen + Größe ändern mit Raster-Snap,
 *           Modi Bearbeiten/Bedienen/Vorschau, Karten-Inspector (Typ, Entität, YAML, Reihenfolge).
 *   Rev. 5  Abhängigkeiten: vite 6 → 8, js-yaml 4 → 5 (bringt eigene Typen mit, @types/js-yaml entfernt).
 *           Panel-Datei 116 → 94 kB. YAML-Ausgabe inhaltlich gleich, keine Funktionsänderung.
 *   Rev. 4  E1a: Neuaufbau in Lit/TS (Vite). Studio mit Ebenen, Raster-Leinwand, Inspector,
 *           Display-Profilen (gespeichert in HA), Mess-Seite für normale Benutzer,
 *           Entwurf → Veröffentlichen in ein eigenes Dashboard (fremde nie überschreiben).
 *   Rev. 3  Spike aufgeräumt (v0.1.0, E0 abgeschlossen)
 *   Rev. 2  Spike-Fix: Karten-Helfer nachladen
 *   Rev. 1  Spike E0
 */
