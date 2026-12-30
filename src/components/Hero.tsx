"use client";
import { Words } from "@/components/Words";

import { ArrowDownRight, ArrowDown, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { TerminalSquare } from "lucide-react";
import { Portrait } from "./Portrait";
import { SocialLinks } from "./SocialLinks";
import { AnimatedButton } from "@/components/AnimatedButton";
import { HeroReveal } from "@/components/MotionPrimitives";

function Typed({
  text,
  start,
  step = 10,
}: {
  text: string;
  start: number;
  step?: number;
}) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text, (char, i) => (
          <span
            className="glyph"
            key={i}
            style={{ animationDelay: `calc(var(--handoff, 0ms) + ${start + i * step}ms)` }}
          >
            {char}
          </span>
        ))}
      </span>
    </>
  );
}

function NameWave({ word, start = 0 }: { word: string; start?: number }) {
  return (
    <>
      {Array.from(word, (letter, index) => (
        <span
          aria-hidden="true"
          key={index}
          className="name-letter"
          style={{ animationDelay: start + index * 26 + "ms" }}
        >
          <span style={{ animationDelay: `calc(var(--handoff, 0ms) + ${start + index * 26}ms)` }}>{letter}</span>
        </span>
      ))}
    </>
  );
}

export function Hero({ hasCV: _hasCV }: { hasCV?: boolean } = {}) {
  void _hasCV;
  const nameParts = profile.displayName.split(" ");
  const firstName = nameParts[0] ?? profile.displayName;
  const lastName = nameParts.slice(1).join(" ");
  return (
    <section id="home" aria-labelledby="hero-heading" className="stage">
      <div className="stage-inner">
        <div className="stage-copy">
          {/* Step 2: Introduction Label */}
          <HeroReveal delay={0.08}>
            <p className="student-role">
              <span aria-hidden="true">&gt;_</span>
              <span className="type-role">
                <Typed text={profile.role} start={110} step={9} />
              </span>
            </p>
          </HeroReveal>

          {/* Step 3: Name */}
          <h1
            id="hero-heading"
            aria-label={profile.displayName}
            className="text-[var(--text)]"
          >
            <span className="hero-first" data-word="">
              <NameWave word={firstName} start={0} />
            </span>
            {lastName ? (
              <>
                {" "}
                <span className="hero-signature" data-word="">
                  <NameWave word={lastName} start={firstName.length * 26} />
                  <span className="terminal-caret" aria-hidden="true" />
                </span>
              </>
            ) : null}
          </h1>

          {/* Step 4: Subtitle & stack line */}
          <HeroReveal delay={0.28}>
            <p className="stage-intro">
              <Words>{profile.introduction}</Words>
            </p>
          </HeroReveal>
          <p className="type-skills text-balance font-mono text-xs mt-3 text-[var(--accent)]">
            <Typed text={profile.primaryFocus} start={460} step={12} />
          </p>

          {/* Step 6: Water-Wave CTA Buttons */}
          <div className="stage-actions mt-5 flex flex-wrap items-center gap-3">
            <HeroReveal delay={0.38} className="inline-flex">
              <AnimatedButton
                href="#skills"
                variant="primary"
                magnetic
                waterWave
              >
                <span>Explore Skills</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </AnimatedButton>
            </HeroReveal>
            <HeroReveal delay={0.46} className="inline-flex">
              <AnimatedButton href="#contact" variant="secondary" waterWave>
                <Mail
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[1px]"
                  aria-hidden="true"
                />
                <span>Contact Me</span>
              </AnimatedButton>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.54} className="hero-links">
            <SocialLinks mode="icons" />
            <button
              className="terminal-trigger"
              onClick={() => window.dispatchEvent(new Event("open-terminal"))}
            >
              <TerminalSquare size={17} aria-hidden />
              Terminal
            </button>
          </HeroReveal>
        </div>

        {/* Step 5: Profile Photograph */}
        <Portrait />

        <a className="scroll-link" href="#about">
          <ArrowDown size={16} aria-hidden className="scroll-link-arrow" />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
