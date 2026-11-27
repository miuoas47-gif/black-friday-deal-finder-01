// black-friday-deal-finder-01 — the hand-in program (Node 22, stdlib only).
//
// The entry is a static site in app/ (index.html, style.css, app.js and
// deals.js; no build step, nothing loaded over the network). This program
// copies app/ and screenshots/ from beside this file into the output
// directory and writes output/dossier.json with the vendored make.fun
// library, so the scorer can read the site, its screenshots and the
// dossier the judge sees. vendor/makefun-frontend.ts is the kit's copy,
// unchanged: the scorer rebuilds the dossier with its own copy and
// requires the two to match byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps: the dossier text is capped at 160 KiB, at most
// 4 screenshots of at most 256 KiB each, app/ at most 993 files and
// directories and 16 MiB in all. The whole of /output shares the
// platform's own cap of 1,000 entries and 64 MiB.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
