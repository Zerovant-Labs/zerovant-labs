import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/content/site";
import { RESEARCH_NOTES } from "@/lib/content/research";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.intendedDomain;
  const staticRoutes = [
    "",
    "/company",
    "/build",
    "/build/zekcap",
    "/build/tokenscope",
    "/research",
    "/open-source",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const note of RESEARCH_NOTES) {
    entries.push({
      url: `${base}/research/${note.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
