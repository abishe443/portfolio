import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="04"
              eyebrow="Education"
              title="Academic Background"
              description="Current degree program and editable placeholders for institution details and coursework."
              headingId="education-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal className="space-y-5">
              {education.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] p-6">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold tracking-[-0.015em] text-[var(--text)]">
                          {item.degree} ({item.field})
                        </h3>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">
                          {item.institution ? (
                            item.institution
                          ) : (
                            <span className="rounded-sm border border-dashed border-[var(--border-strong)] px-1.5 py-0.5 font-mono text-[11px]">
                              Institution name (editable placeholder)
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-sm border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-[var(--accent)] uppercase">
                      {item.status}
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 gap-px border-b border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
                    <div className="bg-[var(--surface)]/60 p-4">
                      <dt className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                        Dates
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[var(--text)]">
                        {item.period || "Start – Expected Graduation (placeholder)"}
                      </dd>
                    </div>
                    <div className="bg-[var(--surface)]/60 p-4">
                      <dt className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                        Relevant Coursework
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[var(--text)]">
                        {item.coursework.length > 0
                          ? item.coursework.join(" · ")
                          : "Add coursework in src/data/education.ts (placeholder)"}
                      </dd>
                    </div>
                  </dl>

                  {item.note ? (
                    <div className="p-6">
                      <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.note}
                      </p>
                    </div>
                  ) : null}

                  {item.milestones.length > 0 ? (
                    <ul className="space-y-2 border-t border-[var(--border)] px-6 py-4 text-sm text-[var(--text-muted)]">
                      {item.milestones.map((milestone) => (
                        <li key={milestone} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{milestone}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
