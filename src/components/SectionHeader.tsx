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
    <div className="mb-10 lg:mb-0">
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
        <span className="text-[var(--accent)]">{index}</span>
        <span aria-hidden="true">/</span>
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
