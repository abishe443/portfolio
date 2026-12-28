import { ConsoleTools } from "@/components/ConsoleTools";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/data/profile";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/profile";
import { buildPersonJsonLd } from "@/lib/seo";
import { isValidExternalUrl } from "@/lib/utils";
import { themeInitScript } from "@/lib/theme";
import { ThemeProvider } from "@/components/ThemeProvider";
import { InteractiveBackground } from "@/components/InteractiveBackground";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const validSiteUrl = isValidExternalUrl(siteConfig.url)
  ? siteConfig.url
  : undefined;

export const metadata: Metadata = {
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  metadataBase: validSiteUrl ? new URL(validSiteUrl) : undefined,
  alternates: validSiteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    siteName: "Abishek Khanal",
    url: validSiteUrl,
  },
  twitter: {
    card: "summary",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = buildPersonJsonLd();

  return (
    <html
      lang={siteConfig.language}
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body id="page-start" className="min-h-screen antialiased">
        <ThemeProvider>
          <InteractiveBackground />
          {children}
          <ConsoleTools
            hasCV={existsSync(
              join(process.cwd(), "public", profile.cv.filePath),
            )}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
