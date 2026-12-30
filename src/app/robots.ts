import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/profile";
import { isValidExternalUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const validBase = isValidExternalUrl(siteConfig.url)
    ? siteConfig.url
    : undefined;

  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "Claude-SearchBot",
          "PerplexityBot",
          "*",
        ],
        allow: "/",
      },
    ],
    ...(validBase
      ? {
          host: validBase,
          sitemap: `${validBase}/sitemap.xml`,
        }
      : {}),
  };
}
