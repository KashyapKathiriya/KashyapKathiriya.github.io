/**
 * Turns screenshots (2560×1600 PNG, named <file>-light.png or <file>-dark.png)
 * into the sizes the site serves, and a share image per project.
 *   npm run shots -- path/to/folder
 */
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";

const from = process.argv[2];
if (!from) throw new Error("Give the folder that holds the screenshots.");
mkdirSync("public/shots", { recursive: true });
mkdirSync("public/og", { recursive: true });

for (const name of readdirSync(from).filter((f) => /-(light|dark)\.png$/.test(f))) {
  const base = name.slice(0, -4);
  for (const width of [640, 1280, 2080]) {
    await sharp(`${from}/${name}`).resize(width).webp({ quality: width > 2000 ? 72 : 80 }).toFile(`public/shots/${base}-${width}.webp`);
  }
  const [, project] = base.match(/^([a-z]+)-light$/) ?? [];
  if (project) await sharp(`${from}/${name}`).resize(1200, 630, { fit: "cover", position: "top" }).jpeg({ quality: 82 }).toFile(`public/og/${project}.jpg`);
}
