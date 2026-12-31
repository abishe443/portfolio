"use client";
import {
  onScrollFrame,
  requestScrollFrame as scheduleScroll,
} from "@/lib/scrollFrame";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navigationItems, profile } from "@/data/profile";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const desktopNavItems = navigationItems.filter((item) => item.id !== "contact");

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const threshold = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    // A closed mobile drawer has no visible active link. Observe the
    // header threshold instead of re-rendering the menu at each section.
    const desktop = matchMedia("(min-width: 64rem)");
    const marker = threshold.current;
    const edge = marker && "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setScrolled(entry.boundingClientRect.bottom < 0))
      : null;
    if (edge && marker) edge.observe(marker);
    let offsets: number[] = [];
    let height = 0;
    let previous = "";
    function sync() {
      const y = window.scrollY;
      if (!edge) setScrolled(y > 12);
      let current = sections[0].id;
      for (let i = 0; i < offsets.length && offsets[i] <= y + 110; i++)
        current = sections[i].id;
      if (y >= height - innerHeight - 2) {
        const target = sections.findIndex(
          (section) => "#" + section.id === location.hash,
        );
        current =
          target >= 0 && offsets[target] >= y + 64
            ? sections[target].id
            : "contact";
      }
      if (previous !== current) {
        previous = current;
        setActiveId(current);
      }
    }

    // Recalculate on layout changes, never on every scroll tick.
    function measure() {
      if (!desktop.matches && !mobileOpen && edge) return;
      offsets = sections.map(
        (section) => section.getBoundingClientRect().top + scrollY,
      );
      height = document.documentElement.scrollHeight;
      scheduleScroll();
    }
    const observer = new ResizeObserver(measure);
    sections.forEach((section) => observer.observe(section));
    observer.observe(document.body);
    let stopScroll: (() => void) | undefined;
    function subscribe() {
      stopScroll?.();
      stopScroll = undefined;
      if (!desktop.matches && !mobileOpen && edge) return;
      previous = "";
      stopScroll = onScrollFrame(sync);
      measure();
    }
    subscribe();
    desktop.addEventListener("change", subscribe);
    window.addEventListener("resize", scheduleScroll);
    window.addEventListener("hashchange", scheduleScroll);
    return () => {
      desktop.removeEventListener("change", subscribe);
      window.removeEventListener("resize", scheduleScroll);
      edge?.disconnect();
      observer.disconnect();
      stopScroll?.();
      window.removeEventListener("hashchange", scheduleScroll);
    };
  }, [mobileOpen]);

  // Glide the active-section underline cleanly via GPU transform only.
  useEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const updateIndicator = () => {
      if (!matchMedia("(min-width: 64rem)").matches) return;
      const activeLink = nav.querySelector<HTMLAnchorElement>(
        `a[data-nav-id="${activeId}"]`,
      );
      if (!activeLink) {
        indicator.style.opacity = "0";
        return;
      }
      const left = activeLink.offsetLeft + 12;
      const width = Math.max(0, activeLink.offsetWidth - 24);
      indicator.style.opacity = "1";
      indicator.style.transform = `translate3d(${left}px, 0, 0) scaleX(${width / 100})`;
    };

    updateIndicator();
    const ro = new ResizeObserver(updateIndicator);
    ro.observe(nav);
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeId]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")
        setMobileOpen(false);
      if (event.key === "Escape") {
        setMobileOpen(false);
        document
          .querySelector<HTMLButtonElement>(
            "[aria-controls=mobile-navigation-drawer]",
          )
          ?.focus();
      }
    };
    const desktop = matchMedia("(min-width: 64rem)");
    const close = () => setMobileOpen(false);
    const previous = document.body.style.overflow;
    const header = document.getElementById("mobile-navigation-drawer")?.closest("header");
    function onFocus(event: FocusEvent) {
      if (event.target instanceof Node && !header?.contains(event.target)) close();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("focusin", onFocus);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", close);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
    <span aria-hidden="true" ref={threshold} className="pointer-events-none absolute top-0 h-[12px] w-px" />
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-[var(--bg)] transition-colors duration-200",
        scrolled ? "border-[var(--border-strong)]" : "border-[var(--border)]",
      )}
    >
      {/* Subtle scroll progress indicator */}
      <div
        aria-hidden="true"
        className="page-progress pointer-events-none absolute inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)]"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-ink)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/#home"
          aria-label="Abishek Khanal Home"
          className="home-link group relative flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em] text-[var(--text)]"
        >
          <span className="nav-signature"><BrandMark size={56} /></span>
          <span data-scrolled={scrolled} className="nav-name font-display text-[14px] font-bold tracking-[-0.035em] group-hover:text-[var(--accent)] sm:text-[16px]">
            {profile.displayName}
          </span>
          <span className="sr-only">Home</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden items-center gap-1 lg:ml-auto lg:mr-8 lg:flex"
        >
          {desktopNavItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                data-nav-id={item.id}
                href={`/${item.href}`}
                className={cn(
                  "relative rounded-md px-3 py-2 text-[12.5px] font-medium transition-colors duration-150",
                  isActive
                    ? "text-[var(--text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]",
                )}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="nav-active-glide pointer-events-none absolute bottom-0.5 left-0 h-[2px] w-[100px] origin-left rounded-full bg-[var(--accent)] opacity-0"
          />
        </nav>

        <div className="nav-tools flex items-center gap-2.5">
          <button
            className="cmd-trigger"
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => {
              setMobileOpen(false);
              window.dispatchEvent(new Event("open-commands"));
            }}
          >
            <span>Ctrl</span>
            <kbd>K</kbd>
            <span className="sr-only"> Open command menu</span>
          </button>
          <ThemeToggle />
          <Link
            href="/#contact"
            aria-current={activeId === "contact" ? "location" : undefined}
            className="hidden h-10 items-center justify-center rounded-full bg-[var(--accent)] px-4 text-[12.5px] font-semibold text-[var(--accent-ink)] transition-[background-color,transform] duration-200 hover:-translate-y-[1px] hover:bg-[var(--accent-hover)] active:translate-y-0 lg:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] transition-[border-color,color,transform] duration-150 hover:border-[var(--accent-border)] hover:text-[var(--accent)] active:scale-95 lg:hidden cursor-pointer"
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
      {mobileOpen ? (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="drawer max-h-[calc(100dvh-65px)] overflow-y-auto border-t border-[var(--border)] bg-[var(--bg)] lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {navigationItems.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    setMobileOpen(false);
                  }}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between border-b border-[var(--border)] py-2.5 text-sm font-medium last:border-b-0 transition-colors duration-150",
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text)] hover:text-[var(--accent)]",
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
        </nav>
      ) : null}
    </header>
    </>
  );
}
