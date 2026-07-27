import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import jsQR from "jsqr";
import { PNG } from "pngjs";

test("i sette QR PNG si decodificano nella destinazione registrata", async () => {
  const links = JSON.parse(await readFile(new URL("../data/qr-links.json", import.meta.url), "utf8"));
  for (const link of links) {
    const buffer = await readFile(new URL(`../public/qr/panel-${link.panel_id}.png`, import.meta.url));
    const png = PNG.sync.read(buffer);
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    assert.ok(decoded, `QR ${link.panel_id} non decodificabile`);
    assert.equal(decoded.data, link.destination_url);
  }
});
