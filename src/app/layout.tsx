import { ConsoleTools } from "@/components/ConsoleTools";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile, siteConfig } from "@/data/profile";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./portfolio.css";
import { isValidExternalUrl } from "@/lib/utils";
import { themeInitScript } from "@/lib/theme";
import { ThemeProvider } from "@/components/ThemeProvider";
import { InteractiveBackground } from "@/components/InteractiveBackground";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  preload: false,
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const validSiteUrl = isValidExternalUrl(siteConfig.url)
  ? siteConfig.url
  : undefined;

// Ownership tokens are public meta values. Never expose account credentials.
const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const bing = process.env.BING_SITE_VERIFICATION?.trim();
const preview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  verification: preview ? undefined : {
    google: google || undefined,
    other: bing ? { "msvalidate.01": bing } : undefined,
  },
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: profile.fullName, ...(validSiteUrl ? { url: `${validSiteUrl}/` } : {}) }],
  creator: profile.fullName,
  publisher: profile.fullName,
  category: "portfolio",
  metadataBase: validSiteUrl ? new URL(validSiteUrl) : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    siteName: profile.fullName,
    url: validSiteUrl ? `${validSiteUrl}/` : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
  },
  robots: preview ? { index: false, follow: false } : {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang={siteConfig.language}
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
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
