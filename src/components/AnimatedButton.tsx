"use client";

import {
  useEffect,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  magnetic?: boolean;
  waterWave?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Interactive button / anchor with:
 * - Optional smooth water-wave hover & touch effect (direct CSS custom props, zero re-renders)
 * - Optional restrained magnetic pull (max ±3px, fine-pointer desktop only)
 * - Accessible focus states and full prefers-reduced-motion compliance
 */
export function AnimatedButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  download,
  target,
  rel,
  magnetic = false,
  waterWave = false,
  type = "button",
  disabled = false,
  ariaLabel,
}: AnimatedButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const waveTimerRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      window.clearTimeout(waveTimerRef.current);
    };
  }, []);

  const updatePointerCoords = (event: PointerEvent<HTMLElement>) => {
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    node.style.setProperty("--wx", `${x.toFixed(1)}px`);
    node.style.setProperty("--wy", `${y.toFixed(1)}px`);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (!waterWave || disabled) return;
    updatePointerCoords(event);
    elRef.current?.setAttribute("data-wave", "active");
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!waterWave || disabled || event.pointerType === "touch") return;
    updatePointerCoords(event);
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (!waterWave || disabled) return;
    window.clearTimeout(waveTimerRef.current);
    updatePointerCoords(event);
    const node = elRef.current;
    if (!node) return;
    node.setAttribute("data-wave", "active");
    if (event.pointerType === "touch") {
      // Keep the liquid wave visible smoothly during a touch tap.
      waveTimerRef.current = window.setTimeout(() => {
        node.removeAttribute("data-wave");
      }, 780);
    }
  };

  const handlePointerLeave = () => {
    if (!waterWave) return;
    window.clearTimeout(waveTimerRef.current);
    elRef.current?.removeAttribute("data-wave");
  };

  const variantClasses = waterWave
    ? variant === "primary"
      ? "water-cta water-cta--primary"
      : variant === "secondary"
        ? "water-cta water-cta--secondary"
        : "water-cta water-cta--ghost"
    : {
        primary:
          "bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] hover:-translate-y-[1px]",
        secondary:
          "border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text)] hover:-translate-y-[1px] hover:border-[var(--accent-border)] hover:bg-[var(--surface-solid)] hover:text-[var(--accent)] dark:hover:bg-[rgba(30,41,59,0.85)]",
        ghost:
          "border border-[var(--border)] bg-transparent text-[var(--text)] hover:-translate-y-[1px] hover:border-[var(--border-strong)] hover:bg-[var(--surface)]",
      }[variant];

  const baseClasses = cn(
    "group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-[9px] px-4.5 text-[13.5px] font-semibold tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.975] disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer",
    variantClasses,
    className,
  );

  const waveOverlay = waterWave ? (
    <>
      <span className="water-cta-glow" aria-hidden="true" />
      <span className="water-cta-wave" aria-hidden="true" />
      <span className="water-cta-wave water-cta-wave--crest" aria-hidden="true" />
    </>
  ) : null;

  if (href) {
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        data-magnetic={magnetic || undefined}
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        onClick={onClick}
        className={baseClasses}
      >
        {waveOverlay}
        <span className="water-cta-label relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      data-magnetic={magnetic || undefined}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      onClick={onClick}
      className={baseClasses}
    >
      {waveOverlay}
      <span className="water-cta-label relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
