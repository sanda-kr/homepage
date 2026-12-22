// Checks the exported app policy pages: 15 apps × (privacy, support, data-deletion) × (ko, en),
// the older Korean terms/privacy documents, showcase links, indexability and the ad/purchase disclosures.
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const out = (path) => new URL("../out/" + path, import.meta.url);
const html = (path) => readFile(out(path.replace(/\/?$/, "/") + "index.html"), "utf8");
const text = (data) => data.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&");

const slugs = ["mililife", "rowdoro", "somnilo", "posecut", "hushmark", "nuvipet", "sanda-ledger", "sanda-pocket", "sociallens", "folvilo",
  "rosemoon", "packready", "moimsettle", "hakgisallim", "malsseum-yeobaek"];
const storeApps = ["sanda-ledger", "rosemoon", "mililife", "posecut", "sanda-pocket", "somnilo", "hushmark", "packready", "moimsettle",
  "hakgisallim", "sociallens", "malsseum-yeobaek"];
const npaApps = ["rosemoon", "malsseum-yeobaek"];
const noCommerce = ["rowdoro", "nuvipet"];
const kinds = ["privacy", "support", "data-deletion"];
const legacy = ["sanda-fourcut", "sanda-pocket", "sanda-ledger", "hakgisallim", "moimsettle", "packready",
  "mililife", "rowdoro", "somnilo", "posecut", "hushmark", "nuvipet"];

let count = 0;
for (const s of slugs) for (const k of kinds) for (const prefix of ["", "en/"]) {
  const where = prefix + "apps/" + s + "/" + k;
  const data = await html(where);
  const body = text(data);
  const other = (prefix ? "" : "en/") + "apps/" + s + "/" + k;
  assert(data.includes('href="' + basePath + "/" + other + '/"'), "Missing language link: " + where);
  assert(data.includes("mailto:official.sanda.kr@gmail.com"), "Missing support email: " + where);
  assert(data.includes(prefix ? 'lang="en"' : 'lang="ko"'), "Missing language attribute: " + where);
  assert(!/<meta[^>]+name="robots"[^>]+noindex/i.test(data), "Store and consent crawlers must be able to index " + where);
  assert(data.includes('<link rel="canonical" href="https://sanda-kr.github.io/homepage/' + where + '/"'), "Wrong canonical: " + where);
  for (const target of kinds) {
    const own = prefix + "apps/" + s + "/" + target;
    assert(data.includes('href="' + basePath + "/" + own + '/"'), "Missing policy navigation " + own + " on " + where);
  }
  if (k === "privacy") {
    if (storeApps.includes(s)) {
      assert(prefix ? /Ads and purchases are off in default development builds/.test(body) : /기본 개발 빌드에서는 광고와 결제가 꺼져 있습니다\(off\)/.test(body), "Missing off-by-default disclosure: " + where);
      assert(/AdMob/.test(body) && /UMP/.test(body) && /RevenueCat/.test(body), "Missing AdMob/UMP/RevenueCat disclosure: " + where);
      assert(prefix ? /never sent to the ad or purchase SDKs/.test(body) : /광고·결제 SDK로 전송하지 않습니다/.test(body), "Missing personal-record boundary: " + where);
      assert(data.includes("https://www.revenuecat.com/privacy") && data.includes("https://policies.google.com/privacy"), "Missing third-party policy links: " + where);
      if (npaApps.includes(s)) assert(prefix ? /non-personalized ads only/.test(body) : /비개인화 광고 전용/.test(body), "Missing non-personalized-only notice: " + where);
    } else {
      assert(!/AdMob|RevenueCat/.test(body), "Unexpected ad SDK claim: " + where);
    }
    if (noCommerce.includes(s)) assert(prefix ? /no ads|no ad requests/i.test(body) : /광고(, 인앱 결제| 요청, 인앱 결제)/.test(body), "Ad-free statement missing: " + where);
    assert(!/광고·인앱 결제 없음/.test(body), "Obsolete no-ads wording: " + where);
  }
  if (s === "malsseum-yeobaek") assert(/대한성서공회 1961|Korean Bible Society, 1961/.test(body), "Missing Bible attribution: " + where);
  count++;
}

// Older Korean terms and privacy documents stay published, and AdMob apps no longer claim to be ad-free.
for (const s of legacy) for (const k of ["terms", "privacy"]) {
  await access(out("apps/" + s + "/" + k + "/index.html"));
  const body = text(await html("apps/" + s + "/" + k));
  if (noCommerce.includes(s)) continue;
  if (k === "privacy") {
    assert(/기본 개발 빌드에서는 광고와 결제가 꺼져 있습니다\(off\)/.test(body) && /RevenueCat/.test(body), "Legacy privacy lacks the AdMob/RevenueCat disclosure: " + s);
    assert(!/이 버전(에서는|은) 광고 요청(과|,) (스토어|인앱) 결제/.test(body), "Legacy privacy still claims no ads: " + s);
    assert(!/인터넷 권한을 요청하지 않습니다\./.test(body) || s === "hushmark", "Stale no-internet claim: " + s);
  } else {
    assert(/광고와 구매/.test(body), "Legacy terms lack the ads and purchases section: " + s);
  }
}
for (const s of noCommerce) assert(/광고 요청, 인앱 결제, 분석·오류 수집 도구를 사용하지 않습니다/.test(text(await html("apps/" + s + "/privacy"))), "Ad-free app lost its statement: " + s);

for (const prefix of ["apps", "apps/en"]) {
  const data = await html(prefix);
  const lang = prefix.includes("en") ? "en/" : "";
  for (const s of slugs) assert(data.includes('href="' + basePath + "/" + lang + "apps/" + s + '/support/"'), "Missing showcase support link: " + prefix + " → " + s);
}

const sitemap = await readFile(out("sitemap.xml"), "utf8");
for (const s of slugs) for (const k of kinds) for (const prefix of ["", "en/"]) {
  assert(sitemap.includes("https://sanda-kr.github.io/homepage/" + prefix + "apps/" + s + "/" + k + "/"), "Sitemap omits " + prefix + s + "/" + k);
}
const robots = await readFile(out("robots.txt"), "utf8");
assert(/Allow: \//.test(robots) && !/Disallow: \/(en\/)?apps/.test(robots), "robots.txt must not block app policies");

console.log(count + " bilingual policy routes for " + slugs.length + " apps, " + legacy.length * 2 + " Korean terms/privacy routes, both showcase indexes, sitemap and robots checked.");
