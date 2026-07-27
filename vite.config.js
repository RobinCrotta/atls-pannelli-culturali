import { resolve } from "node:path";
import { defineConfig } from "vite";

const panels = [
  "panel-01-history",
  "panel-02-rules",
  "panel-03-techniques",
  "panel-04-federation",
  "panel-05-festivals",
  "panel-06-values",
  "panel-07-ticino"
];

export default defineConfig({
  root: "src",
  publicDir: "../public",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        overview: resolve(import.meta.dirname, "src/index.html"),
        ...Object.fromEntries(
          panels.map((name) => [name, resolve(import.meta.dirname, `src/panels/${name}.html`)])
        )
      }
    }
  }
});
