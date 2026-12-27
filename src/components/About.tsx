import { portfolioConfig, profile } from "@/data/profile";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

export function About() {
  const quickFacts = [
    { label: "Current Role", value: `${profile.currentIdentity} (BIT)` },
    { label: "Career Goal", value: profile.careerGoal },
    { label: "Core Focus", value: profile.primaryFocus },
    {
      label: "Profile Status",
      value: "Learning & building foundations",
    },
    ...(portfolioConfig.showLocation
      ? [
          {
            label: "Location",
            value:
              profile.location.city && profile.location.country
                ? `${profile.location.city}, ${profile.location.country}`
                : profile.location.placeholder,
          },
        ]
      : []),
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="01"
              eyebrow="About"
              title="Background & Focus"
              description="An honest snapshot of where I am right now and what I am working toward."
              headingId="about-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-xl font-medium leading-[1.45] tracking-[-0.015em] text-[var(--text)] sm:text-2xl">
                {profile.about.lead}
              </p>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[var(--text-muted)]">
                {profile.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Editable personal note placeholder */}
              <div className="mt-6 rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/60 p-4">
                <p className="font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--text-muted)] uppercase">
                  Personal Note · Editable Placeholder
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {profile.about.personalNotePlaceholder}
                </p>
              </div>

              {/* Identity Tags */}
              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <h3 className="mb-3 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Identity Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.identityTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Structured Facts Grid */}
              <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="bg-[var(--surface-elevated)] p-4">
                    <dt className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[var(--text)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
