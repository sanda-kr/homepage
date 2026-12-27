// Checks bilingual app policies for ALL 60 SANDA apps (59 landing apps + Highland),
// including 120 bespoke Terms of Use pages, statutory fairness clauses, domain special notices,
// legacy Korean privacy/alias pages, KO/EN/JA landings, sitemap, llms.txt, and robots.txt.
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import {
  appSlugs as slugs, bannerSlots, bannerScreens, connectApps, desktopApps,
  policyDisplayNames, policyKindsFor, policySlugs, satelliteTools, termsDomains, upgradedTermsApps,
} from "./expected-apps.mjs";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const out = (path) => new URL("../out/" + path, import.meta.url);
const html = (path) => readFile(out(path.replace(/\/?$/, "/") + "index.html"), "utf8");
const text = (data) => data
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(/<[^>]+>/g, " ")
  .replace(/&#x27;|&#39;/g, "'")
  .replace(/&amp;/g, "&")
  .replace(/&quot;/g, '"');

assert.equal(slugs.length, 59);
assert.equal(policySlugs.length, 60);
assert.equal(new Set(policySlugs).size, 60);
assert.equal(Object.keys(termsDomains).length, 60);
assert.equal(Object.keys(policyDisplayNames).length, 60);

const galleryExtras = {
  keythock: { ko: ["snippets"] }, cueprompt: { ko: ["editor"] },
  sunarc: { ko: ["places"] }, tapecut: { ko: ["library"] },
  coredrill: { ko: ["mine", "lab"], en: ["mine", "lab"], ja: ["mine", "lab"] },
};
const utilities = Object.keys(bannerSlots);
const storeApps = ["sanda-ledger", "rosemoon", "mililife", "posecut", "sanda-pocket", "somnilo", "hushmark", "packready", "moimsettle",
  "hakgisallim", "sociallens", "malsseum-yeobaek", "fastwell", "dosedock", "tunebeat", ...utilities];
const npaApps = ["rosemoon", "malsseum-yeobaek", "dosedock", ...utilities];
const noCommerce = ["rowdoro", "nuvipet"];
const protectedScreens = {
  cradlelog: ["수유·수면·기저귀 기록 화면", "feeding, sleep or diaper screens"],
  pacebreath: ["호흡 세션 화면", "the breathing session screen"],
  recallgrid: ["집중 복습 화면", "the focused review screen"],
  pagepace: ["집중 타이머 화면", "the focus timer screen"],
  cufflog: ["기록·추세·리포트 화면", "entry, trend or report screens"],
  hydrocup: ["음료 기록 화면", "the drink logging screen"],
  achemap: ["발작 기록·통증 맵·리포트 화면", "attack logging, pain map or report screens"],
  brewratio: ["추출 타이머 화면", "the brew timer"],
  packgram: ["패킹·분석 화면", "packing and analysis screens"],
  timebill: ["타이머 화면", "the timer screen"],
  bakescale: ["발효·굽기 타이머 화면", "proofing and baking timers"],
  cleanswipe: ["스와이프 정리 화면", "the swipe review screen"],
  linkguard: ["URL·QR 검사 화면", "the URL and QR check screens"],
  framelab: ["벤치마크·반응속도 측정 화면", "benchmark and reaction test screens"],
  vaultotp: ["인증 코드 금고 화면", "the code vault"],
  cleanday: ["오늘·충동 진정·마일스톤·일지 화면", "the Today, urge pause, Milestones or Journal screens"],
  moodpulse: ["체크인·인사이트·달력 화면", "the check-in, Insights or calendar screens"],
  wealthdeck: ["자산 입력·순자산 대시보드 화면", "asset entry or the net worth dashboard"],
  keythock: ["키보드 확장과 타건 스튜디오·키캡 공방·상용구 화면", "the keyboard extension or the Studio, Workshop or Snippets screens"],
  cueprompt: ["프롬프터·대본 목록·편집 화면", "the Prompter, Scripts or Editor screens"],
  sunarc: ["오늘·그림자·장소 화면", "the Today, Shadow or Places screens"],
  tapecut: ["녹음·보관함·편집 화면", "the Record, Library or Trim screens"],
  coredrill: ["굴착·장비·광산·연구 화면", "the Dig, Rig, Mine or Lab screens"],
};
const honesty = {
  coredrill: [["coredrill.db", "게임 서버나 계정 없이", "환경설정은 유지됩니다", "JSON 백업"],
    ["coredrill.db", "without a game server or account", "Preferences such as language are retained", "JSON backups"]],
  cueprompt: [["카메라와 마이크를 사용하지 않습니다", "평문으로"], ["uses no camera or microphone", "in plain text"]],
  sunarc: [["위치 권한을 요청하지 않습니다", "좌표·UTC 시차"], ["requests no location permission", "coordinates, UTC offsets"]],
  tapecut: [["마이크 권한", "음성은 포함되지 않습니다", "휴지통의 음성"], ["microphone access", "exclude audio", "Audio in Trash"]],
  keythock: [["키 입력을 서버로 보내지 않습니다", "전체 접근을 꺼도 자판 8종", "스위치별 WAV 타건음과 Taptic 진동"],
    ["never send keystrokes to a server", "With Full Access off", "local switch WAV sounds and switch-specific Taptic feedback"]],
  achemap: [["의학적 진단이나 처방을 제공하지 않습니다"], ["does not provide medical diagnosis"]],
  debtsnow: [["은행이나 카드사 계정에 로그인하거나 연결하지 않습니다", "전문 재무 자문이 아닙니다"], ["never logs in to or connects with bank or card accounts", "not professional financial advice"]],
  cleanswipe: [["클라우드나 회사 서버로 업로드하지 않습니다", "RAM 정리, 배터리 최적화, 바이러스 검사 기능은 없습니다", "‘최근 삭제된 항목’(휴지통)"], ["never uploaded to the cloud", "There is no RAM cleaning, battery boosting or virus scanning", "Recently Deleted album (trash)"]],
  linkguard: [["외부 서버로 보내지 않으며", "모바일 파일 백신이나 악성코드 검사기가 아니며"], ["never sent to an external server", "not an antivirus or malware file scanner"]],
  framelab: [["다른 게임의 FPS를 높이거나 RAM·CPU를 조정하지 않습니다"], ["does not boost FPS in other games or tune RAM or CPU"]],
  vaultotp: [["서버로 전송하지 않으며 클라우드 백업이나 동기화가 없습니다", "암호화 백업 파일과 암호구는 사용자가 직접 보관하며"], ["never sent to a server, and there is no cloud backup or sync", "You keep the encrypted backup file and its passphrase yourself"]],
  cleanday: [["의학적 진단이나 중독 치료를 대체하지 않는 개인 자기관리 기록 도구입니다", "비개인화 광고 전용"], ["does not replace medical diagnosis or addiction treatment", "non-personalized ads only"]],
  moodpulse: [["의학적·심리적 진단이나 치료를 제공하지 않습니다", "인과관계가 아닌 개인 기록 통계입니다", "비개인화 광고 전용"], ["does not provide medical or psychological diagnosis or treatment", "personal statistics, not cause and effect", "non-personalized ads only"]],
  wealthdeck: [["은행·증권사 계정에 로그인하거나 연결하지 않습니다", "전문 재무·투자 자문이 아닙니다"], ["never logs in to or connects with bank or brokerage accounts", "not professional financial or investment advice"]],
  disksweep: [["외부로 전송하지 않으며", "광고가 없고 광고·분석·오류 수집 SDK를 포함하지 않습니다", "Dry-Run", "macOS 휴지통으로만", "영구 삭제 기능은 없습니다", "아직 판매하지 않으며"],
    ["never transmitted", "no ads and includes no advertising, analytics or crash-reporting SDK", "dry run by default", "only moved to the macOS Trash", "There is no permanent delete", "not on sale yet"]],
  highland: [["만 19세 이상 성인 전용", "사전 가입 신청", "highland.official.kr@gmail.com"],
    ["adults aged 19 and older", "pre-registration", "highland.official.kr@gmail.com"]],
};
const legacy = ["sanda-fourcut", "sanda-pocket", "sanda-ledger", "hakgisallim", "moimsettle", "packready",
  "mililife", "rowdoro", "somnilo", "posecut", "hushmark", "nuvipet"];

const domainPatterns = {
  finance: {
    ko: /비투자자문|비금융|비세무|비송금|비재무자문|비노무|참고값|참고용/,
    en: /not a financial|no financial|not payroll|no payment processing|not investment advice|reference|no transfers/i,
  },
  health: {
    ko: /의료기기가 아니|비의료|비수의학|진단|처방|치료/,
    en: /not a medical|not pediatric|not veterinary|not addiction treatment|not medical|medical diagnosis/i,
  },
  media: {
    ko: /동의|초상권|카메라|녹음|휴지통|WAV|소음 측정기/,
    en: /consent|portrait|camera|recording|trash|wav|sound meter/i,
  },
  social: {
    ko: /^(?=.*만 19세 이상 성인 전용)(?=.*24시간)(?=.*관리자 2명)(?=.*30일)/s,
    en: /^(?=.*19 and older)(?=.*24 hours)(?=.*two administrators)(?=.*30 days)/is,
  },
  security: {
    ko: /권한|암호구|비밀번호|백신|Dry-Run|휴지통|전체 접근|공개 API|저작권/,
    en: /authorized|passphrase|password|antivirus|dry-run|trash|full access|public api|copyright/i,
  },
  utility: {
    ko: /참고|오차|저작권|구매 복원|원본|가상|보안|안전|타이머/,
    en: /reference|estimate|copyright|restore|original|virtual|safety|timer|tolerance/i,
  },
};

let count = 0;
let termsCount = 0;
for (const s of policySlugs) for (const k of policyKindsFor(s)) for (const prefix of ["", "en/"]) {
  const where = prefix + "apps/" + s + "/" + k;
  const data = await html(where);
  const body = text(data);
  const other = (prefix ? "" : "en/") + "apps/" + s + "/" + k;
  assert(data.includes('href="' + basePath + "/" + other + '/"'), "Missing language link: " + where);
  assert(data.includes("mailto:official.sanda.kr@gmail.com"), "Missing support email: " + where);
  assert(data.includes(prefix ? 'lang="en"' : 'lang="ko"'), "Missing language attribute: " + where);
  assert(!/<meta[^>]+name="robots"[^>]+noindex/i.test(data), "Store and consent crawlers must be able to index " + where);
  assert(data.includes('<link rel="canonical" href="https://sanda-kr.github.io/homepage/' + where + '/"'), "Wrong canonical: " + where);
  for (const target of policyKindsFor(s)) {
    const own = prefix + "apps/" + s + "/" + target;
    assert(data.includes('href="' + basePath + "/" + own + '/"'), "Missing policy navigation " + own + " on " + where);
  }
  if (k === "terms") {
    termsCount++;
    const expectedName = policyDisplayNames[s][prefix ? 1 : 0];
    const h1Match = data.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    assert(h1Match, "Missing H1 on " + where);
    const h1Text = text(h1Match[1]);
    assert(h1Text.includes(expectedName), `H1 app name mismatch on ${where}: expected "${expectedName}", got "${h1Text}"`);
    assert(body.includes(expectedName), `Body app name mismatch on ${where}`);

    const expectedVersion = upgradedTermsApps.includes(s) ? "v1.1.0" : "v1.0.0";
    assert(body.includes(expectedVersion), `Missing version ${expectedVersion} on ${where}`);
    assert(body.includes("2026"), `Missing 2026 effective date on ${where}`);
    assert(data.includes('class="terms-revision-table"'), `Missing revision history table on ${where}`);
    assert(data.includes('class="terms-special-notice"'), `Missing domain special notice on ${where}`);

    const requiredCommon = prefix
      ? [
          "Terms of Use", "SANDA INC", "주식회사 산다", "official.sanda.kr@gmail.com", "신성옥",
          "744-81-03974", "171711-0020580", "경상북도 포항시 북구 장량주택로3번길 6, 3층 301호(양덕동, 쉼하우스)",
          "7 days", "30 days", "willful misconduct or gross negligence",
          "Article 17", "Firebase", "separate", "generative AI",
          "Article 1 (Purpose)", "Article 22 (Effective Date and Revision History)",
        ]
      : [
          "이용약관", "주식회사 산다", "SANDA INC", "official.sanda.kr@gmail.com", "신성옥",
          "744-81-03974", "171711-0020580", "경상북도 포항시 북구 장량주택로3번길 6, 3층 301호(양덕동, 쉼하우스)",
          "7일", "30일", "고의 또는 중대한 과실",
          "제17조", "Firebase", "별도", "생성형 AI",
          "제1조 (목적)", "제22조 (시행일 및 개정 이력)",
        ];
    for (const phrase of requiredCommon) {
      assert(body.includes(phrase), `Missing "${phrase}" on ${where}`);
    }
    assert(!body.includes("양성철"), `Stale representative name found on ${where}`);
    const bizNos = [...body.matchAll(/\b\d{3}-\d{2}-\d{5}\b/g)].map(m => m[0]);
    assert(bizNos.length > 0 && bizNos.every(n => n === "744-81-03974"), `Unexpected business registration number(s) ${bizNos.join(", ")} on ${where}`);
    assert(!/제20\d{2}-[가-힣]+-\d{4}호/.test(body), `Fabricated mail-order registration number found on ${where}`);
    assert(!/\b0\d{1,2}-\d{3,4}-\d{4}\b/.test(body), `Fabricated telephone number found on ${where}`);
    assert(!/고지하거나 시험 사용|or provided trial\/preview use/i.test(body), `Disjunctive digital withdrawal exception wording found on ${where}`);
    if (s === "highland" && prefix) {
      assert(!/within 24 hours of confirmed/i.test(body), `Highland EN 24h clock must start on receipt, not confirmation: ${where}`);
      assert(/within 24 hours of receipt of a report/i.test(body), `Highland EN 24h clock-on-receipt wording missing: ${where}`);
    }

    const domain = termsDomains[s];
    const domainPattern = domainPatterns[domain][prefix ? "en" : "ko"];
    assert(domainPattern.test(body), `Missing ${domain} domain special clause on ${where}`);

    if (connectApps.includes(s)) {
      const connectReq = prefix
        ? ["non-consumable", "Connect is not yet on sale", "monthly", "yearly",
          "automatically renews", "14-day free trial", "first 3 months", "cannot be combined", "paid billing starts",
          "Apple App Store", "Google Play", "cancel at any time", "Restore purchases",
          ...(s === "rosemoon" ? ["partner", "contraception"] : ["shared ledger", "investment advice"])]
        : ["비소모성", "Connect는 현재 판매하지 않습니다", "월간", "연간",
          "자동 갱신", "14일 무료 체험", "첫 3개월", "중복되지 않으며", "유료 결제", "Apple App Store",
          "Google Play", "언제든 해지", "구매 복원",
          ...(s === "rosemoon" ? ["파트너", "피임"] : ["공유 장부", "투자"])];
      for (const phrase of connectReq) assert(body.includes(phrase), `Missing Connect phrase "${phrase}" on ${where}`);
    }

    if (s === "highland") {
      assert(data.includes("mailto:highland.official.kr@gmail.com"), "Missing Highland email on " + where);
      const hlReq = prefix
        ? ["Founding 100", "KRW 49,000", "KRW 129,000", "not active until official launch"]
        : ["Founding 100", "49,000원", "129,000원", "정식 오픈 전까지"];
      for (const phrase of hlReq) assert(body.includes(phrase), `Missing Highland phrase "${phrase}" on ${where}`);
    }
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
  if (k === "privacy" && ["fastwell", "dosedock", "tunebeat", ...utilities].includes(s)) {
    if (utilities.includes(s)) {
      if (s === "cradlelog") assert(body.includes(prefix ? "Sensitive infant data" : "영유아 민감정보"), where);
      if (s === "cufflog") {
        assert(body.includes(prefix ? "home blood pressure monitor" : "가정용 혈압계"), where);
        assert(body.includes(prefix ? "does not measure blood pressure with phone sensors" : "스마트폰 센서로 혈압을 측정하지 않습니다"), where);
      }
      if (protectedScreens[s]) {
        const [ko, en] = protectedScreens[s];
        assert(body.includes(prefix ? "No ads appear on " + en : ko + "에는 광고가 없습니다"), where);
      }
      assert(body.includes(bannerSlots[s]), "Wrong banner placement: " + where);
      if (bannerScreens[s]) {
        const [ko, en] = bannerScreens[s];
        const placement = prefix ? "bottom of " + en + " (" : ko + " 하단(";
        assert(body.includes(placement + bannerSlots[s] + ")"), "Wrong banner screen: " + where);
      }
      assert(body.includes(s + "_remove_ads, ad_free"), "Wrong ad removal product: " + where);
    }
    assert(prefix ? /one-time purchase, not a subscription/.test(body) : /한 번 구매하는 상품이며 구독이 아닙니다/.test(body), "Missing ad_free one-time wording: " + where);
    if (s === "fastwell") assert(/summary-footer/.test(body), "FastWell banner placement missing: " + where);
    if (s === "tunebeat") assert(/setlist-footer/.test(body) && (prefix ? /never records or saves audio/.test(body) : /녹음하거나 파일로 저장하지 않고/.test(body)), "TuneBeat microphone boundary missing: " + where);
    if (s === "dosedock") assert(prefix ? /does not replace medical diagnosis/.test(body) && /Settings screen/.test(body) : /의학적 진단·처방이나 조언을 대신하지 않습니다/.test(body) && /설정 화면/.test(body), "DoseDock medical/NPA notice missing: " + where);
  }
  if (k === "privacy" && honesty[s]) for (const phrase of honesty[s][prefix ? 1 : 0]) assert(body.includes(phrase), "Missing " + phrase + " on " + where);
  if (k === "privacy" && desktopApps.includes(s)) assert(!/AdMob|RevenueCat|UMP|ad_free/.test(body), "Desktop app must not claim ad SDKs: " + where);
  if (s === "malsseum-yeobaek") assert(/대한성서공회 1961|대한성서공회, 1961|Korean Bible Society, 1961/.test(body), "Missing Bible attribution: " + where);
  count++;
}

for (const s of legacy) for (const k of ["terms", "privacy"]) {
  await access(out("apps/" + s + "/" + k + "/index.html"));
  const body = text(await html("apps/" + s + "/" + k));
  if (noCommerce.includes(s)) continue;
  if (k === "privacy") {
    assert(/기본 개발 빌드에서는 광고와 결제가 꺼져 있습니다\(off\)/.test(body) && /RevenueCat/.test(body), "Legacy privacy lacks the AdMob/RevenueCat disclosure: " + s);
    assert(!/이 버전(에서는|은) 광고 요청(과|,) (스토어|인앱) 결제/.test(body), "Legacy privacy still claims no ads: " + s);
    assert(!/인터넷 권한을 요청하지 않습니다\./.test(body) || s === "hushmark", "Stale no-internet claim: " + s);
  } else {
    assert(/제11조 \(유료 서비스와 인앱결제\)/.test(body), "Legacy terms lack upgraded paid/IAP section: " + s);
    assert(/제13조 \(청약철회 및 환불\)/.test(body), "Legacy terms lack statutory refund section: " + s);
  }
}
for (const s of noCommerce) assert(/광고 요청, 인앱 결제, 분석·오류 수집 도구를 사용하지 않습니다/.test(text(await html("apps/" + s + "/privacy"))), "Ad-free app lost its statement: " + s);

const fourcutTerms = await html("apps/sanda-fourcut/terms");
assert(fourcutTerms.includes('href="' + basePath + '/apps/posecut/terms/"'), "sanda-fourcut/terms must link to posecut/terms");
assert(text(fourcutTerms).includes("포즈컷"), "sanda-fourcut/terms must name Posecut");

for (const prefix of ["apps", "apps/en", "en/apps"]) {
  const data = await html(prefix);
  const lang = prefix.includes("en") ? "en/" : "";
  for (const s of policySlugs) {
    assert(data.includes('href="' + basePath + "/" + lang + "apps/" + s + '/support/"'), "Missing showcase support link: " + prefix + " → " + s);
    assert(data.includes('href="' + basePath + "/" + lang + "apps/" + s + '/terms/"'), "Missing showcase terms link: " + prefix + " → " + s);
  }
}

const langs = { ko: "", en: "en/", ja: "ja/" };
const site = "https://sanda-kr.github.io/homepage/";
const structuredData = (data) => [...data.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
const hreflang = (data, route) => {
  for (const [code, pre] of Object.entries(langs)) assert(data.includes('hrefLang="' + code + '" href="' + site + pre + route + '"'), "Missing hreflang " + code + " on " + route);
  assert(data.includes('hrefLang="x-default" href="' + site + "en/" + route + '"'), "Missing x-default on " + route);
};
let landingCount = 0;
for (const [code, pre] of Object.entries(langs)) {
  const hub = await html(pre + "apps");
  hreflang(hub, "apps/");
  assert(hub.includes('lang="' + code + '"'), "Hub language missing: " + code);
  assert(hub.includes("https://sanda-kr.github.io/sanda-tools-hub/"), "Hub lacks the tools hub link: " + code);
  const hubData = structuredData(hub);
  for (const t of ["ItemList", "BreadcrumbList"]) assert(hubData.some(j => j["@type"] === t), "Hub JSON-LD " + t + " missing: " + code);
  const list = hubData.find(j => j["@type"] === "ItemList");
  assert.equal(list.numberOfItems, slugs.length);
  assert.deepEqual(list.itemListElement.map(item => item.url).sort(), slugs.map(s => site + pre + "apps/" + s + "/").sort());
  const policyPrefix = code === "ko" ? "" : "en/";
  for (const s of slugs) {
    assert(hub.includes('href="' + basePath + "/" + pre + "apps/" + s + '/"'), "Hub omits " + s + " (" + code + ")");
    assert(hub.includes('href="' + basePath + "/" + policyPrefix + "apps/" + s + '/support/"'), "Hub omits support for " + s + " (" + code + ")");
    const where = pre + "apps/" + s;
    const data = await html(where);
    hreflang(data, "apps/" + s + "/");
    assert(data.includes('<link rel="canonical" href="' + site + where + '/"'), "Wrong canonical: " + where);
    assert((data.match(/<h1[\s>]/g) || []).length === 1, "Exactly one H1 expected: " + where);
    const schemas = structuredData(data);
    const types = schemas.map(j => j["@type"]);
    const appType = s === "coredrill" ? "MobileApplication" : "SoftwareApplication";
    for (const t of [appType, "FAQPage", "BreadcrumbList"]) assert(types.includes(t), "JSON-LD " + t + " missing: " + where);
    const app = schemas.find(j => j["@type"] === appType);
    assert(app.offers && app.applicationCategory && app.featureList.length === 4 && app.operatingSystem, appType + " fields missing: " + where);
    const faq = schemas.find(j => j["@type"] === "FAQPage");
    assert(faq.mainEntity.length === 4, "FAQPage needs 4 questions: " + where);
    assert.equal(app.inLanguage, code);
    assert.equal(faq.inLanguage, code);
    if (galleryExtras[s]) {
      const art = basePath + "/apps-art/store/" + s + "/";
      assert(hub.includes('src="' + art + "fg-" + code + '.webp"'), "Missing hub card: " + where);
      const fallback = code === "ja" && ["cueprompt", "tapecut"].includes(s);
      const shots = ["hero-" + code, "feature-" + (fallback ? "en" : code)];
      for (const extra of galleryExtras[s][code] ?? []) shots.push(extra + "-" + code);
      for (const shot of shots) {
        assert(data.includes('src="' + art + shot + '.webp"'), "Missing " + shot + ": " + where);
      }
      if (fallback) assert(text(data).includes("2枚目の画像は英語版です"), "Missing language notice: " + where);
    }
    if (s === "coredrill") {
      const titles = { ko: "코어드릴 — 지구 관통 땅파기", en: "CoreDrill: Dig to Earth's Core", ja: "CoreDrill — 地球貫通ドリル掘削" };
      assert.equal(app.name, titles[code], where);
      assert.equal(app.applicationCategory, "Game", where);
      assert(app.isAccessibleForFree && app.offers.price === "0", where);
      for (const phrase of ["6,371", "12,742", "JSON", "50%", { ko: "8시간", en: "8 hours", ja: "8時間" }[code]]) {
        assert(text(data).includes(phrase), "Missing " + phrase + " on " + where);
      }
    }
    if (s === "keythock") {
      const access = { ko: "전체 접근", en: "Full Access", ja: "フルアクセス" };
      assert(faq.mainEntity.some(q => q.acceptedAnswer.text.includes(access[code]) && q.acceptedAnswer.text.includes("Taptic")), "Missing Full Access explanation: " + where);
      for (const token of ["{date}", "{time}", "{weekday}"]) assert(text(data).includes(token), "Missing snippet token: " + where);
    }
    if (utilities.includes(s)) {
      if (bannerScreens[s]) {
        const [ko, en, ja] = bannerScreens[s];
        const placement = { ko: ko + " 하단에만", en: "only at the bottom of " + en, ja: "「" + ja + "」の下部にのみ" };
        assert(text(data).includes(placement[code]), "Wrong banner screen on landing: " + where);
        assert(faq.mainEntity.some(q => q.acceptedAnswer.text.includes(placement[code])), "Wrong FAQ placement: " + where);
      }
      assert(data.includes("mailto:official.sanda.kr@gmail.com"), where);
      assert(!app.aggregateRating && !app.review && !app.interactionStatistic && !app.offers.availability, where);
      assert(!/href="https?:\/\/(apps\.apple\.com|play\.google\.com)\//.test(data), where);
      assert.equal(app.identifier, "kr.sanda." + s);
      assert(app.hasAdvertising && app.offers.description.includes("ad_free") && !app.downloadUrl, "Wrong store model: " + where);
    }
    if (desktopApps.includes(s)) {
      assert.equal(app.identifier, "kr.sanda." + s);
      assert.equal(app.operatingSystem, "macOS", "Desktop OS: " + where);
      assert(app.hasAdvertising === false && !app.offers.price && !app.offers.availability && !app.downloadUrl, "Wrong desktop model: " + where);
      assert(!app.aggregateRating && !app.review && !app.interactionStatistic, where);
      assert(!/href="https?:\/\/(apps\.apple\.com|play\.google\.com)\//.test(data), where);
    }
    for (const target of policyKindsFor(s)) assert(data.includes('href="' + basePath + "/" + policyPrefix + "apps/" + s + "/" + target + '/"'), "Landing lacks " + target + ": " + where);
    assert(data.includes('href="' + basePath + "/apps/" + s + '/terms/"'), "Landing lacks KO terms: " + where);
    assert(data.includes('href="' + basePath + "/en/apps/" + s + '/terms/"'), "Landing lacks EN terms: " + where);
    assert(data.includes("https://sanda-kr.github.io/sanda-tools-hub/"), "Landing lacks the tools hub link: " + where);
    const body = text(data);
    assert(!/(App Store|Google Play)(에서|で)? ?(available|출시됨|配信中)|Available on the App Store|Get it on Google Play/i.test(body), "Unreleased app must not claim store availability: " + where);
    assert(/<table class="landing-table"/.test(data) && (data.match(/<li><h3>/g) || []).length === 4, "Feature cards or comparison table missing: " + where);
    landingCount++;
  }
}

const highlandProject = await html("projects/highland");
assert(highlandProject.includes('href="' + basePath + '/apps/highland/terms/"'), "projects/highland lacks KO terms");
assert(highlandProject.includes('href="' + basePath + '/en/apps/highland/terms/"'), "projects/highland lacks EN terms");

for (const [s, tool] of Object.entries(satelliteTools)) {
  for (const [code, pre] of Object.entries(langs)) {
    const tools = "https://sanda-kr.github.io/sanda-tools-hub/" + (code === "en" ? "" : code + "/") + "tools/" + tool + "/";
    assert((await html(pre + "apps/" + s)).includes(tools), "Missing satellite tool link " + tools);
  }
}
for (const file of ["llms.txt", "llms-full.txt"]) {
  const body = await readFile(out(file), "utf8");
  assert(body.startsWith("# SANDA INC apps"), file + " must start with an H1");
  assert(body.includes("builds " + slugs.length + " privacy-first apps and games"), file + " app count mismatch");
  assert(body.includes("coredrill_remove_ads") && body.includes("Dig, Rig, Mine and Lab are ad-free"), file + " lacks CoreDrill commerce limits");
  for (const s of slugs) {
    const url = site + "en/apps/" + s + "/";
    if (satelliteTools[s]) assert(body.includes("/tools/" + satelliteTools[s] + "/"), "Missing tool in " + file + ": " + s);
    if (file === "llms.txt") assert(body.includes("](" + url + ")"), file + " omits " + s);
    else {
      if (utilities.includes(s)) assert(body.includes("App identifier: kr.sanda." + s + "\n"), "Missing identifier for " + s);
      for (const pre of Object.values(langs)) assert(body.includes(site + pre + "apps/" + s + "/"), "Missing localized link for " + pre + s);
      for (const kind of policyKindsFor(s)) assert(body.includes(url + kind + "/"), "Missing policy link for " + s + "/" + kind);
      assert(body.includes(site + "apps/" + s + "/terms/"), "Missing KO terms link in llms-full.txt for " + s);
    }
  }
  if (file === "llms-full.txt") {
    assert(body.includes(site + "apps/highland/terms/"), "Missing Highland KO terms in llms-full.txt");
    assert(body.includes(site + "en/apps/highland/terms/"), "Missing Highland EN terms in llms-full.txt");
  }
  assert(!/is (now )?available (on|in) the (App Store|Google Play)/i.test(body), file + " must not claim store availability");
}
const llms = await readFile(out("llms.txt"), "utf8");
for (const phrase of ["no account offline fasting app", "offline pill reminder no subscription", "free chromatic guitar tuner offline", "offline period tracker privacy", "Korean Bible meditation diary"]) {
  assert(llms.includes('"' + phrase + '"'), "llms.txt does not answer: " + phrase);
}

const sitemap = await readFile(out("sitemap.xml"), "utf8");
for (const pre of Object.values(langs)) {
  assert(sitemap.includes("<loc>" + site + pre + "apps/</loc>"), "Sitemap omits hub " + pre);
  for (const s of slugs) assert(sitemap.includes("<loc>" + site + pre + "apps/" + s + "/</loc>"), "Sitemap omits landing " + pre + s);
}
const sitemapEntries = new Map();
for (const [, entry] of sitemap.matchAll(/<url>(.*?)<\/url>/gs)) {
  const loc = entry.match(/<loc>(.*?)<\/loc>/)[1];
  assert(!sitemapEntries.has(loc), "Duplicate sitemap URL: " + loc);
  sitemapEntries.set(loc, entry);
}
for (const s of policySlugs) for (const k of policyKindsFor(s)) {
  const path = "apps/" + s + "/" + k + "/";
  for (const prefix of ["", "en/"]) {
    const loc = site + prefix + path;
    const entry = sitemapEntries.get(loc);
    assert(entry, "Sitemap omits " + loc);
    for (const code of ["ko", "en"]) {
      assert(entry.includes('hreflang="' + code + '" href="' + site + langs[code] + path + '"'), "Missing " + code + " alternate on " + loc);
    }
  }
}
const robots = await readFile(out("robots.txt"), "utf8");
assert(/Allow: \//.test(robots) && !/Disallow:/.test(robots), "robots.txt must not block app pages");
for (const bot of ["GPTBot", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Google-Extended"]) {
  assert(new RegExp("User-Agent: " + bot + "\\nAllow: /\\n").test(robots), "robots.txt must allow " + bot);
}
assert(robots.includes("Sitemap: " + site + "sitemap.xml"), "robots.txt must link the sitemap");

assert.equal(termsCount, 120);
assert.equal(count, policySlugs.length * 8);
console.log(`Verified ${count} bilingual policy routes (${termsCount} Terms pages for all ${policySlugs.length} apps + sanda-fourcut/terms alias), ${legacy.length * 2} legacy Korean routes, ${landingCount} KO/EN/JA landing pages, 3 hubs, llms.txt, sitemap and robots.`);
