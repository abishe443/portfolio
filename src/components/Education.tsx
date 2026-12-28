import { Words } from "@/components/Words";
import { GraduationCap, School, BookOpen } from "lucide-react";
import { profile } from "@/data/profile";
import { AnimatedButton } from "./AnimatedButton";
import { education } from "@/data/education";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

const educationIcons: Record<string, typeof GraduationCap> = {
  college: BookOpen,
  school: School,
};

export function Education({ hasCV }: { hasCV: boolean }) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="04"
              eyebrow="Education"
              title="Academic Background"
              headingId="education-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-4">
              {education.map((item, idx) => {
                const Icon = educationIcons[item.id] ?? GraduationCap;
                return (
                  <Reveal kind="card" index={idx} key={item.id}>
                    <article className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-[10px] p-4.5">
                      <div className="flex items-start gap-3.5">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3
                            aria-label={
                              item.field
                                ? `${item.degree} (${item.field})`
                                : item.degree
                            }
                            className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--text)]"
                          >
                            <Words>{item.degree}</Words>{" "}
                            {item.field && (
                              <span className="text-[var(--accent-tertiary)]">
                                ({item.field})
                              </span>
                            )}
                          </h3>
                          {item.institution && (
                            <p className="mt-1 text-sm font-medium">
                              <Words>{item.institution}</Words>
                            </p>
                          )}
                          {(item.location || item.period) && (
                            <p className="mt-1 text-xs text-[var(--text-muted)]">
                              {[item.location, item.period]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          )}
                          {item.coursework.length > 0 ? (
                            <p className="mt-1 text-xs text-[var(--text-muted)]">
                              {item.coursework.join(", ")}
                            </p>
                          ) : null}
                        </div>
                      </div>
                      {item.status && (
                        <span className="rounded-[6px] border border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-[var(--accent-tertiary)] uppercase">
                          {item.status}
                        </span>
                      )}
                    </article>
                  </Reveal>
                );
              })}
              <Reveal kind="card" index={education.length}>
                <article
                  id="resume"
                  className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-[10px] p-5"
                >
                  <div>
                    <p className="font-mono text-xs tracking-widest text-[var(--accent)]">
                      CURRICULUM VITAE
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold">
                      <Words>My Resume</Words>
                    </h3>
                    <p className="text-sm text-[var(--text-muted)]">
                      <Words>
                        My education and technical skills in one document.
                      </Words>
                    </p>
                  </div>
                  {hasCV ? (
                    <div className="flex flex-wrap gap-2">
                      <AnimatedButton
                        href={profile.cv.filePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                      >
                        View CV
                      </AnimatedButton>
                      <AnimatedButton href={profile.cv.filePath} download>
                        Download CV
                      </AnimatedButton>
                    </div>
                  ) : (
                    <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium">
                      {profile.cv.placeholderLabel}
                    </span>
                  )}
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
