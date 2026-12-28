"use client";

import { useRef, useId } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const changing = useRef(false);
  const mask = useId();
  async function change(button: HTMLButtonElement) {
    if (changing.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      toggleTheme();
      return;
    }
    changing.current = true;
    button.setAttribute("aria-busy", "true");
    try {
      const fade = async () => {
        toggleTheme();
        if (document.body.animate)
          await document.body
            .animate([{ opacity: 0.78 }, { opacity: 1 }], { duration: 180 })
            .finished.catch(() => {});
      };
      if (
        !document.startViewTransition ||
        !CSS.supports("selector(::view-transition-new(root))") ||
        !("pseudoElement" in KeyframeEffect.prototype)
      ) {
        await fade();
        return;
      }
      const rect = button.getBoundingClientRect();
      const x = rect.left + rect.width / 2,
        y = rect.top + rect.height / 2;
      const radius = Math.ceil(
        Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
      );
      const center = x + "px " + y + "px";
      // Keep geometry local to the snapshot instead of invalidating inherited properties across the page.
      const transition = document.startViewTransition(() =>
        flushSync(toggleTheme),
      );
      const reduced = matchMedia("(prefers-reduced-motion:reduce)");
      const skip = () => transition.skipTransition();
      reduced.addEventListener("change", skip, { once: true });
      try {
        await transition.ready;
        document.documentElement.animate(
          {
            clipPath: [
              "circle(0px at " + center + ")",
              "circle(" + radius + "px at " + center + ")",
            ],
          },
          {
            duration: 1000,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
            fill: "backwards",
          },
        );
      } catch {
        transition.skipTransition();
      }
      await transition.finished.finally(() =>
        reduced.removeEventListener("change", skip),
      );
    } finally {
      button.removeAttribute("aria-busy");
      changing.current = false;
    }
  }
  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      className="theme-switch"
      data-theme-toggle
      aria-label={label}
      title={label}
      onClick={(e) => change(e.currentTarget)}
    >
      <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
        <mask id={mask}>
          <rect width="24" height="24" fill="white" />
          <circle className="cutout" cx="17" cy="7" r="8" fill="black" />
        </mask>
        <circle
          className="disc"
          mask={`url(#${mask})`}
          cx="12"
          cy="12"
          r="9"
          fill="currentColor"
        />
        <path
          className="rays"
          d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
