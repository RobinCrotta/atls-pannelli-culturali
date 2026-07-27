import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const panels = JSON.parse(await readFile(resolve(root, "data/panels.json"), "utf8"));
const output = resolve(root, "content");
await mkdir(output, { recursive: true });

for (const panel of panels) {
  const markdown = [
    `# ${panel.id} · ${panel.title}`,
    "",
    `_${panel.kicker}_`,
    "",
    panel.intro,
    "",
    ...panel.sections.flatMap((section) => [`## ${section.title}`, "", section.text, ""]),
    panel.quote ? `> ${panel.quote}` : "",
    panel.quote ? "" : "",
    `**Lo sapevi che…** ${panel.fact}`,
    "",
    `**Approfondisci:** [${panel.qr.label}](${panel.qr.url})`,
    "",
    `**Fonti principali:** ${panel.sources.join(" · ")}`,
    "",
    "> Testo canonico generato da `data/panels.json`; non modificare questo file senza sincronizzare la sorgente."
  ].filter((line, index, lines) => line !== "" || lines[index - 1] !== "").join("\n");

  await writeFile(resolve(output, `${panel.slug}.md`), `${markdown}\n`, "utf8");
}

console.log(`Sincronizzati ${panels.length} file Markdown.`);
