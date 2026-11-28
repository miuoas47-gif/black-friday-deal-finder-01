// PriceHound — Black Friday deal finder, round 4 entry (Node 22, stdlib only).
//
// The site is app/: plain static files a browser opens at app/index.html
// (ES modules + CSS, no build step, no network loads). Its deals live in
// app/data.js, each one checked by the builder against the source it names.
// This program hands the site in: it copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json — the
// summary the judge reads (screenshots, first-load files and bytes, and the
// source) — with the vendored make.fun library. vendor/makefun-frontend.ts
// is the kit's copy, unchanged: the scorer rebuilds the dossier with its own
// copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// It takes no arguments, writes only under the output directory, and is
// deterministic: the same input files always produce the same bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB; at most
// 993 files and directories in app/ and 16 MiB of app files; the dossier text
// is capped at 160 KiB. These are the same limits the gate enforces, so a
// dossier built here is one the scorer accepts.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
