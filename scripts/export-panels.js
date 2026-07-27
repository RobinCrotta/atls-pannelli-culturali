import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import panels from "../data/panels.json" with { type: "json" };
import { startPreview } from "./server.js";
import "./export-svg.js";

const root = resolve(import.meta.dirname, "..");
const paths = {
  pdf: resolve(root, "exports/pdf"),
  png: resolve(root, "exports/png"),
  preview: resolve(root, "exports/preview")
};
await Promise.all(Object.values(paths).map((path) => mkdir(path, { recursive: true })));

const preview = await startPreview();
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 840, height: 1340 }, deviceScaleFactor: 2 });
const pdfFiles = [];

try {
  for (const panel of panels) {
    const url = `${preview.baseUrl}/panels/${panel.slug}.html`;
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.__PANEL_READY__ === true);
    const stage = page.locator(".panel-stage");
    await stage.screenshot({
      path: resolve(paths.png, `${panel.slug}-preview.png`),
      type: "png"
    });

    const pdfPath = resolve(paths.pdf, `${panel.slug}.pdf`);
    await page.goto(`${url}?mode=print`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.__PANEL_READY__ === true);
    await page.pdf({
      path: pdfPath,
      width: "840mm",
      height: "1340mm",
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      printBackground: true,
      preferCSSPageSize: true
    });
    pdfFiles.push(pdfPath);
  }

  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto(preview.baseUrl, { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.__PANEL_READY__ === true);
  await page.screenshot({
    path: resolve(paths.preview, "all-panels-overview.png"),
    type: "png",
    fullPage: true
  });
} finally {
  await browser.close();
  await preview.close();
}

const review = await PDFDocument.create();
const font = await review.embedFont(StandardFonts.Helvetica);
for (let index = 0; index < pdfFiles.length; index += 1) {
  const embedded = await review.embedPng(
    await readFile(resolve(paths.png, `${panels[index].slug}-preview.png`))
  );
  const page = review.addPage([841.89, 1190.55]);
  const margin = 42;
  const titleSpace = 58;
  const scale = Math.min(
    (page.getWidth() - margin * 2) / embedded.width,
    (page.getHeight() - margin * 2 - titleSpace) / embedded.height
  );
  const width = embedded.width * scale;
  const height = embedded.height * scale;
  page.drawText(`${panels[index].id} · ${panels[index].title}`, {
    x: margin,
    y: page.getHeight() - 42,
    size: 18,
    font,
    color: rgb(.28, .08, .1)
  });
  page.drawImage(embedded, {
    x: (page.getWidth() - width) / 2,
    y: margin,
    width,
    height
  });
}
await writeFile(resolve(paths.pdf, "ATLS-seven-panels-review.pdf"), await review.save());

const overviewHtml = `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>ATLS · Overview dei sette pannelli</title>
<style>body{margin:0;padding:32px;background:#e9e4da;font-family:Arial,sans-serif;color:#202523}h1{color:#711f25}main{display:grid;grid-template-columns:repeat(7,minmax(150px,1fr));gap:16px;overflow:auto}figure{margin:0}img{width:100%;box-shadow:0 10px 24px #0002}figcaption{font-weight:700;margin-top:8px;font-size:13px}</style></head>
<body><h1>Sette pannelli culturali ATLS</h1><p>Bozza di revisione · immagini e dati interni da confermare.</p><main>
${panels.map((panel) => `<figure><img src="../png/${panel.slug}-preview.png" alt="${panel.title}"><figcaption>${panel.id} · ${panel.title}</figcaption></figure>`).join("")}
</main></body></html>`;
await writeFile(resolve(paths.preview, "all-panels-overview.html"), overviewHtml, "utf8");
await cp(resolve(root, "docs/references/mockup-pannelli-atteso.png"), resolve(paths.preview, "reference-mockup.png"));

console.log("Esportati 7 PNG, 7 PDF, un PDF di revisione, overview HTML/PNG e asset SVG.");
