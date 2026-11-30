# Sicherheit

## Lücke melden

Bitte **kein öffentliches Issue** aufmachen. Stattdessen über GitHub melden:
**Security → Report a vulnerability** (privater Bericht an den Maintainer).

Hilfreich sind: betroffene Version/Revision, Home-Assistant-Version, Schritte zum Nachstellen.
Ich melde mich in der Regel innerhalb einer Woche (Hobbyprojekt, Schichtdienst).

## Unterstützte Versionen

Sicherheitsfixes gibt es nur für das **jeweils neueste Release**. Update über HACS.

## Was Layout-Studio darf

- Das Studio-Panel ist **nur für Admins** sichtbar; alle schreibenden WebSocket-Befehle verlangen Admin-Rechte.
- Einzige Ausnahme: `layout_studio/measurement/submit` (Mess-Seite für das Wandtablet), speichert nur Bildschirmmaße.
- Layout-Studio schreibt nur in eigene Dashboards; fremde Dashboards werden nie überschrieben.
- Es werden keine Daten an externe Server gesendet.

---

*English:* Please report vulnerabilities privately via **Security → Report a vulnerability**, not via public issues.
