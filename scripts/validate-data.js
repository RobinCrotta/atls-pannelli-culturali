import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const panels = JSON.parse(await readFile(resolve(root, "data/panels.json"), "utf8"));
const qrLinks = JSON.parse(await readFile(resolve(root, "data/qr-links.json"), "utf8"));
const textSources = JSON.parse(await readFile(resolve(root, "data/sources/text-sources.json"), "utf8"));
const imageSources = JSON.parse(await readFile(resolve(root, "data/sources/image-sources.json"), "utf8"));
const errors = [];
const warnings = [];

if (panels.length !== 7) errors.push(`Attesi 7 pannelli, trovati ${panels.length}.`);
if (qrLinks.length !== 7) errors.push(`Attesi 7 QR, trovati ${qrLinks.length}.`);

for (const panel of panels) {
  const required = ["id", "slug", "title", "intro", "graphic", "sections", "fact", "qr", "sources"];
  for (const key of required) {
    if (!panel[key] || (Array.isArray(panel[key]) && panel[key].length === 0)) {
      errors.push(`Pannello ${panel.id}: manca ${key}.`);
    }
  }
  if (panel.sections.length < 3) errors.push(`Pannello ${panel.id}: servono almeno 3 sezioni.`);
  if (!qrLinks.some((link) => link.panel_id === panel.id && link.verified)) {
    errors.push(`Pannello ${panel.id}: QR verificato assente.`);
  }
  if (!textSources.some((source) => source.panel_id === panel.id)) {
    errors.push(`Pannello ${panel.id}: fonte testuale assente.`);
  }
  const words = [
    panel.kicker,
    panel.title,
    panel.intro,
    panel.image_caption,
    ...panel.graphic.items.flat(),
    ...panel.sections.flatMap((section) => [section.title, section.text]),
    panel.quote,
    panel.fact,
    panel.qr.label
  ].filter(Boolean)
    .join(" ").trim().split(/\s+/).length;
  if (words < 220 || words > 350) warnings.push(`Pannello ${panel.id}: ${words} parole visibili (obiettivo editoriale 220–350).`);
  await access(resolve(root, `src/panels/${panel.slug}.html`)).catch(() => {
    errors.push(`Pannello ${panel.id}: HTML mancante.`);
  });
  if (panel.image && !imageSources.some((source) => panel.image.endsWith(source.filename))) {
    errors.push(`Pannello ${panel.id}: immagine ${panel.image} senza scheda.`);
  }
}

for (const source of textSources) {
  if (!source.url || !source.organization || !source.access_date) {
    errors.push(`Fonte incompleta: ${source.source_title || "senza titolo"}.`);
  }
}

warnings.forEach((warning) => console.warn(`ATTENZIONE: ${warning}`));
if (errors.length) {
  errors.forEach((error) => console.error(`ERRORE: ${error}`));
  process.exitCode = 1;
} else {
  console.log(`Dati validi: 7 pannelli, ${textSources.length} fonti testuali, ${imageSources.length} schede immagine.`);
}
