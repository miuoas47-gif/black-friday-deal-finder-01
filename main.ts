// Black Friday Deal Finder — hand-in program for make.fun
// black-friday-deal-finder-01 (Node 22, standard library only).
//
// The site itself lives in app/ beside this file (plain static files:
// index.html, style.css, deals.js, app.js) and its screenshots in
// screenshots/. This program hands them in: it copies both folders into
// the output directory and writes dossier.json there with buildDossier
// from the vendored make.fun library (vendor/makefun-frontend.ts, copied
// from the competition kit unchanged, as the competition requires).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program reads no clock, no randomness and no network, and it writes
// no timestamps, so two runs over the same repository produce identical
// bytes in the output directory.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function fail(message: string): never {
  throw new Error("main.ts: " + message);
}

function checkTree(root: string): void {
  const appDir = join(root, "app");
  const shotDir = join(root, "screenshots");
  if (!existsSync(join(appDir, "index.html"))) fail("app/index.html is missing");
  if (!existsSync(shotDir)) fail("screenshots/ is missing");
  const shots = readdirSync(shotDir).filter((name) => !name.startsWith(".") && statSync(join(shotDir, name)).isFile());
  if (shots.length < 3 || shots.length > 4) fail("screenshots/ must hold 3 or 4 images, found " + shots.length);
  for (const name of shots) {
    if (!/^[A-Za-z0-9._-]{1,128}$/.test(name) || name.startsWith("-")) fail("bad screenshot name: " + name);
  }
}

function handIn(root: string, outDir: string): void {
  checkTree(root);
  mkdirSync(outDir, { recursive: true });
  cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
  const dossier = buildDossier(outDir, DOSSIER_CAPS);
  writeFileSync(join(outDir, "dossier.json"), dossier);
}

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
handIn(here, outDir);
