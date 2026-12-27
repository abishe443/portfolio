import { journey } from "@/data/journey";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="05"
              eyebrow="Journey"
              title="Learning Timeline"
              description="Current milestones on the path toward becoming a web developer."
              headingId="journey-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <ol className="relative space-y-0 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
                {journey.map((step, idx) => (
                  <li
                    key={step.id}
                    className="relative pb-9 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-[37px]"
                    />
                    <div className="rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--accent)] uppercase">
                          {String(idx + 1).padStart(2, "0")} · {step.phase}
                        </span>
                        <span className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] uppercase">
                          {step.timeframe}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-base font-semibold tracking-[-0.015em] text-[var(--text)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
