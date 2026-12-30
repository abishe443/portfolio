import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { Reveal } from "@/components/MotionPrimitives";
import { navigationItems, profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--surface)]/55">
      <Reveal kind="text" className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <Link
            href="/#home"
            className="group flex items-center gap-2.5 text-sm font-semibold text-[var(--text)]"
          >
            <BrandMark size={44} />
            <span className="font-display tracking-[-0.02em] transition-colors duration-150 group-hover:text-[var(--accent)]">
              {profile.displayName}
            </span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={`/${item.href}`}
                className="text-xs font-medium text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/projects/developer-console"
              prefetch={false}
              className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              How I built this site
            </Link>
          </nav>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
          <p>
            &copy; {year} {profile.displayName}. All rights reserved.
          </p>
          <p>{profile.role}</p>
        </div>
      </Reveal>
    </footer>
  );
}
