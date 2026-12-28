import { Words } from "@/components/Words";
import { portfolioConfig, profile } from "@/data/profile";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="01"
              eyebrow="About"
              title="Background & Focus"
              headingId="about-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-[17px] font-medium leading-[1.5] tracking-[-0.015em] text-[var(--text)] sm:text-[19px]">
                <Words>I&apos;m a</Words>{" "}
                <span className="font-semibold text-[var(--accent-tertiary)]">
                  <Words>Bachelor of Information Technology</Words>
                </span>{" "}
                <Words>
                  student interested in how websites work, from the interface to
                  the database.
                </Words>
              </p>

              <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[var(--text-muted)] sm:text-[15px]">
                <Words>
                  My coursework covers programming and databases. I&apos;m
                  putting those foundations into practice with
                </Words>{" "}
                <span className="font-semibold text-[var(--accent)]">
                  <Words>React</Words>
                </span>
                ,{" "}
                <span className="font-semibold text-[var(--accent)]">
                  <Words>Node.js</Words>
                </span>{" "}
                and{" "}
                <span className="font-semibold text-[var(--accent)]">
                  <Words>MongoDB</Words>
                </span>
                .
              </p>

              {portfolioConfig.showLocation && (
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  {[profile.location.city, profile.location.country]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
