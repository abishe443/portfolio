"use client";
import { Words } from "@/components/Words";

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
            <ol className="learning-track">
              {journey.map((step, index) => (
                <Reveal key={step.id} kind="item" index={index} className={`journey-${step.id}`}>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase sm:text-[11px]">
                    <span className="font-semibold tracking-[0.1em] text-[var(--phase)]">
                      {String(index + 1).padStart(2, "0")} · {step.phase}
                    </span>
                    <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[var(--text-muted)]">
                      {step.timeframe}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[15px] font-semibold leading-snug tracking-[-0.015em] text-[var(--text)] sm:text-base">
                    <Words>{step.title}</Words>
                  </h3>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
