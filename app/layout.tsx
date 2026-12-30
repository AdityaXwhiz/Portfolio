import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { ScrollProgressRail } from "@/components/motion/ScrollProgressRail";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { SkipLink } from "@/components/ui/SkipLink";
import { fontVariablesClassName } from "@/lib/fonts";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF9F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F17" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.headlineTitle}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.positioning,
  keywords: [
    "Aditya Singh",
    "Full-Stack Developer",
    "AWS Certified Solutions Architect Associate",
    "AWS Certified Cloud Practitioner",
    "Backend Engineering",
    "System Design",
    "PostgreSQL",
    "Redis",
    "k6",
    "Next.js",
    "Node.js",
    "Software Engineering Intern",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.social.github }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${SITE_CONFIG.name} — Portfolio`,
    title: `${SITE_CONFIG.name} — Software Developer`,
    description: SITE_CONFIG.positioning,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Software Developer`,
    description: SITE_CONFIG.positioning,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.name,
  jobTitle: "Full-Stack Software Developer",
  description: SITE_CONFIG.positioning,
  url: SITE_CONFIG.siteUrl,
  email: `mailto:${SITE_CONFIG.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: SITE_CONFIG.education.institution,
  },
  hasCredential: SITE_CONFIG.certifications.map((cert) => ({
    "@type": "EducationalOccupationalCredential",
    name: cert.title,
    url: cert.credentialUrl,
    recognizedBy: {
      "@type": "Organization",
      name: cert.issuer,
    },
  })),
  sameAs: [
    SITE_CONFIG.social.github,
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.leetcode,
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={fontVariablesClassName}
    >
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-canvas font-serif text-body text-ink antialiased">
        <ThemeProvider>
          <SkipLink />
          <SmoothScrollProvider>
            <ScrollProgressRail />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
