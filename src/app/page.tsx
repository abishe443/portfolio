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
  function measure() {
    const positions = Array.from(words, (word, i) => {
      if (!targets[i]) return;
      const from = word.getBoundingClientRect();
      const to = targets[i].getBoundingClientRect();
      const ratio = parseFloat(getComputedStyle(targets[i]).fontSize) /
        parseFloat(getComputedStyle(word).fontSize);
      return { word, x: to.left - from.left, y: to.top - from.top, ratio };
    });
    for (const pos of positions) {
      if (!pos) continue;
      pos.word.style.setProperty("--dx", pos.x + "px");
      pos.word.style.setProperty("--dy", pos.y + "px");
      pos.word.style.setProperty("--ratio", pos.ratio);
    }
  }
  // Keep the signature and its landing targets on the same clock. On cold
  // loads the first few frames can be occupied by layout and hydration.
  const root = document.documentElement;
  const start = performance.now();
  let previous = 0;
  let smooth = 0;
  let frame = 0;
  function begin() {
    window.removeEventListener("portfolio-intro-ready", ready);
    cancelAnimationFrame(frame);
    clearTimeout(deadline);
    root.removeAttribute("data-intro-pending");
    if (intro.isConnected) measure();
  }
  function tick(time) {
    smooth = previous && time - previous < 36 && performance.now() - time < 36 ? smooth + 1 : 0;
    previous = time;
    if (!intro.isConnected || smooth >= 2 || performance.now() - start >= 450) begin();
    else frame = requestAnimationFrame(tick);
  }
  function ready() {
    frame = requestAnimationFrame(tick);
  }
  // Never wait indefinitely for the client bundle on slow connections.
  const deadline = setTimeout(begin, 450);
  root.setAttribute("data-intro-pending", "");
  window.addEventListener("portfolio-intro-ready", ready, { once: true });
  // Refine fallback font metrics only before the name starts moving.
  document.fonts.ready.then(() => {
    if (!root.hasAttribute("data-intro-pending") &&
        performance.now() - start < 1250 && intro.isConnected) measure();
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
        <Suspense fallback={null}>
          <About />
          <Skills />
          <Projects />
          <Education hasCV={hasCV} />
          <Journey />
          <OptionalSections />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
