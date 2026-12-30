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
      <Opening />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education hasCV={hasCV} />
        <Journey />
        <OptionalSections />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
