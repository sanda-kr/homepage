import type { MetadataRoute } from "next";
import { portfolio } from "@/lib/portfolio";
import { absoluteUrl } from "@/lib/site";
import { mobileApps } from "@/lib/mobile-apps";
import { policyApps } from "@/lib/app-policies";
import { policies, policyHref, policyKinds } from "@/lib/app-policy-registry";
import { alternates, appPath, hubPath, landings, langs } from "@/lib/app-landing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // KO / EN / JA app hubs and landing pages, each with hreflang alternates.
  const landingPages: MetadataRoute.Sitemap = [
    ...langs.map(lang => ({ url: absoluteUrl(hubPath(lang)), changeFrequency: "weekly" as const, priority: 0.9,
      alternates: { languages: alternates(hubPath) } })),
    ...landings.flatMap(({ slug }) => langs.map(lang => ({ url: absoluteUrl(appPath(lang, slug)), changeFrequency: "weekly" as const, priority: 0.8,
      alternates: { languages: alternates(l => appPath(l, slug)) } }))),
  ];
  const policyPages: MetadataRoute.Sitemap = policies.flatMap(({ slug }) => policyKinds(slug).flatMap(kind => {
    const languages = {
      ko: absoluteUrl(policyHref("ko", slug, kind)),
      en: absoluteUrl(policyHref("en", slug, kind)),
    };
    return Object.values(languages).map(url => ({
      url, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages },
    }));
  }));
  // Some legacy Korean app and privacy routes now have localized equivalents above.
  const listed = new Set([...landingPages, ...policyPages].map(page => page.url));
  const legacyPaths = [...mobileApps, ...policyApps].flatMap(({ slug }) =>
    ["", "terms/", "privacy/"].map(section => "/apps/" + slug + "/" + section));
  const legacyPages = [...new Set(["/support/", ...legacyPaths])].map(path => absoluteUrl(path))
    .filter(url => !listed.has(url))
    .map(url => ({ url, changeFrequency: "monthly" as const, priority: 0.7 }));
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...landingPages,
    ...policyPages,
    ...legacyPages,
    { url: absoluteUrl("/about/"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business/"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/contact/"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/notices/"), changeFrequency: "weekly", priority: 0.8 },
    ...portfolio.map(item => ({
      url: absoluteUrl("/projects/" + item.id + "/"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
