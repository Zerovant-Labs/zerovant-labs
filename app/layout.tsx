import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Inter, IBM_Plex_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { SITE_CONFIG } from "@/lib/content/site";
import { getSiteUrl } from "@/lib/utils";
import {
  THEME_INIT_SCRIPT,
  ThemeProvider,
} from "@/components/layout/theme-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  weight: "variable",
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Zerovant Labs — Secure Protocols & Privacy-Preserving Credit",
    template: "%s — Zerovant Labs",
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: "Zerovant Labs",
    description: SITE_CONFIG.description,
    type: "website",
    siteName: "Zerovant Labs",
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zerovant Labs",
  description: SITE_CONFIG.description,
  email: SITE_CONFIG.contactEmail,
  url: SITE_CONFIG.intendedDomain,
  sameAs: [SITE_CONFIG.githubOrg, SITE_CONFIG.zekcapUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-md focus:bg-[var(--bg-inverse)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--text-on-inverse)]"
        >
          Skip to main content
        </a>

        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
