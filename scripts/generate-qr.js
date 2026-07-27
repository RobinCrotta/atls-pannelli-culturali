import { mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import QRCode from "qrcode";

const root = resolve(import.meta.dirname, "..");
const links = JSON.parse(await readFile(resolve(root, "data/qr-links.json"), "utf8"));
const output = resolve(root, "public/qr");
await mkdir(output, { recursive: true });

for (const link of links) {
  const base = resolve(output, `panel-${link.panel_id}`);
  await QRCode.toFile(`${base}.svg`, link.destination_url, {
    type: "svg",
    errorCorrectionLevel: "Q",
    margin: 4,
    color: { dark: "#202523", light: "#FFFFFF" }
  });
  await QRCode.toFile(`${base}.png`, link.destination_url, {
    type: "png",
    width: 1024,
    errorCorrectionLevel: "Q",
    margin: 4,
    color: { dark: "#202523", light: "#FFFFFF" }
  });
}

console.log(`Generati ${links.length} QR in SVG e PNG.`);
