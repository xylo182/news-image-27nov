// main.ts — entry point for the news-image-20261127 submission.
// The front page is a pre-rendered 1024x1024 JPEG (entry.png) drawn by
// render.py from 32 verified, dated stories for Friday 27 November 2026
// (13 lead stories + 19 briefs, 10 regions, UTC timeline, world map and a
// date-check box). This program does no drawing: it only copies the
// finished image into the output directory the harness expects.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
if (!existsSync(source)) {
  console.error(`entry.png not found next to main.ts (${source})`);
  process.exit(1);
}
if (statSync(source).size === 0) {
  console.error(`entry.png is empty (${source})`);
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
if (statSync(dest).size !== statSync(source).size) {
  console.error(`copied entry.png size mismatch (${dest})`);
  process.exit(1);
}
console.log(`copied entry.png to ${dest}`);
