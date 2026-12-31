import { education } from "@/data/education";
import { profile, siteConfig } from "@/data/profile";
import { featuredProjects } from "@/data/projects";
import { skills } from "@/data/skills";
import { isValidExternalUrl } from "@/lib/utils";


export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getBaseUrl(): string | undefined {
  return isValidExternalUrl(siteConfig.url) ? siteConfig.url : undefined;
}

/**
 * Builds Schema.org @graph (Person + WebSite + ProfilePage + featured ItemList)
 * strictly from verified, public fields in this repository.
 * Empty placeholders are always omitted.
 */
export function buildSiteJsonLd() {
  const baseUrl = getBaseUrl();
  const personId = baseUrl ? `${baseUrl}/#person` : "#person";
  const websiteId = baseUrl ? `${baseUrl}/#website` : "#website";
  const pageId = baseUrl ? `${baseUrl}/#profilepage` : "#profilepage";
  const projectsListId = baseUrl ? `${baseUrl}/#projects-list` : "#projects-list";

  const sameAs = profile.contactChannels
    .filter(
      (channel) => channel.id !== "email" && isValidExternalUrl(channel.value),
    )
    .map((channel) => channel.value);

  const knowsAbout = Array.from(
    new Set([
      "Cloud Computing",
      "Full-Stack Web Development",
      "MERN Stack",
      ...skills.map((skill) => skill.name),
    ]),
  );

  const currentEducation = education[0];

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: profile.fullName,
    givenName: "Abishek",
    familyName: "Khanal",
    jobTitle: "BIT student",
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

  const graph: Array<Record<string, unknown>> = [person, website, profilePage];

  if (featuredProjects.length > 0) {
    profilePage.mentions = { "@id": projectsListId };
    graph.push({
      "@type": "ItemList",
      "@id": projectsListId,
      name: "Featured Work",
      numberOfItems: featuredProjects.length,
      itemListElement: featuredProjects.map((project, index) => {
        const itemUrl =
          project.liveUrl && isValidExternalUrl(project.liveUrl)
            ? project.liveUrl
            : baseUrl
              ? `${baseUrl}/projects/${project.slug}`
              : undefined;

        const work: Record<string, unknown> = {
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          ...(baseUrl && project.caseStudy ? { subjectOf: { "@id": `${baseUrl}/projects/${project.slug}#article` } } : {}),
        };

        if (itemUrl) {
          work.url = itemUrl;
        }
        if (baseUrl && project.image) {
          work.image = `${baseUrl}${project.image}`;
        }
        if (project.year) {
          work.dateCreated = project.year;
        }
        if (project.technologies.length > 0) {
          work.keywords = project.technologies.join(", ");
        }

        return {
          "@type": "ListItem",
          position: index + 1,
          item: work,
        };
      }),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Backwards-compatible alias for existing callers. */
export const buildPersonJsonLd = buildSiteJsonLd;

/**
 * Builds Schema.org @graph (CreativeWork + BreadcrumbList) for a project case-study page.
 */
export function buildProjectJsonLd(project: (typeof featuredProjects)[number]) {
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
    author: { "@type": "Person", "@id": personId, name: profile.fullName },
    isPartOf: { "@type": "WebSite", "@id": websiteId, name: profile.fullName },
    ...(project.technologies.length ? { keywords: project.technologies.join(", ") } : {}),
  };

  if (projectUrl) {
    creativeWork["@id"] = projectUrl + "#article";
    creativeWork.url = projectUrl;
    if (project.liveUrl) creativeWork.about = { "@type": "WebSite", url: project.liveUrl, name: project.title };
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
