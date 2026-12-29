import {Words} from "@/components/Words";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { buildProjectJsonLd, safeJsonLdStringify } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { isValidExternalUrl } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: true },
    };
  }
  const canonicalPath = `/projects/${project.slug}`;
  const ogImages = project.image
    ? [
        {
          url: project.image,
          alt: project.imageAlt ?? `Screenshot of ${project.title}`,
        },
      ]
    : undefined;

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      title: `${project.title} | ${profile.fullName}`,
      description: project.summary,
      url: canonicalPath,
      siteName: profile.fullName,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${profile.fullName}`,
      description: project.summary,
      ...(ogImages ? { images: [project.image!] } : {}),
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectJsonLd = buildProjectJsonLd(project);

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdStringify(projectJsonLd),
        }}
      />
      <Navbar />
      <main id="main-content" className="flex-1 border-b border-[var(--border)]">
        <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-transform hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="mt-8 border-b border-[var(--border)] pb-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              <span className="text-[var(--accent)]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              {project.status ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </>
              ) : null}
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
              <Words>{project.title}</Words>
            </h1>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--text-muted)]">
              <Words>{project.summary}</Words>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && isValidExternalUrl(project.liveUrl) ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-[var(--accent)] px-4 text-xs font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {project.sourceUrl && isValidExternalUrl(project.sourceUrl) ? (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              ) : null}
            </div>
          </header>

          {project.image ? (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
              <Image
                src={project.image}
                alt={project.imageAlt ?? `Screenshot of ${project.title}`}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 832px"
                className="object-cover object-top"
              />
            </div>
          ) : null}

          <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
            <div className="bg-[var(--surface-elevated)] p-4">
              <dt className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                My Role
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text)]">{project.role}</dd>
            </div>
            <div className="bg-[var(--surface-elevated)] p-4">
              <dt className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                Technologies
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text)]"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[var(--text-muted)]">
            <section>
              <h2 className="mb-2 text-lg font-semibold text-[var(--text)]"><Words>Overview</Words></h2>
              <p><Words>{project.description}</Words></p>
            </section>
            <section>
              <h2 className="mb-2 text-lg font-semibold text-[var(--text)]"><Words>My Contribution</Words></h2>
              <p><Words>{project.contribution}</Words></p>
            </section>
            <section>
              <h2 className="mb-2 text-lg font-semibold text-[var(--text)]"><Words>Challenges</Words></h2>
              <p><Words>{project.challenges}</Words></p>
            </section>
            <section>
              <h2 className="mb-2 text-lg font-semibold text-[var(--text)]"><Words>Solutions</Words></h2>
              <p><Words>{project.solutions}</Words></p>
            </section>
            {project.learned && <section><h2 className="mb-2 text-lg font-semibold"><Words>What I learned</Words></h2><p><Words>{project.learned}</Words></p></section>}
{project.skillsDemonstrated.length > 0 ? (
              <section>
                <h2 className="mb-3 text-lg font-semibold text-[var(--text)]"><Words>
                  Skills Demonstrated
                </Words></h2>
                <div className="flex flex-wrap gap-2">
                  {project.skillsDemonstrated.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-sm border border-[var(--accent)]/20 bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
