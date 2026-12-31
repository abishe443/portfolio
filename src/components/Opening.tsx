"use client";

import { useEffect, useRef, useState } from "react";
import { strokes } from "@/lib/monogram";
import { NameMark } from "./NameMark";

// Split the A at its turn. Each moving window exposes a stationary piece
// of the original artwork without repainting an SVG mask on every frame.
const signature = [
  "M8 79C34 85 57 30 87 13L83 21C59 41 33 100 8 79Z",
  "M87 13C97 8 95 18 91 28L76 75L64 85L83 21L82 21Z",
  strokes[1].outline,
  strokes[2].outline,
];

export function Opening() {
  const curtain = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    // CSS can finish before React hydrates on a slow connection.
    const finished = curtain.current && getComputedStyle(curtain.current).opacity === "0";
    if (finished || motion.matches || location.hash || window.scrollY > 0) {
      setDone(true);
      return;
    }
    const skip = () => setDone(true);
    const width = window.innerWidth;
    // Browser chrome and the initial mobile viewport can fire a resize
    // without changing the layout. Only cancel a flight on a real reflow.
    const resize = () => {
      if (window.innerWidth !== width) skip();
    };
    const events = ["keydown", "pointerdown", "wheel", "focusin", "scroll", "hashchange"];
    window.addEventListener("resize", resize);
    events.forEach(event => window.addEventListener(event, skip, { passive: true }));
    motion.addEventListener("change", skip);
    return () => {
      window.removeEventListener("resize", resize);
      events.forEach(event => window.removeEventListener(event, skip));
      motion.removeEventListener("change", skip);
    };
  }, [done]);

  if (done) return null;
  return (
    <div
      ref={curtain}
      aria-hidden="true"
      className="opening"
      onAnimationEnd={event => {
        // The ::before curtain also reports animationend on this div.
        // Keep the travelling marks alive through the landing crossfade.
        if (event.target === event.currentTarget && event.animationName === "finish-opening") {
          setDone(true);
        }
      }}
    >
      <div className="opening-dock">
        <div className="opening-signature">
          {signature.map((outline, index) => (
            <div className="ink-window" key={index}>
              <div className="ink-stroke">
                <svg width="168" height="100" viewBox="0 0 168 100">
                  <path d={outline} fill={index < 2 ? "var(--text)" : "var(--accent)"} />
                </svg>
              </div>
            </div>
          ))}
          <svg className="ink-guide" width="168" height="100" viewBox="0 0 168 100">
            {strokes.map(({ outline }, i) => (
              <path key={i} d={outline} fill={i ? "var(--accent)" : "var(--text)"} />
            ))}
          </svg>
        </div>
      </div>
      <div className="opening-copy">
        <div className="opening-name">
          {([0, 1] as const).map(part => (
            <span key={part} suppressHydrationWarning>
              <span className="flying-word"><NameMark part={part} /></span>
            </span>
          ))}
        </div>
        <div className="opening-caption">
          <div className="opening-role font-mono">Cloud Computing <span>|</span> Full-Stack Development</div>
          <div className="opening-line" />
        </div>
      </div>
    </div>
  );
}
