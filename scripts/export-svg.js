import { cp, mkdir, readdir } from "node:fs/promises";
import { basename, extname, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "exports/svg");
await mkdir(output, { recursive: true });

for (const folder of ["maps", "icons", "diagrams", "qr"]) {
  const source = resolve(root, `public/${folder}`);
  const files = await readdir(source, { withFileTypes: true }).catch(() => []);
  for (const file of files) {
    if (file.isFile() && extname(file.name).toLowerCase() === ".svg") {
      await cp(resolve(source, file.name), resolve(output, `${folder}-${basename(file.name)}`));
    }
  }
}

console.log("Asset vettoriali copiati in exports/svg.");
