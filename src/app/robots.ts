import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/profile";
import { isValidExternalUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const validBase = isValidExternalUrl(siteConfig.url)
    ? siteConfig.url
    : undefined;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(validBase
      ? {
          host: validBase,
          sitemap: `${validBase}/sitemap.xml`,
        }
      : {}),
  };
}
