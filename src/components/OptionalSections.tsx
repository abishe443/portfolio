import { Award, Briefcase, ExternalLink } from "lucide-react";
import { portfolioConfig } from "@/data/profile";
import { achievements, experience } from "@/data/optional";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { isValidExternalUrl } from "@/lib/utils";

/**
 * Hidden by default while portfolioConfig.showExperience / showAchievements are false
 * or their arrays are empty, so no blank sections appear on the live site.
 */
export function OptionalSections() {
  const showExp = portfolioConfig.showExperience && experience.length > 0;
  const showAch = portfolioConfig.showAchievements && achievements.length > 0;

  if (!showExp && !showAch) return null;

  return (
    <>
      {showExp ? (
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="border-b border-[var(--border)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <SectionHeader
                  index="06"
                  eyebrow="Experience"
                  title="Roles & Activities"
                  headingId="experience-heading"
                />
              </div>
              <div className="lg:col-span-8">
                <Reveal kind="group" className="space-y-4">
                  {experience.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-start gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                            <Briefcase className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-base font-semibold text-[var(--text)]">
                              {item.role}
                            </h3>
                            <p className="text-sm text-[var(--text-muted)]">
                              {item.organization} · {item.type}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.summary}
                      </p>
                      {item.highlights.length > 0 ? (
                        <ul className="mt-4 space-y-1.5 text-sm text-[var(--text)]">
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                              <span>{highlight}</span>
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
      ) : null}

      {showAch ? (
        <section
          id="achievements"
          aria-labelledby="achievements-heading"
          className="border-b border-[var(--border)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <SectionHeader
                  index="07"
                  eyebrow="Achievements"
                  title="Awards & Certificates"
                  headingId="achievements-heading"
                />
              </div>
              <div className="lg:col-span-8">
                <Reveal kind="group" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {achievements.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                          {item.date}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-[var(--text)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                        {item.issuer} · {item.type}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.description}
                      </p>
                      {item.credentialUrl && isValidExternalUrl(item.credentialUrl) ? (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </article>
                  ))}
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
