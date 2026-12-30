"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Shared repeating IntersectionObserver for bi-directional scroll reveals.
// Uses CSS transitions (via data-scroll-state) so reversals interpolate smoothly
// without snapping or flickering. Content stays visible when JS is unavailable.
let observer: IntersectionObserver | undefined;
let count = 0;

function applyState(
  el: HTMLElement,
  isIntersecting: boolean,
  rootTop: number,
  top: number,
) {
  if (isIntersecting) {
    if (el.dataset.scrollState !== "visible") {
      el.dataset.scrollState = "visible";
    }
    return;
  }
  const next = top < rootTop ? "exit-above" : "exit-below";
  if (el.dataset.scrollState !== next) {
    el.dataset.scrollState = next;
  }
}

function observe(node: HTMLElement) {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const rootTop = entry.rootBounds?.top ?? 0;
          applyState(
            el,
            entry.isIntersecting && entry.intersectionRatio > 0,
            rootTop,
            entry.boundingClientRect.top,
          );
        }
      },
      {
        threshold: [0, 0.08],
        rootMargin: "-6% 0px -6% 0px",
      },
    );
  }

  // Set accurate initial state immediately to avoid flash on mid-page reload.
  const rect = node.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const inView = rect.bottom > vh * 0.06 && rect.top < vh * 0.94;
  applyState(node, inView, vh * 0.06, rect.top);

  observer.observe(node);
  count++;
  return () => {
    observer?.unobserve(node);
    if (--count === 0) {
      observer?.disconnect();
      observer = undefined;
    }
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
    if (!node || kind === "group" || !("IntersectionObserver" in window))
      return;
    return observe(node);
  }, [kind]);

  const Tag = kind === "skill" || kind === "item" ? "li" : "div";
  const delayMs = index ? Math.min(index * 70, 420) : 0;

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
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
