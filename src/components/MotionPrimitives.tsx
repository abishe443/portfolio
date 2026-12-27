"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const swissEase = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

/**
 * Restrained Swiss-style entrance reveal.
 * Automatically disabled when the user prefers reduced motion (via MotionConfig).
 */
export function Reveal({ children, delay = 0, className, y = 14 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: swissEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Immediate mount reveal for above-the-fold hero elements. */
export function HeroReveal({ children, delay = 0, className, y = 12 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: swissEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
