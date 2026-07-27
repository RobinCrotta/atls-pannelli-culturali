import { chromium } from "playwright";
import panels from "../data/panels.json" with { type: "json" };
import { startPreview } from "./server.js";

const preview = await startPreview();
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 920, height: 1400 }, deviceScaleFactor: 1 });
const errors = [];
const runtimeErrors = [];
page.on("pageerror", (error) => runtimeErrors.push(error.message));

try {
  for (const panel of panels) {
    const response = await page.goto(`${preview.baseUrl}/panels/${panel.slug}.html`, { waitUntil: "networkidle" });
    if (!response || response.status() >= 400) {
      errors.push(`${panel.id}: risposta HTTP ${response?.status() ?? "assente"}.`);
      continue;
    }
    const ready = await page.waitForFunction(() => window.__PANEL_READY__ === true, null, { timeout: 5000 })
      .then(() => true)
      .catch(() => false);
    if (!ready) {
      const state = await page.evaluate(() => ({
        title: document.title,
        root: Boolean(document.querySelector("#panel-root")),
        html: document.body.innerText.slice(0, 160)
      }));
      errors.push(`${panel.id}: pagina non pronta (${JSON.stringify(state)}).`);
      continue;
    }
    const result = await page.evaluate(() => {
      const node = document.querySelector(".panel");
      const rect = node.getBoundingClientRect();
      const required = [".panel-number", "h1", ".panel-intro", ".dominant-graphic", ".did-you-know", ".qr-block", ".source-caption", ".atls-logo"];
      const missing = required.filter((selector) => !node.querySelector(selector));
      const overflowing = [...node.querySelectorAll("article, section, aside, figure")]
        .filter((item) => !item.matches(".technique-grid article"))
        .filter((item) => item.scrollHeight > item.clientHeight + 2 || item.scrollWidth > item.clientWidth + 2)
        .map((item) => item.className || item.tagName);
      return {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        panelOverflow: node.scrollHeight > node.clientHeight + 2 || node.scrollWidth > node.clientWidth + 2,
        missing,
        overflowing,
        imagesBroken: [...node.querySelectorAll("img")].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
      };
    });

    if (result.width !== 800 || result.height !== 1300) {
      errors.push(`${panel.id}: dimensioni ${result.width}×${result.height}, attese 800×1300 px in preview.`);
    }
    if (result.panelOverflow) errors.push(`${panel.id}: contenuto oltre il bordo del pannello.`);
    if (result.missing.length) errors.push(`${panel.id}: elementi mancanti ${result.missing.join(", ")}.`);
    if (result.imagesBroken.length) errors.push(`${panel.id}: immagini non caricate ${result.imagesBroken.join(", ")}.`);
    if (result.overflowing.length) errors.push(`${panel.id}: overflow ${result.overflowing.join(", ")}.`);
  }
} finally {
  await browser.close();
  await preview.close();
}

runtimeErrors.forEach((error) => errors.push(`Errore browser: ${error}`));

if (errors.length) {
  errors.forEach((error) => console.error(`ERRORE: ${error}`));
  process.exitCode = 1;
} else {
  console.log("Layout validato: 7 pannelli, rapporto 8:13, componenti e immagini presenti, nessun overflow.");
}
