import { Words } from "@/components/Words";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";

const learningPath = [
  {
    title: "Interface", detail: "React", color: "var(--accent)",
    icon: <><rect x="2" y="4" width="28" height="23" rx="4" /><path d="M2 11h28M7 7.5h1m3 0h1M13 15l-4 4 4 4m6-8 4 4-4 4" /></>,
  },
  {
    title: "Data", detail: "MongoDB", color: "var(--accent-tertiary)",
    icon: <><ellipse cx="16" cy="7" rx="11" ry="4.5" /><path d="M5 7v18c0 6 22 6 22 0V7M5 16c0 6 22 6 22 0" /></>,
  },
  {
    title: "Cloud", detail: "Deployment", color: "var(--accent-secondary)",
    icon: <path d="M9 25h15a7 7 0 0 0 0-14A9 9 0 0 0 7 13a6.2 6.2 0 0 0 2 12ZM16 27V13m-5 5 5-5 5 5" />,
  },
];

function LearningPath() {
  return (
    <ol aria-label="Learning path" className="focus-path">
      {learningPath.map(({ title, detail, color, icon }) => (
        <li key={title} style={{ color }}>
          <span className="path-signal" aria-hidden="true" />
          <svg aria-hidden="true" viewBox="0 0 100 80" width="100" height="80"
            fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
            <path d="M7 47 50 27 93 47 50 69Z" opacity=".25" />
            <path d="M7 40 50 20 93 40 50 62Z" opacity=".6" />
            <path d="M7 33 50 13 93 33 50 55Z" fill="var(--surface-solid)" />
            <path d="M7 33 50 13 93 33 50 55Z" fill="currentColor" opacity=".14" />
            <g transform="translate(34 10)" strokeWidth="2" fill="var(--surface-solid)">{icon}</g>
          </svg>
          <strong className="block text-[15px] text-[var(--text)]">{title}</strong>
          <span className="font-mono text-[10px] text-[var(--text-muted)] sm:text-xs">{detail}</span>
        </li>
      ))}
    </ol>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <SectionHeader index="01" eyebrow="About Me" title="Background & Focus" headingId="about-heading" />
        <Reveal kind="card" className="mt-6">
          <div data-project="" className="surface-card grid items-center gap-5 rounded-[20px] px-4 py-6 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
            <div>
              <h3 className="text-[clamp(1.5rem,6.8vw,2.375rem)] leading-[1.12] font-bold tracking-[-0.04em]">
                <Words>Building for the web.</Words>{" "}<br />
                <span className="text-[var(--accent)]"><Words>Learning the cloud.</Words></span>
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--copy)] sm:text-base">
                <Words>{[profile.about.lead, ...profile.about.paragraphs].join(" ")}</Words>
              </p>
            </div>
            <LearningPath />
            <span aria-hidden="true" className="card-spotlight" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
