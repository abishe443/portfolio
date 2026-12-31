"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Keep observing each stable wrapper so re-entry works in both directions.
let observer: IntersectionObserver | undefined;
let viewport: IntersectionObserver | undefined;

function observe(node: HTMLElement) {
  // Keep the original inset trigger. Once the wrapper and its moving
  // child are fully outside the screen, finish the invisible exit.
  viewport ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
    }
  }, { rootMargin: "32px 0px" });
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      const above = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
      // Do not animate dozens of offscreen exits during initial setup.
      if (entry.isIntersecting && !el.hasAttribute("data-seen")) el.dataset.seen = "";
      el.dataset.scrollState = entry.isIntersecting
        ? "visible"
        : above ? "exit-above" : "exit-below";
    }
  }, { rootMargin: "-6% 0px" });
  observer.observe(node);
  viewport.observe(node);
  return () => {
    observer?.unobserve(node);
    viewport?.unobserve(node);
  };
}

export function Reveal({
  children,
  className,
  kind = "text",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  kind?: "heading" | "card" | "text" | "skill" | "group" | "item";
  index?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches || kind === "group" || !("IntersectionObserver" in window))
      return;
    return observe(node);
  }, [kind]);

  const Tag = kind === "skill" || kind === "item" ? "li" : "div";
  const delayMs = kind === "heading" ? 0 : 100 + Math.min(index * 55, 220);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      data-reveal={kind}
      className={className}
    >
      <div
        className="entry-motion"
        style={
          delayMs
            ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
            : undefined
        }
      >
        {children}
      </div>
    </Tag>
  );
}

export function HeroReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={className ? `hero-reveal ${className}` : "hero-reveal"}
      style={delay ? { animationDelay: `calc(var(--handoff, 0ms) + ${delay}s)` } : undefined}
    >
      {children}
    </div>
  );
}
