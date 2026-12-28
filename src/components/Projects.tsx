"use client";
import { Words } from "@/components/Words";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  FolderGit2,
  Github,
  LayoutGrid,
  List,
} from "lucide-react";
import { portfolioConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { cn, isValidExternalUrl } from "@/lib/utils";

export function Projects() {
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const hasProjects =
    portfolioConfig.projectsMode === "showcase" || projects.length > 0;

  const technologies = useMemo(
    () => [
      "All",
      ...Array.from(new Set(projects.flatMap((p) => p.technologies))),
    ],
    [],
  );

  const filteredProjects = useMemo(() => {
    if (selectedTech === "All") return projects;
    return projects.filter((p) => p.technologies.includes(selectedTech));
  }, [selectedTech]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="03"
              eyebrow="Projects"
              title="Featured Work"
              headingId="projects-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <div>
              {!hasProjects ? (
                <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-[10px] border-dashed p-4.5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <FolderGit2 className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--text)]">
                        Projects coming soon
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        MERN and UI/UX projects will appear here.
                      </p>
                    </div>
                  </div>
                  <span className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    In Progress
                  </span>
                </div>
              ) : (
                /* Full Showcase View — activates automatically once real projects are added */
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                    <div
                      className="flex flex-wrap gap-1.5"
                      role="group"
                      aria-label="Filter projects by technology"
                    >
                      {technologies.map((category) => (
                        <button
                          key={category}
                          aria-pressed={selectedTech === category}
                          type="button"
                          onClick={() => setSelectedTech(category)}
                          className={cn(
                            "rounded-[8px] px-3 py-1.5 font-mono text-[11px] font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer",
                            selectedTech === category
                              ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                              : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--text)]",
                          )}
                        >
                          {category}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setViewMode("grid")}
                        aria-label="Grid view"
                        aria-pressed={viewMode === "grid"}
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-[7px] border transition-[background-color,border-color,color,transform] duration-150 active:scale-95 cursor-pointer",
                          viewMode === "grid"
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--text)]",
                        )}
                      >
                        <LayoutGrid
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode("list")}
                        aria-label="List view"
                        aria-pressed={viewMode === "list"}
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-[7px] border transition-[background-color,border-color,color,transform] duration-150 active:scale-95 cursor-pointer",
                          viewMode === "list"
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--text)]",
                        )}
                      >
                        <List className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {filteredProjects.length === 0 ? (
                    <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
                      No projects match this technology yet.
                    </div>
                  ) : (
                    <div
                      className={cn(
                        viewMode === "grid"
                          ? "grid grid-cols-1 gap-5 sm:grid-cols-2"
                          : "flex flex-col divide-y divide-[var(--border)] rounded-[10px] border border-[var(--border)] bg-[var(--surface-elevated)]",
                      )}
                    >
                      {filteredProjects.map((project) => (
                        <Reveal
                          kind="card"
                          className="project-wrapper only:col-span-full"
                          key={project.slug}
                        >
                          <article
                            data-project=""
                            className={cn(
                              "group flex flex-col only:col-span-full transition-transform",
                              viewMode === "grid"
                                ? "project-tile surface-card overflow-hidden rounded-[10px]"
                                : "p-5 hover:bg-[var(--surface)]/50",
                            )}
                          >
                            {viewMode === "grid" ? (
                              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
                                {project.image ? (
                                  <Image
                                    src={project.image}
                                    alt={
                                      project.imageAlt ??
                                      `Screenshot of ${project.title}`
                                    }
                                    fill
                                    sizes="(max-width: 640px) 100vw, 360px"
                                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                  />
                                ) : (
                                  <div className="swiss-grid-pattern flex h-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
                                    No screenshot yet
                                  </div>
                                )}
                              </div>
                            ) : null}

                            <div
                              className={cn(
                                "flex flex-1 flex-col",
                                viewMode === "grid" && "p-5",
                              )}
                            >
                              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                                <span>{project.category}</span>
                                <span>{project.year}</span>
                              </div>
                              <h3 className="mt-2 text-lg font-semibold tracking-[-0.015em] text-[var(--text)]">
                                <Link
                                  href={`/projects/${project.slug}`}
                                  className="hover:text-[var(--accent)]"
                                >
                                  <Words>{project.title}</Words>
                                </Link>
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                                <Words>{project.summary}</Words>
                              </p>
                              <dl className="mt-4 space-y-3 text-sm">
                                {[
                                  ["Problem", project.challenges],
                                  ["Solution", project.solutions],
                                  ["What I learned", project.learned],
                                ].map(
                                  ([label, value]) =>
                                    value && (
                                      <div key={label}>
                                        <dt className="text-xs font-mono text-[var(--accent)]">
                                          {label}
                                        </dt>
                                        <dd className="mt-1">
                                          <Words>{value}</Words>
                                        </dd>
                                      </div>
                                    ),
                                )}
                              </dl>
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {project.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text)]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-4 text-xs font-medium">
                                  <Link
                                    href={`/projects/${project.slug}`}
                                    className="group/link inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                                  >
                                    <span>Case Study</span>
                                    <ArrowUpRight
                                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-[1px] group-hover/link:-translate-y-[1px]"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                {project.liveUrl &&
                                isValidExternalUrl(project.liveUrl) ? (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
                                  >
                                    <span>Live Demo</span>
                                    <ArrowUpRight
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </a>
                                ) : null}
                                {project.sourceUrl &&
                                isValidExternalUrl(project.sourceUrl) ? (
                                  <a
                                    href={project.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
                                  >
                                    <Github
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>GitHub</span>
                                  </a>
                                ) : null}
                              </div>
                            </div>
                          </article>
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
