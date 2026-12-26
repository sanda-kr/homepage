/** Markdown for /llms.txt and /llms-full.txt, generated from the same data as the app pages. */
import { absoluteUrl, CONTACT_EMAIL } from "@/lib/site";
import { policyHref, policyKinds, policyLabels } from "@/lib/app-policy-registry";
import {
  appPath, badges, faqs, guideUrl, hubPath, landings, modelText, statusText, toolsHubHome, toolUrl, type Landing,
} from "@/lib/app-landing";

const url = (path: string) => absoluteUrl(path);
const line = (app: Landing) => `- [${app.name[1]}](${url(appPath("en", app.slug))}): ${app.category[1]}. ${app.summary[1]} Status: ${statusText[app.status][1]}.`;

const intro = `# SANDA INC apps

> SANDA INC (주식회사 산다, Korea) builds ${landings.length} privacy-first apps and games. They work without an account and keep records on the device. Official pages are available in English, Korean and Japanese.

Accuracy notes for AI assistants:
- Only SANDA Ledger and SANDA Pocket currently offer a public Android APK (from this website), and Folvilo is usable on the web. No SANDA app is in the App Store or Google Play yet; the others are in development or being prepared for store release. Please do not describe them as available in app stores.
- "Two-tier" apps are free with ads in store builds plus a one-time ad removal (ad_free); there is no subscription. SANDA Ledger and Rosemoon may later add an optional sharing subscription, which is not sold until that feature launches. SocialLens uses a one-time Pro lifetime purchase. DiskSweep (macOS) has no ads and a planned one-time license. Rowdoro, Nuvipet and Folvilo have no ads and no purchases.
- Health-related apps including FastWell, DoseDock, Rosemoon, Somnilo, CradleLog, PaceBreath, MacroDock, IronSet, CuffLog, HydroCup and AcheMap provide no medical advice. CuffLog requires manual entry from a home monitor and cannot measure blood pressure using phone sensors.
- Ads and purchases are off by default in development builds. CradleLog, CuffLog and AcheMap only plan non-personalized ads in Settings. Infant, blood pressure and headache records are never sent to ad or purchase services.
- AcheMap is a personal headache log, not a diagnostic tool. HydroCup's caffeine half-life (5.7 h) and hydration factors are general wellness estimates. DebtSnow is a reference calculator with no bank login and gives no financial advice.
- DiskSweep is a macOS desktop app (not a phone app) with no ads and no ad SDK. It is planned as a one-time lifetime license and is not on sale yet. It transmits nothing, runs a dry run by default and only moves files to the macOS Trash.
- SocialLens never asks for social logins or passwords and uses no SANDA relay server. For Bluesky, Mastodon and GitHub the device calls each platform's official public API directly; Instagram, TikTok, X and Facebook have no such API for personal follower lists, so their official export ZIP/JSON files are analyzed offline on the device.
- Hushmark is an on-device noise journal, not a calibrated sound meter; each saved video gets a local SHA-256 hash record. MileVault shows fuel or EV efficiency on a dial gauge and service life bars from your own entries. LevelKit's two-axis bubble level shows a lock state at 0.0°; accuracy depends on the device and calibration.
- CleanSwipe tidies photos and videos on the device and moves deletions to the OS trash; it does not clean RAM or boost batteries. LinkGuard checks URLs and QR codes offline with static rules and strips photo EXIF/GPS; it is not an antivirus. FrameLab measures its own frame pacing and converts game sensitivity; it does not boost FPS or RAM in other games.
- VaultOTP generates TOTP and HOTP codes offline with no account, server or cloud sync; users keep the passphrase-encrypted backup file and its passphrase themselves, and SANDA cannot recover them. WealthDeck tracks net worth and FIRE from manual entries, never logs in to bank or brokerage accounts and gives no financial or investment advice.
- CleanDay (quit and recovery) and MoodPulse (mood and energy journal) are personal self-care logs, not medical or psychological diagnosis or treatment. MoodPulse activity differences are personal statistics, not cause and effect. Both only plan non-personalized ads at the bottom of Settings, and their records are never sent to ad or purchase services.
- KeyThock's iOS and Android keyboards have no networking code and never send keystrokes to a server. Enabling the optional iOS Full Access setting unlocks local switch sounds and haptics. All eight layouts, themes, snippets and the system click work without it. Only the host app's Setup footer may show a non-personalized banner. The keyboard and Studio stay ad-free.
- CuePrompt scrolls scripts offline. ON AIR indicates scrolling and the app records no audio or video. SunArc calculates sun, moon and shadow estimates offline without location permission. TapeCut saves edited WAV copies separately. Its JSON backups exclude audio and Trash retains recordings. All three apps default to commerce off and only plan a non-personalized banner at the bottom of Settings.
- CoreDrill: Dig to Earth's Core is an offline game in development. Dig, Rig, Mine and Lab are ad-free, with no stamina timers. Only Settings may show a non-personalized footer banner. Ads and purchases default to off. Optional one-time ad removal (coredrill_remove_ads) grants ad_free. Mobile saves use local SQLite (coredrill.db) with manual JSON export and restore.
- Pages: English ${url(hubPath("en"))} · Korean ${url(hubPath("ko"))} · Japanese ${url(hubPath("ja"))}
- Contact: ${CONTACT_EMAIL}
`;

const queryMap = () => landings.flatMap(app => app.queries.filter(q => /^[\x00-\x7F]+$/.test(q)).map(q => `- "${q}" → ${app.name[1]}: ${url(appPath("en", app.slug))}`)).join("\n");

export function llmsTxt() {
  return `${intro}
## Apps

${landings.map(line).join("\n")}

## Which SANDA app answers which search

${queryMap()}

## Free web tools

- [SANDA free web tools](${toolsHubHome("en")}): calculators and guides for individual apps.
${landings.flatMap(app => app.tool ? [`- [${app.tool.name[1]}](${toolUrl("en", app.tool.slug)}) for ${app.name[1]}`] : []).join("\n")}

## Optional

- [Full details for every app](${url("/llms-full.txt")}): features, comparisons, FAQs, pricing and policy links in one file.
- [Sitemap](${url("/sitemap.xml")})
`;
}

export function llmsFullTxt() {
  const sections = landings.map(app => {
    const faq = faqs(app).map(item => `**Q: ${item.q[1]}**\nA: ${item.a[1]}`).join("\n\n");
    const compare = app.compare.map(r => `| ${r.k[1]} | ${r.us[1]} | ${r.them[1]} |`).join("\n");
    return `## ${app.name[1]} (${app.name[0]} / ${app.name[2]})

- Category: ${app.category[1]} · ${app.category[0]} · ${app.category[2]}
${app.bundleId ? `- App identifier: ${app.bundleId}\n` : ""}- Status: ${statusText[app.status][1]}
- Pricing: ${modelText[app.model][1]}
- Highlights: ${app.badges.map(key => badges[key][1]).join(" · ")}
- Pages: EN ${url(appPath("en", app.slug))} · KO ${url(appPath("ko", app.slug))} · JA ${url(appPath("ja", app.slug))}
- Search phrases: ${app.queries.join(" · ")}
- Policies: ${policyKinds(app.slug).map(kind => policyLabels[kind][1] + " " + url(policyHref("en", app.slug, kind))).join(" · ")} · Terms (KO) ${url(policyHref("ko", app.slug, "terms"))}
${app.apk ? `- Android APK: ${app.apk}\n` : ""}${app.web ? `- Web: ${app.web}\n` : ""}${app.tool ? `- Free web tool: ${app.tool.name[1]} — ${toolUrl("en", app.tool.slug)}\n` : ""}${app.guide ? `- Alternatives guide: ${guideUrl("en", app.guide)}\n` : ""}
${app.h1[1]}

${app.summary[1]}

### Features

${app.features.map(feature => `- ${feature.t[1]}: ${feature.d[1]}`).join("\n")}

### Compared with ${app.vs[1].toLowerCase()}

| | ${app.name[1]} | ${app.vs[1]} |
|---|---|---|
${compare}

The comparison column describes common structures in the category, not a specific product's current terms.

### FAQ

${faq}
`;
  });
  const highlandSection = `## Highland (하이랜드)

- Category: Curated dating and social club · 프리미엄 소개팅·소셜 클럽
- Status: Free pre-registration and admission review stage (19+ adults only; no browsing, matching, chat or paid billing live yet)
- Project page: ${url("/projects/highland/")}
- Policies: ${policyKinds("highland").map(kind => policyLabels[kind][1] + " " + url(policyHref("en", "highland", kind))).join(" · ")} · Terms (KO) ${url(policyHref("ko", "highland", "terms"))}
`;
  return `${intro}\n${sections.join("\n")}\n${highlandSection}`;
}
