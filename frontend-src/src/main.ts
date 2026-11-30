// Einstieg: registriert Studio, Mess-Seite und den Karten-Rahmen (beide Panels laden dieselbe Datei)
import { LayoutStudioPanel } from "./panel";
import { LayoutStudioMeasure } from "./measure";
import { LsCard } from "./cards";

if (!customElements.get("ls-card")) customElements.define("ls-card", LsCard);
if (!customElements.get("layout-studio-panel")) customElements.define("layout-studio-panel", LayoutStudioPanel);
if (!customElements.get("layout-studio-measure")) customElements.define("layout-studio-measure", LayoutStudioMeasure);
