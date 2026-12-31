import { buildSiteJsonLd, safeJsonLdStringify } from "@/lib/seo";
import { Suspense } from "react";
import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile, siteConfig } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { Opening } from "@/components/Opening";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Journey } from "@/components/Journey";
import { OptionalSections } from "@/components/OptionalSections";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

// Run as soon as the hero markup arrives, before hydration can interrupt the
// flight. Only the two decorative wrappers receive inline position variables.
const positionIntro = `(() => {
  if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = document.querySelectorAll("#hero-heading [data-word]");
  const words = document.querySelectorAll(".opening-name > span");
  const intro = document.querySelector(".opening");
  if (!intro || words.length !== 2 || targets.length !== 2) return;
  let landing;
  function measure() {
    const positions = Array.from(words, (word, i) => {
      const from = word.getBoundingClientRect();
      const to = targets[i].getBoundingClientRect();
      const ratio = parseFloat(getComputedStyle(targets[i]).fontSize) /
        parseFloat(getComputedStyle(word).fontSize);
      return { word, x: to.left - from.left, y: to.top - from.top, ratio };
    });
    const flight = landing && words[0].firstElementChild.getAnimations?.()
      .find(animation => animation.animationName === "name-flight");
    if (landing && (flight?.effect.getComputedTiming().progress ?? 1) > 0.23) {
      // On narrow screens a font swap can change the role's line count.
      // Adjust the independent translate layer, never restart the flight.
      positions.forEach((pos, i) => {
        pos.word.style.setProperty("--landing-shift",
          (pos.x - landing[i].x) + "px " + (pos.y - landing[i].y) + "px");
      });
      return;
    }
    landing = positions;
    for (const pos of positions) {
      pos.word.style.setProperty("--dx", pos.x + "px");
      pos.word.style.setProperty("--dy", pos.y + "px");
      pos.word.style.setProperty("--ratio", pos.ratio);
    }
  }
  // ResizeObserver runs after layout but before paint. Avoid forcing the
  // browser to lay out a partially parsed document or waiting for React.
  if (!("ResizeObserver" in window)) {
    requestAnimationFrame(measure);
    return;
  }
  const sizes = new ResizeObserver(() => {
    if (!intro.isConnected) return sizes.disconnect();
    measure();
  });
  sizes.observe(intro);
  sizes.observe(targets[0].closest(".stage-copy"));
  sizes.observe(document.querySelector(".stage .student-role"));
  sizes.observe(words[0].closest(".opening-copy"));
  intro.addEventListener("animationend", event => {
    if (event.animationName === "finish-opening") sizes.disconnect();
  });
})();`;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    siteName: profile.fullName,
    url: "/",
  },
};

export default function HomePage() {
  const hasCV = existsSync(join(process.cwd(), "public", profile.cv.filePath));
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(buildSiteJsonLd()) }}
      />
      <Opening />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <script dangerouslySetInnerHTML={{ __html: positionIntro }} />
        {/* Separate hydration boundaries let React yield between sections
            while keeping the full page in the server-rendered HTML. */}
        <Suspense fallback={null}><About /></Suspense>
        <Suspense fallback={null}><Skills /></Suspense>
        <Suspense fallback={null}><Projects /></Suspense>
        <Suspense fallback={null}><Education hasCV={hasCV} /></Suspense>
        <Suspense fallback={null}><Journey /></Suspense>
        <Suspense fallback={null}><OptionalSections /></Suspense>
        <Suspense fallback={null}><Contact /></Suspense>
      </main>
      <Footer />
    </div>
  );
}
