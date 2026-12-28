"use client";
import { Words } from "@/components/Words";

import { journey } from "@/data/journey";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

function phaseAccent(phase: string): { text: string; dot: string } {
  if (phase === "Education") {
    return {
      text: "text-[var(--accent-tertiary)]",
      dot: "border-[var(--accent-tertiary)]",
    };
  }
  if (phase === "Milestone") {
    return {
      text: "text-[var(--accent-secondary)]",
      dot: "border-[var(--accent-secondary)]",
    };
  }
  return { text: "text-[var(--accent)]", dot: "border-[var(--accent)]" };
}

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="05"
              eyebrow="Journey"
              title="Learning Timeline"
              headingId="journey-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <div>
              <ol className="relative space-y-0 pl-6 sm:pl-8">
                {/* Animated timeline progression line */}
                <span
                  aria-hidden="true"
                  className="journey-track absolute bottom-2 left-0 top-2 w-px bg-gradient-to-b from-[var(--accent-tertiary)] via-[var(--accent)] to-[var(--accent-secondary)] opacity-55"
                />

                {journey.map((step, idx) => {
                  const accent = phaseAccent(step.phase);
                  return (
                    <Reveal
                      kind="item"
                      index={idx}
                      key={step.id}
                      className="relative pb-4.5 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[28.5px] top-2 flex h-2.5 w-2.5 items-center justify-center rounded-full border-2 bg-[var(--bg)] sm:-left-[36.5px] ${accent.dot}`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-semibold tracking-[0.1em] uppercase ${accent.text}`}
                        >
                          {String(idx + 1).padStart(2, "0")} · {step.phase}
                        </span>
                        <span className="rounded-[5px] border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] uppercase">
                          {step.timeframe}
                        </span>
                      </div>
                      <h3 className="mt-1 text-[15px] font-semibold tracking-[-0.015em] text-[var(--text)]">
                        <Words>{step.title}</Words>
                      </h3>
                    </Reveal>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
