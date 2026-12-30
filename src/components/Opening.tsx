"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export function Monogram() {
  return (
    <svg viewBox="0 0 100 72" width="88" height="64" fill="none" aria-hidden="true">
      <path d="M5 63 27 9h3l22 54M13 45h30" stroke="currentColor" strokeWidth="6" />
      <path d="M54 8v55M55 40 91 9M68 29l26 33" stroke="var(--mark-color, #22d3ee)" strokeWidth="6" />
    </svg>
  );
}

export function Opening() {
  const curtain = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    // CSS can finish before React hydrates on a slow connection.
    const finished = curtain.current && getComputedStyle(curtain.current).visibility === "hidden";
    if (finished || motion.matches || location.hash || window.scrollY > 0) {
      setDone(true);
      return;
    }
    const skip = () => setDone(true);
    const events = ["keydown", "pointerdown", "wheel", "focusin", "scroll", "hashchange"];
    events.forEach(event => window.addEventListener(event, skip, { passive: true }));
    motion.addEventListener("change", skip);
    return () => {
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
        if (event.target === event.currentTarget) setDone(true);
      }}
    >
      <div className="opening-copy">
        <Monogram />
        <div className="opening-name font-display">
          {profile.displayName.split(" ").map(word => <span key={word}>{word}</span>)}
        </div>
        <div className="opening-role font-mono">Cloud Computing <span>|</span> Full-Stack Development</div>
        <div className="opening-line" />
      </div>
    </div>
  );
}
