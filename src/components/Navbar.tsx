"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navigationItems, profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigationItems.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled
          ? "border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm"
          : "border-transparent bg-[var(--bg)]",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[60] focus:rounded-sm focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-ink)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/#home"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em] text-[var(--text)]"
          aria-label={`${profile.displayName} — Home`}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-semibold text-[var(--accent)]">
            {profile.monogram}
          </span>
          <span className="hidden sm:inline">{profile.displayName}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navigationItems
            .filter((item) => item.id !== "contact")
            .map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "relative px-3 py-2 text-xs font-medium transition-colors duration-150",
                    isActive
                      ? "text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]",
                  )}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-3 bottom-0.5 h-[2px] bg-[var(--accent)]"
                    />
                  ) : null}
                </Link>
              );
            })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden h-9 items-center justify-center rounded-sm bg-[var(--accent)] px-4 text-xs font-medium text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-hover)] md:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8">
              {navigationItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`/${item.href}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center justify-between border-b border-[var(--border)] py-3.5 text-sm font-medium last:border-b-0",
                      isActive ? "text-[var(--accent)]" : "text-[var(--text)]",
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
