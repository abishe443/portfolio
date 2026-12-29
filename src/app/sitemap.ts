import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { isValidExternalUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isValidExternalUrl(siteConfig.url)) {
    return [];
  }

  const base = siteConfig.url;
  const lastModified = new Date();

  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
