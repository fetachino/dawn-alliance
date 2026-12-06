/**
 * Dawn Alliance — font fetch.
 *
 * Pulls the latin subsets Google serves for Archivo (variable width + weight)
 * and Instrument Serif, then writes them next to this project. Both families
 * are SIL Open Font License 1.1; the licence text ships beside them.
 *
 *   node tools/fetch-fonts.mjs
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "assets", "fonts");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const FAMILIES = [
  { name: "archivo", url: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" },
  { name: "instrument-serif", url: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" },
];

mkdirSync(OUT, { recursive: true });

const blocks = (css) =>
  [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*{([^}]+)}/g)].map((m) => ({
    subset: m[1],
    body: m[2],
  }));

for (const family of FAMILIES) {
  const css = await (await fetch(family.url, { headers: { "User-Agent": UA } })).text();
  const latin = blocks(css).filter((b) => b.subset === "latin");
  if (!latin.length) throw new Error(`no latin subset for ${family.name}`);
  for (const [i, block] of latin.entries()) {
    const src = block.body.match(/url\((https:[^)]+\.woff2)\)/)?.[1];
    if (!src) throw new Error(`no woff2 in ${family.name} block ${i}`);
    const suffix = latin.length > 1 ? "-" + i : "";
    const file = `${family.name}${suffix}.woff2`;
    const bytes = Buffer.from(await (await fetch(src)).arrayBuffer());
    writeFileSync(join(OUT, file), bytes);
    console.log(`${file}  ${(bytes.length / 1024).toFixed(1)} KB`);
    console.log(block.body.trim().replace(/\s+/g, " "));
  }
}
