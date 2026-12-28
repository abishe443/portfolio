"use client";
import { Words } from "@/components/Words";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TechnologyIcon } from "./TechnologyIcon";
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

  const projectSlugSet = useMemo(
    () => new Set(projects.map((p) => p.slug)),
    [],
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="02"
              eyebrow="Skills"
              title="Technical Skills"
              headingId="skills-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <div>
              {/* Category Filter Tabs */}
              <div
                role="group"
                aria-label="Filter skills by category"
                className="mb-4 flex flex-wrap gap-1.5 border-b border-[var(--border)] pb-3.5"
              >
                {filterTabs.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={cn(
                        "relative min-h-9 rounded-[8px] px-3 py-1 font-mono text-[11px] font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer",
                        isActive
                          ? "text-[var(--accent-ink)]"
                          : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--text)]",
                      )}
                    >
                      {isActive ? (
                        <span className="absolute inset-0 -z-0 rounded-[8px] bg-[var(--accent)]" />
                      ) : null}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Balanced Compact Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visibleCategories.map((category, catIdx) => {
                  const categorySkills = skills.filter(
                    (skill) => skill.category === category.id,
                  );
                  const familiar = categorySkills.every(
                    (s) => s.level === "Familiar",
                  );
                  const isDesign = category.id === "design";
                  return (
                    <Reveal
                      key={category.id}
                      kind="card"
                      index={catIdx}
                      className={cn(
                        visibleCategories.length === 1 ||
                          category.isCoreStrength
                          ? "sm:col-span-2"
                          : "",
                      )}
                    >
                      {" "}
                      <article className="surface-card flex flex-col rounded-[10px] p-3.5 h-full">
                        <div className="flex items-center justify-between gap-2">
                          <h3
                            className={cn(
                              "text-[14.5px] font-semibold tracking-[-0.015em]",
                              isDesign
                                ? "text-[var(--accent-secondary)]"
                                : "text-[var(--text)]",
                            )}
                          >
                            <Words>{category.label}</Words>
                          </h3>
                          {familiar ? (
                            <span className="shrink-0 rounded-[5px] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)]">
                              Familiar
                            </span>
                          ) : null}
                        </div>

                        <ul className="mt-2.5 flex flex-wrap gap-1.5">
                          {categorySkills.map((skill, index) => {
                            const hasProjectLink =
                              skill.projectSlug &&
                              projectSlugSet.has(skill.projectSlug);
                            const hasProofLink = Boolean(skill.proofUrl);

                            return (
                              <Reveal kind="skill" index={index} key={skill.id}>
                                <span className="skill-chip">
                                  <TechnologyIcon id={skill.id} />
                                  <span className="text-[12px] font-medium leading-none">
                                    {skill.name}
                                  </span>
                                  {skill.level && !familiar ? (
                                    <span className="rounded-sm border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                                      {skill.level}
                                    </span>
                                  ) : null}
                                  {hasProjectLink ? (
                                    <Link
                                      href={`/projects/${skill.projectSlug}`}
                                      className="text-current"
                                      aria-label={`View project using ${skill.name}`}
                                    >
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  ) : hasProofLink ? (
                                    <a
                                      href={skill.proofUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-current"
                                      aria-label={`View proof for ${skill.name}`}
                                    >
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  ) : null}
                                </span>
                              </Reveal>
                            );
                          })}
                        </ul>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
