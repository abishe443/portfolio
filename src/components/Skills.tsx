"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { skillCategories, skills } from "@/data/skills";
import { projects } from "@/data/projects";
import type { SkillCategoryId } from "@/types/portfolio";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { cn } from "@/lib/utils";

type FilterValue = "all" | SkillCategoryId;

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const filterTabs: Array<{ id: FilterValue; label: string }> = useMemo(
    () => [
      { id: "all", label: "All" },
      ...skillCategories.map((cat) => ({ id: cat.id, label: cat.shortLabel })),
    ],
    [],
  );

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") return skillCategories;
    return skillCategories.filter((cat) => cat.id === activeCategory);
  }, [activeCategory]);

  const projectSlugSet = useMemo(() => new Set(projects.map((p) => p.slug)), []);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="02"
              eyebrow="Skills"
              title="Skills & Expertise"
              description="Only confirmed skills are listed, classified honestly without arbitrary percentage bars."
              headingId="skills-heading"
            />
            <div className="mt-6 hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4 lg:block">
              <p className="font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--text-muted)] uppercase">
                Proficiency Key
              </p>
              <div className="mt-3 space-y-2 text-xs text-[var(--text-muted)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-sm border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                    Familiar
                  </span>
                  <span>Understands basics &amp; syntax</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text)]">
                    Core Strength
                  </span>
                  <span>Interpersonal capability</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="mb-6 flex flex-wrap gap-1.5 border-b border-[var(--border)] pb-4"
              >
                {filterTabs.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={cn(
                        "relative rounded-sm px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 cursor-pointer",
                        isActive
                          ? "text-[var(--accent-ink)]"
                          : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="skills-filter-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 -z-0 rounded-sm bg-[var(--accent)]"
                        />
                      ) : null}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Categorized Swiss Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleCategories.map((category) => {
                  const categorySkills = skills.filter(
                    (skill) => skill.category === category.id,
                  );
                  return (
                    <article
                      key={category.id}
                      className={cn(
                        "flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] p-5",
                        visibleCategories.length === 1 || category.isCoreStrength
                          ? "sm:col-span-2"
                          : "",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--text)]">
                            {category.label}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                            {category.description}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                          {String(categorySkills.length).padStart(2, "0")}
                        </span>
                      </div>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {categorySkills.map((skill) => {
                          const hasProjectLink =
                            skill.projectSlug && projectSlugSet.has(skill.projectSlug);
                          const hasProofLink = Boolean(skill.proofUrl);

                          return (
                            <li
                              key={skill.id}
                              className="inline-flex items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5"
                            >
                              <span className="text-xs font-medium text-[var(--text)]">
                                {skill.name}
                              </span>
                              {skill.level ? (
                                <span className="rounded-sm border border-[var(--accent)]/20 bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                                  {skill.level}
                                </span>
                              ) : null}
                              {hasProjectLink ? (
                                <Link
                                  href={`/projects/${skill.projectSlug}`}
                                  className="text-[var(--text-muted)] hover:text-[var(--accent)]"
                                  aria-label={`View project using ${skill.name}`}
                                >
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>
                              ) : hasProofLink ? (
                                <a
                                  href={skill.proofUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--text-muted)] hover:text-[var(--accent)]"
                                  aria-label={`View proof for ${skill.name}`}
                                >
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              ) : null}
                            </li>
                          );
                        })}
                      </ul>
                    </article>
                  );
                })}
              </div>

              <p className="mt-4 font-mono text-[11px] text-[var(--text-muted)] lg:hidden">
                Proficiency key: <span className="text-[var(--accent)]">Familiar</span> — understands
                basics &amp; syntax.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
