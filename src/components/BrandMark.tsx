"use client";

import { useId } from "react";
import { strokes } from "@/lib/monogram";

function replay(mark: SVGSVGElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const timings = [[0, 420], [380, 260], [620, 240]];
  mark.querySelectorAll(".pen").forEach((pen, i) => {
    pen.getAnimations().forEach(animation => animation.cancel());
    const [delay, duration] = timings[i];
    pen.animate(
      [{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: 0.02 }, { strokeDashoffset: 0 }],
      { delay, duration, easing: "ease-in-out", fill: "backwards" },
    );
  });
}

export function BrandMark({ size = 44 }: { size?: number }) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size * 100 / 168}
      className="brand-mark"
      aria-hidden="true"
      viewBox="0 0 168 100"
      onPointerEnter={event => {
        if (event.pointerType === "mouse") replay(event.currentTarget);
      }}
      onPointerDown={event => {
        if (event.pointerType !== "mouse") replay(event.currentTarget);
      }}
    >
      {strokes.map(({ outline, pen }, index) => {
        const mask = id + "-pen-" + index;
        return (
          <g key={mask}>
            <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="168" height="100">
              <path className={"pen pen-" + index} d={pen} pathLength="1"
                stroke="white" strokeWidth="24" strokeLinecap="round" fill="none" />
            </mask>
            <path d={outline} mask={"url(#" + mask + ")"}
              fill={index ? "var(--accent)" : "var(--text)"} />
          </g>
        );
      })}
    </svg>
  );
}
