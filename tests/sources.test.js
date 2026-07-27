import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("ogni pannello ha fonti testuali registrate", async () => {
  const panels = JSON.parse(await readFile(new URL("../data/panels.json", import.meta.url), "utf8"));
  const sources = JSON.parse(await readFile(new URL("../data/sources/text-sources.json", import.meta.url), "utf8"));
  for (const panel of panels) {
    assert.ok(sources.some((source) => source.panel_id === panel.id), `Fonti mancanti per ${panel.id}`);
  }
});

test("ogni fotografia usata ha una scheda diritti", async () => {
  const panels = JSON.parse(await readFile(new URL("../data/panels.json", import.meta.url), "utf8"));
  const images = JSON.parse(await readFile(new URL("../data/sources/image-sources.json", import.meta.url), "utf8"));
  for (const panel of panels.filter((item) => item.image)) {
    assert.ok(images.some((image) => panel.image.endsWith(image.filename)), `Scheda mancante per ${panel.image}`);
  }
});
