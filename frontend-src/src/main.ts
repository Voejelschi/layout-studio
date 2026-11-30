// Einstieg: registriert Studio und Mess-Seite (beide Panels laden dieselbe Datei)
import { LayoutStudioPanel } from "./panel";
import { LayoutStudioMeasure } from "./measure";

if (!customElements.get("layout-studio-panel")) customElements.define("layout-studio-panel", LayoutStudioPanel);
if (!customElements.get("layout-studio-measure")) customElements.define("layout-studio-measure", LayoutStudioMeasure);
