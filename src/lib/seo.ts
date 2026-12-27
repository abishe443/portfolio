import { profile, siteConfig } from "@/data/profile";
import { isValidExternalUrl } from "@/lib/utils";

/**
 * Builds Schema.org Person structured data strictly from verified, public fields.
 * Empty placeholders and unset URLs are intentionally omitted so invalid data is never emitted.
 */
export function buildPersonJsonLd() {
  const sameAs = profile.contactChannels
    .filter((channel) => channel.id !== "email" && isValidExternalUrl(channel.value))
    .map((channel) => channel.value);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.role,
    description: siteConfig.description,
    knowsAbout: [
      "Web Development",
      "MERN Stack",
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SQL",
      "UI/UX Design",
    ],
  };

  if (siteConfig.url && isValidExternalUrl(siteConfig.url)) {
    jsonLd.url = siteConfig.url;
  }

  if (sameAs.length > 0) {
    jsonLd.sameAs = sameAs;
  }

  return jsonLd;
}
