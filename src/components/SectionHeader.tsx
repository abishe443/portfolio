import { Words } from "@/components/Words";
import { Reveal } from "./MotionPrimitives";
interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  headingId: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  headingId,
}: SectionHeaderProps) {
  return (
    <Reveal kind="heading" className="min-w-0">
      <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
        <span className="font-semibold text-[var(--accent)]">{index}</span>
        <span aria-hidden="true">/</span>
        <span>{eyebrow}</span>
      </div>
      <h2 id={headingId} className="text-[var(--text)]">
        <Words>{title}</Words>
      </h2>
      {description ? (
        <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[var(--text-muted)]">
          <Words>{description}</Words>
        </p>
      ) : null}
    </Reveal>
  );
}
