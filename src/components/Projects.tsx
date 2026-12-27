"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FolderGit2, Github, LayoutGrid, List } from "lucide-react";
import { portfolioConfig } from "@/data/profile";
import { projects, upcomingProjectBlueprint } from "@/data/projects";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { cn, isValidExternalUrl } from "@/lib/utils";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const hasProjects =
    portfolioConfig.projectsMode === "showcase" || projects.length > 0;

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [],
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="03"
              eyebrow="Projects"
              title="Featured Work"
              description={
                hasProjects
                  ? "Selected builds with context, technologies used, challenges, and solutions."
                  : "Real projects will appear here as I build and publish them."
              }
              headingId="projects-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              {!hasProjects ? (
                /* Honest "Projects Coming Soon" state — zero fabricated projects */
                <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)]">
                  <div className="border-b border-[var(--border)] bg-[var(--surface)] px-6 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Projects Coming Soon</span>
                      </div>
                      <span className="rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] uppercase">
                        Ready for Real Builds
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text)]">
                      No published projects yet — building honestly from the ground up.
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-sm leading-[1.7] text-[var(--text-muted)]">
                      Rather than displaying sample or fictional projects, I&apos;m keeping this
                      space reserved for genuine work I build during my BIT studies and web
                      development journey. Each published project will include screenshots,
                      technologies used, my role, challenges faced, solutions, source code, and
                      live demos.
                    </p>

                    <div className="mt-6 border-t border-[var(--border)] pt-6">
                      <p className="mb-3 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                        Planned Focus Areas
                      </p>
                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {upcomingProjectBlueprint.map((item, idx) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-3 text-xs leading-relaxed text-[var(--text)]"
                          >
                            <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                              0{idx + 1}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        Maintainers: add entries in{" "}
                        <code className="text-[var(--text)]">src/data/projects.ts</code>
                      </p>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                      >
                        <span>Want to collaborate on a project?</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                /* Full Showcase View — activates automatically once real projects are added */
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                    <div
                      className="flex flex-wrap gap-1.5"
                      role="group"
                      aria-label="Filter projects by category"
                    >
                      {categories.map((category) => (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className={cn(
                            "rounded-sm px-3 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                            selectedCategory === category
                              ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                              : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]",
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
                          "inline-flex h-8 w-8 items-center justify-center rounded-sm border transition-colors cursor-pointer",
                          viewMode === "grid"
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]",
                        )}
                      >
                        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode("list")}
                        aria-label="List view"
                        aria-pressed={viewMode === "list"}
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-sm border transition-colors cursor-pointer",
                          viewMode === "list"
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]",
                        )}
                      >
                        <List className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {filteredProjects.length === 0 ? (
                    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
                      No projects match this category yet.
                    </div>
                  ) : (
                    <div
                      className={cn(
                        viewMode === "grid"
                          ? "grid grid-cols-1 gap-5 sm:grid-cols-2"
                          : "flex flex-col divide-y divide-[var(--border)] rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)]",
                      )}
                    >
                      {filteredProjects.map((project) => (
                        <article
                          key={project.slug}
                          className={cn(
                            "group flex flex-col transition-colors",
                            viewMode === "grid"
                              ? "overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)]"
                              : "p-5 hover:bg-[var(--surface)]/50",
                          )}
                        >
                          {viewMode === "grid" ? (
                            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
                              {project.image ? (
                                <Image
                                  src={project.image}
                                  alt={project.imageAlt ?? `Screenshot of ${project.title}`}
                                  fill
                                  sizes="(max-width: 640px) 100vw, 400px"
                                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                />
                              ) : (
                                <div className="swiss-grid-pattern flex h-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
                                  No screenshot yet
                                </div>
                              )}
                            </div>
                          ) : null}

                          <div className={cn("flex flex-1 flex-col", viewMode === "grid" && "p-5")}>
                            <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                              <span>{project.category}</span>
                              <span>{project.year}</span>
                            </div>
                            <h3 className="mt-2 text-lg font-semibold tracking-[-0.015em] text-[var(--text)]">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="hover:text-[var(--accent)]"
                              >
                                {project.title}
                              </Link>
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                              {project.summary}
                            </p>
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
                                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                              >
                                <span>Case Study</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                              {project.liveUrl && isValidExternalUrl(project.liveUrl) ? (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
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
                                  className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
                                >
                                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Source</span>
                                </a>
                              ) : null}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
