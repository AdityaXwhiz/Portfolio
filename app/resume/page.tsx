import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Download, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DisplayHeading, Eyebrow } from "@/components/ui/Typography";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Résumé — ${SITE_CONFIG.name}`,
  description:
    "One-page software engineering résumé for Aditya Singh — Full-Stack Developer & AWS Certified Solutions Architect – Associate.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main-content" className="pt-28 sm:pt-32">
        <Section spacing="compact" borderBottom>
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-4">
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to portfolio</span>
                </Link>
                <div>
                  <Eyebrow index="PDF">Curriculum Vitae</Eyebrow>
                  <DisplayHeading as="h1" variant="section" className="mt-2">
                    {SITE_CONFIG.name} — Résumé
                  </DisplayHeading>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {SITE_CONFIG.certifications.map((cert) => (
                      <a
                        key={cert.title}
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title} on Credly`}
                        className="group inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>{cert.title}</span>
                        <ArrowUpRight
                          className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.resumeUrl}
                  download={SITE_CONFIG.resumeFileName}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-ink bg-ink px-6 font-display text-sm font-medium text-canvas transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-hairline bg-surface px-5 font-display text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Raw PDF</span>
                </a>
              </div>
            </div>
          </Container>
        </Section>

        <Section spacing="compact">
          <Container>
            {/* Interactive PDF viewer on desktop */}
            <div className="hidden overflow-hidden rounded-2xl border border-hairline bg-white shadow-lg md:block">
              <iframe
                src={`${SITE_CONFIG.resumeUrl}#view=FitH`}
                title="Aditya Singh Résumé PDF"
                className="h-[84vh] min-h-[760px] w-full"
              />
            </div>

            {/* Crisp full-page preview on mobile (where native iframe PDF rendering varies) */}
            <div className="space-y-4 md:hidden">
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-hairline bg-white shadow-md"
              >
                <Image
                  src={SITE_CONFIG.resumePreviewImage}
                  alt="Aditya Singh Résumé"
                  width={1131}
                  height={1600}
                  priority
                  sizes="100vw"
                  className="h-auto w-full"
                />
              </a>
              <p className="text-center font-mono text-xs text-ink-muted">
                Tap the résumé or Download PDF above for full selectable text.
              </p>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
