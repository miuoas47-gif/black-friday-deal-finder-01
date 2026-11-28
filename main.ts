// Bargain Beacon — make.fun black-friday-deal-finder-01 entry (Node 22, stdlib only).
//
// The site lives in app/ as plain static files: index.html plus the
// JavaScript and CSS it loads, all from inside app/, with the deals in
// app/deals.js. Nothing is fetched from the network at run time; the only
// outside addresses are the store links on each deal card.
//
// This program hands the entry in. It copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there
// with the kit's vendored library, so the scorer can rebuild the same
// dossier byte for byte. vendor/makefun-frontend.ts is the kit's copy and
// must stay unchanged.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });

const shotsDir = join(repoRoot, "screenshots");
if (existsSync(shotsDir)) {
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
}

// Caps from the competition gate: 4 screenshots at most 256 KiB each,
// app/ at most 993 files and 16 MiB, and the dossier text at most 160 KiB.
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
