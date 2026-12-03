import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const options = Object.fromEntries(process.argv.slice(2).map(arg => arg.replace(/^--/, "").split("=")));
const basePath = (options["base-path"] ?? process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const port = Number(options.port || process.env.PORT || 3000);
const output = path.resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const mimeTypes = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2",
};

try { await stat(path.join(output, "index.html")); }
catch { console.error("Run npm run build before starting the exported website."); process.exit(1); }

async function sendFile(response, file, status = 200, head = false) {
  const data = await readFile(file);
  response.writeHead(status, {
    "Content-Type": mimeTypes[path.extname(file)] || "application/octet-stream",
    "Content-Length": data.length,
    "Cache-Control": "no-cache",
  });
  response.end(head ? undefined : data);
}

createServer(async (request, response) => {
  const head = request.method === "HEAD";
  if (request.method !== "GET" && !head) { response.writeHead(405, { Allow: "GET, HEAD" }); response.end(); return; }
  try {
    const url = new URL(request.url || "/", "http://localhost");
    const pathname = decodeURIComponent(url.pathname);
    if (basePath && (pathname === "/" || pathname === basePath)) {
      response.writeHead(302, { Location: basePath + "/" + url.search }); response.end(); return;
    }
    if (basePath && !pathname.startsWith(basePath + "/")) throw new Error("outside base path");
    const file = path.resolve(output, pathname.slice(basePath.length).replace(/^\/+/, ""));
    if (file !== output && !file.startsWith(output + path.sep)) throw new Error("outside export");
    const info = await stat(file);
    if (info.isDirectory()) {
      if (!pathname.endsWith("/")) { response.writeHead(308, { Location: url.pathname + "/" + url.search }); response.end(); return; }
      await sendFile(response, path.join(file, "index.html"), 200, head);
    } else await sendFile(response, file, 200, head);
  } catch {
    try { await sendFile(response, path.join(output, "404.html"), 404, head); }
    catch { response.writeHead(404); response.end("Page not found"); }
  }
}).listen(port, "0.0.0.0", () => {
  console.log(`Exported website: http://localhost:${port}${basePath}/`);
});
