import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/lib/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = site.url;

  const entries: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    {
      url: `https://drive.google.com/file/d/1LrGXFK3KiI_M3ss8y43q3YyYNW9OJGGF/view?usp=sharing`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  for (const p of projects) {
    entries.push({
      url: `${base}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: p.tier === "flagship" ? 0.9 : 0.5,
    });
  }

  return entries;
}
