import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { isValidExternalUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isValidExternalUrl(siteConfig.url)) {
    return [];
  }

  const base = siteConfig.url;

  return [
    {
      url: `${base}/`,
    },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
    })),
  ];
}
