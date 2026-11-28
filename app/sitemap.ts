import type { MetadataRoute } from "next";
import { PROJECTS } from "./data/projects";
import { SITE } from "./data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.domain}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.domain}/achievements/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.domain}/projects/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.domain}/credits/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.domain}/projects/auris-p0b47/`, changeFrequency: "yearly", priority: 0.5 },
    ...PROJECTS.map((p) => ({
      url: `${SITE.domain}/projects/${p.id.toLowerCase()}/`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
