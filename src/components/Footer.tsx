import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { navigationItems, profile } from "@/data/profile";
import { isValidEmail, isValidExternalUrl } from "@/lib/utils";

function FooterIcon({ id }: { id: "email" | "github" | "linkedin" }) {
  if (id === "email") return <Mail className="h-4 w-4" aria-hidden="true" />;
  if (id === "github") return <Github className="h-4 w-4" aria-hidden="true" />;
  return <Linkedin className="h-4 w-4" aria-hidden="true" />;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--surface)]/50">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--text)]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono text-[11px] font-semibold text-[var(--accent)]">
                {profile.monogram}
              </span>
              <span>{profile.displayName}</span>
            </div>
            <p className="mt-3 max-w-[38ch] text-xs leading-relaxed text-[var(--text-muted)]">
              {profile.footerStatement}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-4 md:items-start"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={`/${item.href}`}
                className="text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-start gap-3 md:col-span-3 md:justify-end">
            {profile.contactChannels.map((channel) => {
              const isConfigured =
                channel.id === "email"
                  ? isValidEmail(channel.value)
                  : isValidExternalUrl(channel.value);

              if (isConfigured) {
                const href =
                  channel.id === "email"
                    ? `${channel.hrefPrefix ?? "mailto:"}${channel.value}`
                    : channel.value;
                return (
                  <a
                    key={channel.id}
                    href={href}
                    target={channel.id === "email" ? undefined : "_blank"}
                    rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                    aria-label={channel.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <FooterIcon id={channel.id} />
                  </a>
                );
              }

              return (
                <Link
                  key={channel.id}
                  href="/#contact"
                  aria-label={`${channel.label} (placeholder — not added yet)`}
                  title={`${channel.label} not added yet`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-dashed border-[var(--border-strong)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FooterIcon id={channel.id} />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-6 font-mono text-[11px] text-[var(--text-muted)]">
          <p>
            &copy; {year} {profile.displayName}. All rights reserved.
          </p>
          <p>{profile.role}</p>
        </div>
      </div>
    </footer>
  );
}
