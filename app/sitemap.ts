import type { MetadataRoute } from "next";
import { portfolio } from "@/lib/portfolio";
import { absoluteUrl } from "@/lib/site";
import { mobileApps } from "@/lib/mobile-apps";
import { policyApps } from "@/lib/app-policies";
import { policies, policyHref, policyKinds } from "@/lib/app-policy-registry";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[...new Set(["/apps/", "/support/", ...[...mobileApps, ...policyApps].flatMap(({slug})=>["","terms/","privacy/"].map(t=>"/apps/"+slug+"/"+t)),
      ...policies.flatMap(({slug}) => policyKinds.flatMap(kind => [policyHref("ko",slug,kind), policyHref("en",slug,kind)]))])].map(path=>({url:absoluteUrl(path),changeFrequency:"monthly" as const,priority:0.7})),
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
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
