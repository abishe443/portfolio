"use client";
import { useId } from "react";
function replay(mark: SVGSVGElement) {
  for (const animation of mark.getAnimations({ subtree: true })) {
    animation.currentTime = 0;
    animation.play();
  }
}
export function BrandMark({ size = 38 }: { size?: number }) {
  const ink = useId();
  return (
    <svg
      width={size}
      height={size}
      className="brand-mark"
      aria-hidden="true"
      viewBox="0 0 100 100"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") replay(e.currentTarget);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") replay(e.currentTarget);
      }}
    >
      <defs>
        <linearGradient
          id={ink}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="100"
          y2="100"
        >
          <stop stopColor="#22D3EE" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="96" rx="24" fill="#0B0F14" />
      <g
        stroke={"url(#" + ink + ")"}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      >
        <path
          pathLength="1"
          d="M16 78C34 68 52 38 64 16C62 36 56 66 64 76C69 81 76 74 82 66"
        />
        <path pathLength="1" d="M28 58C44 52 66 54 90 44" />
      </g>
    </svg>
  );
}
