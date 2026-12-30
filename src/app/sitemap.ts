import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { isValidExternalUrl } from "@/lib/utils";

const CONTENT_LAST_MODIFIED = new Date("2026-12-30");

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isValidExternalUrl(siteConfig.url)) {
    return [];
  }

  const base = siteConfig.url;

  return [
    {
      url: `${base}/`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
