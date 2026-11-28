// NusaStat entrypoint (Node 22, standard library only).
//
// The site lives in app/ as plain static files: index.html, style.css and
// four ES modules (data, charts, views, main). No build step, no network.
// This program hands the entry in: it stages app/ and screenshots/ under the
// output directory and writes dossier.json with the vendored make.fun
// library (vendor/makefun-frontend.ts, unchanged). Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

function emptyDir(dir) {
  // Clear the directory's CONTENTS, never the directory itself: in the
  // grader /output is a mount point, and removing a mount point fails with
  // EBUSY ("Device or resource busy"), which exits the run with code 1.
  // v1 removed the directory itself (rmSync(outDir, {recursive: true}))
  // and failed exactly that way on the server while passing locally.
  // Emptying the contents is safe in both places: a plain directory and
  // a mount point alike.
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function stage() {
  emptyDir(outDir);
  cpSync(appDir, join(outDir, "app"), { recursive: true });
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
  }
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
}

stage();
