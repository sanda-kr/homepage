import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const output = path.resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const production = new URL("https://sanda-kr.github.io/homepage/");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const email = "official.sanda.kr@gmail.com";
const failures = new Set();
const checkedFiles = new Map();
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const criticalRoutes = ["/", "/about/", "/business/", "/contact/", "/notices/",
  "/apps/", "/support/", ...["sanda-fourcut", "sanda-pocket", "sanda-ledger", "hakgisallim", "moimsettle", "packready", "mililife", "rowdoro", "somnilo", "posecut", "hushmark", "nuvipet"].flatMap(slug =>
    ["", "terms/", "privacy/"].map(section => `/apps/${slug}/${section}`)),
  ...["mililife", "rowdoro", "somnilo", "posecut", "hushmark", "nuvipet", "sanda-ledger", "sanda-pocket", "sociallens", "folvilo",
    "rosemoon", "packready", "moimsettle", "hakgisallim", "malsseum-yeobaek", "fastwell", "dosedock", "tunebeat"].flatMap(slug =>
    ["privacy/", "support/", "data-deletion/"].flatMap(section => [`/apps/${slug}/${section}`, `/en/apps/${slug}/${section}`])),
  "/en/apps/", "/ja/apps/",
  ...["fastwell", "dosedock", "tunebeat", "malsseum-yeobaek", "sanda-ledger", "rosemoon", "mililife", "posecut", "sanda-pocket", "somnilo",
    "hushmark", "packready", "moimsettle", "hakgisallim", "sociallens", "rowdoro", "nuvipet", "folvilo"].flatMap(slug =>
    ["", "en/", "ja/"].map(prefix => `/${prefix}apps/${slug}/`)),
  ...["linkmarry", "highland", "mimo", "commerce", "education", "stay", "newzip", "media", "damsojeong", "mandeulbom", "routeone", "zipnote", "folvilo"].map(slug => `/projects/${slug}/`)];
const publicServices = [
  "https://www.linkmarry.com/",
  "https://mino-frontend-psi.vercel.app/",
  "https://damsojeong.vercel.app/",
  "https://mandeulbom.vercel.app/",
  "https://routeone-theta.vercel.app/",
  "https://zipnote-alpha.vercel.app/",
  "https://folvilo.vercel.app/",
  "https://sanda-commerce-guide.celestialmorel8.chatgpt.site/supplier-proposal/",
  "https://newzip-media.web.app/partnership/",
  "https://www.youtube.com/@SANDACaseFiles",
];
/** Sibling GitHub Pages projects on the same origin, linked on purpose (checked in their own repositories). */
const siblingProjects = ["/sanda-tools-hub/"];
const allowedProductOrigins = [
  ...publicServices.map(url => new URL(url).origin),
  "https://highland-frontend-yjz7.vercel.app",
];

function fail(message) { failures.add(message); }
function decode(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], decode(match[2])]));
}
function tags(html, tag) {
  return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "g"))].map(match => attributes(match[0]));
}
async function exportedFile(route) {
  const relative = decodeURIComponent(route).replace(/^\/+/, "");
  const candidate = path.resolve(output, relative);
  if (candidate !== output && !candidate.startsWith(output + path.sep)) return null;
  for (const name of [candidate, path.join(candidate, "index.html")]) {
    try { if ((await stat(name)).isFile()) return name; } catch {}
  }
  return null;
}
async function allHtml(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const name = path.join(directory, entry.name);
    return entry.isDirectory() ? allHtml(name) : entry.name.endsWith(".html") ? [name] : [];
  }));
  return nested.flat();
}
async function fileText(file) {
  if (!checkedFiles.has(file)) checkedFiles.set(file, await readFile(file, "utf8"));
  return checkedFiles.get(file);
}
function publicRoute(file) {
  let relative = path.relative(output, file).split(path.sep).join("/");
  relative = relative.replace(/(?:^|\/)index\.html$/, "/");
  return "/" + relative.replace(/^\//, "");
}
function localPath(url, canonical = false) {
  const prefix = canonical ? production.pathname.replace(/\/$/, "") : basePath;
  if (prefix && url.pathname !== prefix && !url.pathname.startsWith(prefix + "/")) return null;
  return url.pathname.slice(prefix.length) || "/";
}
async function checkLink(reference, fromRoute, kind) {
  if (!reference || /^(?:data:|blob:|tel:|javascript:)/i.test(reference)) return;
  if (reference.startsWith("mailto:")) {
    if (reference.split("?")[0] !== `mailto:${email}`) fail(`${fromRoute}: unexpected contact address ${reference}`);
    return;
  }
  let url;
  try { url = new URL(reference, production.origin + basePath + fromRoute); }
  catch { fail(`${fromRoute}: malformed ${kind} ${reference}`); return; }
  if (url.origin !== production.origin) return;
  if (siblingProjects.some(prefix => url.pathname.startsWith(prefix))) return;
  const pathname = localPath(url);
  if (pathname === null) { fail(`${fromRoute}: ${kind} escapes the deployment base path: ${reference}`); return; }
  const target = await exportedFile(pathname);
  if (!target) { fail(`${fromRoute}: missing ${kind} target ${reference}`); return; }
  if (url.hash && target.endsWith(".html")) {
    const html = await fileText(target);
    const id = decodeURIComponent(url.hash.slice(1));
    const ids = [...html.matchAll(/\bid="([^"]*)"/g)].map(match => decode(match[1]));
    if (!ids.includes(id)) fail(`${fromRoute}: missing fragment target ${reference}`);
  }
}

let htmlFiles;
try {
  htmlFiles = await allHtml(output);
  await stat(path.join(output, ".nojekyll"));
} catch {
  console.error("Static export is missing. Run npm run build before npm run verify:static.");
  process.exit(1);
}

for (const route of criticalRoutes) {
  if (!await exportedFile(route)) fail(`Missing required public route ${route}`);
}

const sitemapFile = await exportedFile("/sitemap.xml");
const robotsFile = await exportedFile("/robots.txt");
const canonicalRoutes = new Set();
if (!sitemapFile) fail("Missing sitemap.xml");
else {
  const sitemap = await fileText(sitemapFile);
  for (const [, location] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const url = new URL(decode(location));
    const route = localPath(url, true);
    if (url.origin !== production.origin || route === null) fail(`Sitemap points outside the corporate website: ${url.href}`);
    else {
      canonicalRoutes.add(route);
      if (!await exportedFile(route)) fail(`Sitemap target is missing: ${url.href}`);
    }
  }
  for (const route of criticalRoutes) if (!canonicalRoutes.has(route)) fail(`Sitemap omits required route ${route}`);
}
for (const file of ["/llms.txt", "/llms-full.txt"]) if (!await exportedFile(file)) fail(`Missing ${file}`);
if (!robotsFile) fail("Missing robots.txt");
else if (!(await fileText(robotsFile)).includes(production.href + "sitemap.xml")) fail("robots.txt must reference the production sitemap");

const homeFile = await exportedFile("/");
if (homeFile) {
  const home = await fileText(homeFile);
  const destinations = new Set(tags(home, "a").map(tag => tag.href));
  for (const url of publicServices) if (!destinations.has(url)) fail(`Home HTML omits a confirmed service link: ${url}`);
  if (!destinations.has(basePath + "/projects/commerce/")) fail("Homepage must link to the SANDA Connect commerce introduction");
  if (home.includes("connect-fawn-five.vercel.app")) fail("Internal Connect workspace must not be listed as a public service");
}

let images = 0;
for (const file of htmlFiles) {
  const route = publicRoute(file);
  const html = await fileText(file);
  if (!html.includes('lang="ko"')) fail(`${route}: missing Korean document language`);
  if (!html.includes("SANDA INC") || !html.includes(email)) fail(`${route}: missing corporate identity or email`);
  // Next's serialized payload can split URLs across script chunks. Inspect rendered markup.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const publicContent = allowedProductOrigins.reduce((content, origin) => content.replaceAll(origin, ""), markup);
  if (/official\.linkmarry@gmail\.com|\.vercel\.app|INDEPENDENT PRODUCT STUDIO/.test(publicContent)) fail(`${route}: obsolete company content or Vercel preview reference`);

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(json); } catch { fail(`${route}: invalid structured data JSON`); }
  }

  for (const tag of [...tags(html, "a"), ...tags(html, "link"), ...tags(html, "script"), ...tags(html, "img"), ...tags(html, "source")]) {
    if (tag.rel === "canonical") continue;
    if (tag.href) await checkLink(tag.href, route, "link");
    if (tag.src) await checkLink(tag.src, route, "asset");
  }

  if (!canonicalRoutes.has(route)) continue;
  const expectedCanonical = new URL(route.slice(1), production).href;
  const canonical = tags(html, "link").find(tag => tag.rel === "canonical")?.href;
  if (canonical !== expectedCanonical) fail(`${route}: canonical should be ${expectedCanonical}, got ${canonical ?? "none"}`);
  const meta = tags(html, "meta");
  if (meta.some(tag => /^(robots|googlebot)$/.test(tag.name ?? "") && /\bnoindex\b/i.test(tag.content ?? ""))) fail(`${route}: sitemap pages must allow indexing`);
  if (meta.find(tag => tag.property === "og:url")?.content !== expectedCanonical) fail(`${route}: Open Graph URL must match its canonical`);
  if (!meta.find(tag => tag.name === "description")?.content) fail(`${route}: missing description`);
  if (!/<title>[^<]*SANDA INC[^<]*<\/title>/.test(html)) fail(`${route}: page title must include SANDA INC`);
  const ogImage = meta.find(tag => tag.property === "og:image")?.content;
  if (!ogImage) { fail(`${route}: missing sharing image`); continue; }
  const imageUrl = new URL(ogImage);
  const imageRoute = localPath(imageUrl, true);
  const imageFile = imageRoute === null ? null : await exportedFile(imageRoute);
  if (imageUrl.origin !== production.origin || !imageFile || !imageUrl.pathname.endsWith(".png")) {
    fail(`${route}: sharing image must be an exported PNG on the corporate website: ${ogImage}`);
  } else {
    const data = await readFile(imageFile);
    if (!data.subarray(0, 8).equals(pngSignature)) fail(`${route}: sharing image is not valid PNG data`);
    else if (data.readUInt32BE(16) !== 1200 || data.readUInt32BE(20) !== 630) fail(`${route}: sharing image must be 1200 × 630`);
    images += 1;
  }
}

if (failures.size) {
  console.error(`Static export verification failed (${failures.size}):\n` + [...failures].map(message => `- ${message}`).join("\n"));
  process.exit(1);
}
console.log(`Verified ${canonicalRoutes.size} public routes, ${htmlFiles.length} HTML files, ${images} sharing-image references, internal links, assets, contact address, and SEO metadata.`);

