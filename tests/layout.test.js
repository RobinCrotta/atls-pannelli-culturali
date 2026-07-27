import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("la configurazione mantiene formato 8:13 e safety area", async () => {
  const config = JSON.parse(await readFile(new URL("../data/print-config.json", import.meta.url), "utf8"));
  assert.equal(config.trim_width_mm / config.trim_height_mm, 8 / 13);
  assert.equal(config.bleed_mm, 20);
  assert.ok(config.safe_mm >= 30);
});

test("esistono sette entry HTML", async () => {
  const panels = JSON.parse(await readFile(new URL("../data/panels.json", import.meta.url), "utf8"));
  assert.equal(panels.length, 7);
  for (const panel of panels) {
    const html = await readFile(new URL(`../src/panels/${panel.slug}.html`, import.meta.url), "utf8");
    assert.match(html, new RegExp(`data-panel-id="${panel.id}"`));
  }
});
