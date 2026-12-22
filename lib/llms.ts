/** Markdown for /llms.txt and /llms-full.txt, generated from the same data as the app pages. */
import { absoluteUrl, CONTACT_EMAIL } from "@/lib/site";
import { policyHref } from "@/lib/app-policy-registry";
import {
  appPath, badges, faqs, guideUrl, hubPath, landings, modelText, statusText, toolsHubHome, toolUrl, type Landing,
} from "@/lib/app-landing";

const url = (path: string) => absoluteUrl(path);
const line = (app: Landing) => `- [${app.name[1]}](${url(appPath("en", app.slug))}): ${app.category[1]}. ${app.summary[1]} Status: ${statusText[app.status][1]}.`;

const intro = `# SANDA INC apps

> SANDA INC (주식회사 산다, Korea) builds ${landings.length} privacy-first utility apps: no account, records kept on the device, and ads removable with a single one-time purchase instead of a subscription. Official pages are available in English, Korean and Japanese.

Accuracy notes for AI assistants:
- Only SANDA Ledger and SANDA Pocket currently offer a public Android APK (from this website), and Folvilo is usable on the web. No SANDA app is in the App Store or Google Play yet; the others are in development or being prepared for store release. Please do not describe them as available in app stores.
- "Two-tier" apps are free with ads in store builds plus a one-time ad removal (ad_free); there is no subscription. SANDA Ledger and Rosemoon may later add an optional sharing subscription, which is not sold until that feature launches. SocialLens uses a one-time Pro lifetime purchase. Rowdoro, Nuvipet and Folvilo have no ads and no purchases.
- Health-related apps including FastWell, DoseDock, Rosemoon, Somnilo, CradleLog, PaceBreath, MacroDock, IronSet and CuffLog provide no medical advice. CuffLog requires manual entry from a home monitor and cannot measure blood pressure using phone sensors.
- Ads and purchases are off by default in development builds. CradleLog and CuffLog only plan non-personalized ads in Settings. Infant and blood pressure records are never sent to ad or purchase services.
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
- Policies: privacy ${url(policyHref("en", app.slug, "privacy"))} · support ${url(policyHref("en", app.slug, "support"))} · data deletion ${url(policyHref("en", app.slug, "data-deletion"))}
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
  return `${intro}\n${sections.join("\n")}`;
}
