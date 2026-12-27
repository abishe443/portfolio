"use client";

import Image from "next/image";
import { ArrowDownRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { featuredSkillNames } from "@/data/skills";
import { HeroReveal } from "@/components/MotionPrimitives";
import { isValidEmail, isValidExternalUrl } from "@/lib/utils";

function SocialIcon({ id }: { id: "email" | "github" | "linkedin" }) {
  if (id === "email") return <Mail className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "github") return <Github className="h-3.5 w-3.5" aria-hidden="true" />;
  return <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />;
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Identity Column */}
          <div className="lg:col-span-8">
            <HeroReveal delay={0}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--text-muted)] uppercase">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{profile.role}</span>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.05}>
              <h1
                id="hero-heading"
                className="text-4xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
              >
                {profile.displayName}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.1}>
              <p className="mt-6 max-w-[60ch] text-base leading-[1.7] text-[var(--text-muted)] sm:text-lg">
                {profile.introduction}
              </p>
            </HeroReveal>

            {/* Primary CTAs */}
            <HeroReveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-11 items-center gap-2 rounded-sm bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Contact Me
                </a>
                {profile.cv.isAvailable ? (
                  <a
                    href={profile.cv.filePath}
                    download
                    className="inline-flex h-11 items-center gap-2 rounded-sm border border-[var(--border)] bg-transparent px-4 text-sm font-medium text-[var(--text)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{profile.cv.label}</span>
                  </a>
                ) : (
                  <span
                    className="inline-flex h-11 items-center gap-2 rounded-sm border border-dashed border-[var(--border-strong)] px-4 font-mono text-[11px] font-medium text-[var(--text-muted)]"
                    title="Add your PDF at public/cv/abishek-khanal-cv.pdf and enable avatar/cv in src/data/profile.ts"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.cv.placeholderLabel}</span>
                  </span>
                )}
              </div>
            </HeroReveal>

            {/* Social / Contact Links */}
            <HeroReveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border)] pt-6">
                <span className="font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Profiles
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {profile.contactChannels.map((channel) => {
                    const isConfigured =
                      channel.id === "email"
                        ? isValidEmail(channel.value)
                        : isValidExternalUrl(channel.value);

                    if (isConfigured) {
                      const href =
                        channel.id === "email"
                          ? `${channel.hrefPrefix ?? "mailto:"}${channel.value}`
                          : channel.value;
                      return (
                        <a
                          key={channel.id}
                          href={href}
                          target={channel.id === "email" ? undefined : "_blank"}
                          rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                        >
                          <SocialIcon id={channel.id} />
                          <span>{channel.label}</span>
                        </a>
                      );
                    }

                    return (
                      <a
                        key={channel.id}
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                        title={`${channel.label} link not added yet — editable in src/data/profile.ts`}
                      >
                        <SocialIcon id={channel.id} />
                        <span>{channel.label}</span>
                        <span className="rounded-sm border border-dashed border-[var(--border-strong)] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.05em]">
                          Soon
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </HeroReveal>

            {/* Featured Skills Strip */}
            <HeroReveal delay={0.25}>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="mr-1 font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Focus
                </span>
                {featuredSkillNames.map((name) => (
                  <span
                    key={name}
                    className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text)]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </HeroReveal>
          </div>

          {/* Framed Portrait / Monogram Column */}
          <HeroReveal delay={0.12} className="lg:col-span-4">
            <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)]">
              <div className="relative aspect-[4/3.6] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
                {profile.avatar.isAvailable && profile.avatar.src ? (
                  <Image
                    src={profile.avatar.src}
                    alt={profile.avatar.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-[66%_45%]"
                  />
                ) : (
                  <div className="swiss-grid-pattern flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono text-3xl font-semibold tracking-[-0.04em] text-[var(--accent)]">
                      {profile.monogram}
                    </div>
                    <p className="mt-5 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      Portrait Placeholder
                    </p>
                    <p className="mt-1.5 max-w-[24ch] text-xs text-[var(--text-muted)]">
                      Add your photo in <code className="font-mono text-[11px]">public/images</code>
                    </p>
                  </div>
                )}
              </div>
              <dl className="grid grid-cols-2 divide-x divide-[var(--border)] text-xs">
                <div className="p-3.5">
                  <dt className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    Degree
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--text)]">BIT (In Progress)</dd>
                </div>
                <div className="p-3.5">
                  <dt className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    Direction
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--text)]">{profile.careerGoal}</dd>
                </div>
              </dl>
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}
