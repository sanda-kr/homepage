import type { MetadataRoute } from "next";
import { portfolio } from "@/lib/portfolio";

const origin = "https://sanda-homepage-tau.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin, changeFrequency: "monthly", priority: 1 },
    ...portfolio.map(item => ({
      url: origin + "/projects/" + item.id,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
