import type { MetadataRoute } from "next";
import { portfolio } from "@/lib/portfolio";

export const dynamic = "force-static";

const origin = "https://sanda-kr.github.io/homepage";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin, changeFrequency: "monthly", priority: 1 },
    { url: origin + "/notices/", changeFrequency: "weekly", priority: 0.8 },
    ...portfolio.map(item => ({
      url: origin + "/projects/" + item.id,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
