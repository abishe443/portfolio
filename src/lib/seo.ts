import { education } from "@/data/education";
import { profile, siteConfig } from "@/data/profile";
import { skills } from "@/data/skills";
import { isValidExternalUrl } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getBaseUrl(): string | undefined {
  return isValidExternalUrl(siteConfig.url) ? siteConfig.url : undefined;
}

/**
 * Builds Schema.org @graph (Person + WebSite + ProfilePage) strictly from verified,
 * public fields present in this repository. Empty placeholders are always omitted.
 */
export function buildSiteJsonLd() {
  const baseUrl = getBaseUrl();
  const personId = baseUrl ? `${baseUrl}/#person` : "#person";
  const websiteId = baseUrl ? `${baseUrl}/#website` : "#website";
  const pageId = baseUrl ? `${baseUrl}/#profilepage` : "#profilepage";

  const sameAs = profile.contactChannels
    .filter(
      (channel) => channel.id !== "email" && isValidExternalUrl(channel.value),
    )
    .map((channel) => channel.value);

  const knowsAbout = Array.from(
    new Set([
      "Web Development",
      "MERN Stack",
      ...skills
        .filter((skill) => skill.category !== "interpersonal")
        .map((skill) => skill.name),
    ]),
  );

  const currentEducation = education[0];

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: profile.fullName,
    jobTitle: profile.role,
    description: siteConfig.description,
    knowsAbout,
  };

  if (baseUrl) {
    person.url = `${baseUrl}/`;
    person.mainEntityOfPage = { "@id": pageId };
    if (profile.avatar.isAvailable && profile.avatar.src) {
      person.image = {
        "@type": "ImageObject",
        url: `${baseUrl}${profile.avatar.src}`,
        caption: profile.avatar.alt,
      };
    }
  }

  if (currentEducation?.institution) {
    person.affiliation = {
      "@type": "CollegeOrUniversity",
      name: currentEducation.institution,
      ...(currentEducation.location
        ? {
            address: {
              "@type": "PostalAddress",
              addressLocality: currentEducation.location,
            },
          }
        : {}),
    };
  }

  if (sameAs.length > 0) {
    person.sameAs = sameAs;
  }

  const website: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId,
    name: profile.fullName,
    alternateName: `${profile.fullName} Portfolio`,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    author: { "@id": personId },
    publisher: { "@id": personId },
  };

  if (baseUrl) {
    website.url = `${baseUrl}/`;
  }

  const profilePage: Record<string, unknown> = {
    "@type": "ProfilePage",
    "@id": pageId,
    name: siteConfig.defaultTitle,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
    about: { "@id": personId },
  };

  if (baseUrl) {
    profilePage.url = `${baseUrl}/`;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage],
  };
}

/** Backwards-compatible alias for existing callers. */
export const buildPersonJsonLd = buildSiteJsonLd;

/**
 * Builds Schema.org @graph (CreativeWork + BreadcrumbList) for a project case-study page.
 */
export function buildProjectJsonLd(project: Project) {
  const baseUrl = getBaseUrl();
  const personId = baseUrl ? `${baseUrl}/#person` : "#person";
  const websiteId = baseUrl ? `${baseUrl}/#website` : "#website";
  const projectUrl = baseUrl
    ? `${baseUrl}/projects/${project.slug}`
    : undefined;

  const creativeWork: Record<string, unknown> = {
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    inLanguage: siteConfig.language,
    author: { "@id": personId },
    isPartOf: { "@id": websiteId },
    keywords: project.technologies.join(", "),
  };

  if (projectUrl) {
    creativeWork.url = projectUrl;
    creativeWork.mainEntityOfPage = projectUrl;
  }

  if (project.year) {
    creativeWork.dateCreated = project.year;
  }

  if (baseUrl && project.image) {
    creativeWork.image = `${baseUrl}${project.image}`;
  }

  if (project.sourceUrl && isValidExternalUrl(project.sourceUrl)) {
    creativeWork.sameAs = [project.sourceUrl];
  }

  const graph: Array<Record<string, unknown>> = [creativeWork];

  if (baseUrl) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${baseUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${baseUrl}/#projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: `${baseUrl}/projects/${project.slug}`,
        },
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
