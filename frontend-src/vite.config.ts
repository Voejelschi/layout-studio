import { defineConfig } from "vite";

// Baut eine einzige ES-Modul-Datei direkt in die Integration
export default defineConfig({
  build: {
    outDir: "../custom_components/layout_studio/frontend",
    emptyOutDir: true,
    target: "es2021",
    minify: true,
    sourcemap: false,
    lib: {
      entry: "src/main.ts",
      formats: ["es"],
      fileName: () => "layout-studio-panel.js",
    },
  },
});
