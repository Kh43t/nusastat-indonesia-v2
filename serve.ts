// Dev-only static server for NusaStat. Not part of the graded entry —
// main.ts is what the grader runs. Serves app/ at http://localhost:8080.
//
//   node serve.ts [--port 8080]

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = join(fileURLToPath(new URL(".", import.meta.url)), "app");
const portFlag = process.argv.find((a) => a.startsWith("--port="));
const port = portFlag ? Number(portFlag.slice("--port=".length)) : 8080;

const MIME = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".png", "image/png"],
]);

createServer(async (req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  const target = join(appRoot, urlPath === "/" ? "index.html" : urlPath);
  if (!target.startsWith(appRoot)) { res.writeHead(403); res.end("Forbidden\n"); return; }
  try {
    res.writeHead(200, { "content-type": MIME.get(extname(target)) ?? "application/octet-stream" });
    res.end(await readFile(target));
  } catch {
    res.writeHead(404, { "content-type": "text/plain" }); res.end("Not found\n");
  }
}).listen(port, () => console.log(`NusaStat dev server: http://localhost:${port}`));
