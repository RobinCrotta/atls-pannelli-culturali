import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("tutti i QR hanno URL HTTPS e fallback", async () => {
  const links = JSON.parse(await readFile(new URL("../data/qr-links.json", import.meta.url), "utf8"));
  assert.equal(links.length, 7);
  for (const link of links) {
    assert.match(link.destination_url, /^https:\/\//);
    assert.match(link.fallback_url, /^https:\/\//);
    assert.equal(link.verified, true);
    assert.match(link.access_date, /^\d{4}-\d{2}-\d{2}$/);
  }
});
