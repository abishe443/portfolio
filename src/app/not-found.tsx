import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main
        id="main-content"
        className="flex flex-1 items-center justify-center border-b border-[var(--border)] px-5 py-24"
      >
        <div className="max-w-md rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] p-8 text-center">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
            Error 404
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            The page you requested does not exist or has not been published yet.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-sm bg-[var(--accent)] px-5 text-xs font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
