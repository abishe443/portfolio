"use client";
import { Words } from "@/components/Words";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  FolderGit2,
  ArrowRight,
  LayoutGrid,
  List,
} from "lucide-react";
import { portfolioConfig } from "@/data/profile";
import { featuredProjects as projects } from "@/data/projects";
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
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="min-w-0">
            <SectionHeader
              index="03"
              eyebrow="Projects"
              title="Featured Work"
              headingId="projects-heading"
            />
          </div>

          <div className="contents">
            <div className="contents">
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
                <div className="contents">
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    <div
                      className={technologies.length > 1 ? "flex flex-wrap gap-1.5" : "hidden"}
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
                        "col-span-full min-w-0",
                        viewMode === "grid"
                          ? "grid grid-cols-1 gap-5 sm:grid-cols-2"
                          : "flex flex-col divide-y divide-[var(--border)] rounded-[10px] border border-[var(--border)] bg-[var(--surface-elevated)]",
                      )}
                    >
                      {filteredProjects.map((project) => (
                        <Reveal
                          kind="card"
                          className="project-wrapper min-w-0 only:col-span-full"
                          key={project.slug}
                        >
                          <article
                            data-project=""
                            className={cn("group overflow-hidden transition-transform",
                              viewMode === "grid" && "project-tile surface-card rounded-[20px]")}
                          >
                            {viewMode === "grid" && project.image && (
                              <div className="project-preview">
                                <div className="overflow-hidden rounded-xl border border-[var(--accent-border)]">
                                  <div aria-hidden="true" className="flex gap-1.5 bg-[var(--surface-solid)] px-4 py-3">
                                    <span className="size-2 rounded-full bg-[var(--accent)]" />
                                    <span className="size-2 rounded-full bg-[var(--border-strong)]" />
                                    <span className="size-2 rounded-full bg-[var(--border-strong)]" />
                                  </div>
                                  <div className="relative aspect-[16/10] overflow-hidden">
                                    <Image
                                      src={project.image}
                                      alt={project.imageAlt ?? project.title}
                                      fill
                                      sizes="(max-width: 920px) 90vw, 530px"
                                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                                    />
                                    {project.liveUrl && isValidExternalUrl(project.liveUrl) && (
                                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                                        aria-label={`Open ${project.title} in a new tab`}
                                        className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--accent)]" />
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}
                            <div className="min-w-0 p-5 sm:p-7 lg:p-9">
                              <div className="font-mono text-xs tracking-widest text-[var(--accent)] uppercase">
                                {project.category}{project.year && ` / ${project.year}`}
                              </div>
                              <h3 className="my-3 text-[26px] leading-tight font-semibold tracking-tight lg:text-[30px]">
                                <Words>{project.title}</Words>
                              </h3>
                              <p className="mb-6 leading-relaxed text-[var(--text-muted)]">
                                <Words>{project.summary}</Words>
                              </p>
                              {project.highlights && (
                                <dl className="project-shortcuts mb-5 text-sm">
                                  {project.highlights.map(([label, detail]) => (
                                    <div key={label}>
                                      <dt>{label}</dt>
                                      <dd>{detail}</dd>
                                    </div>
                                  ))}
                                </dl>
                              )}
                              {project.technologies.length > 0 && (
                                <p className="mt-4 mb-6 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                                  {project.technologies.join(" · ")}
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
                                {project.liveUrl && isValidExternalUrl(project.liveUrl) && (
                                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[var(--accent)] px-4 text-[var(--accent-ink)] hover:underline">
                                    Visit website <ArrowUpRight size={15} aria-hidden="true" />
                                  </a>
                                )}
                                {project.sourceUrl && isValidExternalUrl(project.sourceUrl) && (
                                  <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-1 hover:text-[var(--accent)]">
                                    GitHub <ArrowUpRight size={15} aria-hidden="true" />
                                  </a>
                                )}
                                {project.caseStudy && <Link prefetch={false} href={`/projects/${project.slug}`}
                                  className="inline-flex min-h-11 items-center gap-1 hover:text-[var(--accent)]">
                                  Case study <ArrowRight size={15} aria-hidden="true" />
                                </Link>}
                              </div>
                            </div>
                            <span aria-hidden="true" className="card-spotlight" />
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
