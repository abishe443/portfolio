import type { MetadataRoute } from "next";
import { profile, siteConfig } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.defaultTitle,
    short_name: profile.fullName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0c1114",
    theme_color: "#0c1114",
    lang: siteConfig.language,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
