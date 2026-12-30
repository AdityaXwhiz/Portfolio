"use client";

import { ArrowUpRight, Download, ExternalLink, Eye, FileText, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { SpatialSurface } from "@/components/motion/SpatialSurface";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DisplayHeading, Eyebrow } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { SITE_CONFIG } from "@/lib/site-config";

const EDUCATION_HIGHLIGHT = {
  label: "Education",
  value: `${SITE_CONFIG.education.degree} · CGPA ${SITE_CONFIG.education.cgpa}`,
  sub: `${SITE_CONFIG.education.institution} (${SITE_CONFIG.education.period})`,
} as const;

const SYSTEMS_HIGHLIGHT = {
  label: "Verified Systems",
  value: "Nestly (658.66 RPS · 240 tests) & AURA (Gemini Flash · Docker)",
  sub: "Plus 170+ LeetCode problems solved in Java · Rating 1,450",
} as const;

export function ResumeSection() {
  const [viewerMode, setViewerMode] = useState<"preview" | "pdf">("preview");

  return (
    <Section
      id="resume"
      surface="subtle"
      spacing="default"
      borderTop
      borderBottom
      ariaLabelledBy="resume-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Summary & One-Click Actions */}
          <Reveal variant="rise" className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <Eyebrow index="04">Résumé</Eyebrow>
              <DisplayHeading as="h2" variant="section" id="resume-heading">
                One-page engineering résumé.
              </DisplayHeading>
              <p className="editorial-measure font-serif text-base leading-relaxed text-ink-muted">
                Ready for quick recruiter review — inspect it inline right here, open the
                interactive PDF viewer, or download a clean copy in one click.
              </p>
            </div>

            {/* Structured Recruiter Snapshot */}
            <dl className="divide-y divide-hairline rounded-2xl border border-hairline bg-surface p-5 dark:border-white/[0.09] dark:bg-[#121824]">
              <div className="py-3.5 first:pt-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {EDUCATION_HIGHLIGHT.label}
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-ink">
                  {EDUCATION_HIGHLIGHT.value}
                </dd>
                <dd className="mt-0.5 font-serif text-xs text-ink-muted">
                  {EDUCATION_HIGHLIGHT.sub}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  Certifications · Credly Verified
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {SITE_CONFIG.certifications.map((cert) => (
                    <a
                      key={cert.title}
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} on Credly`}
                      className="group inline-flex items-center gap-1 rounded-full border border-hairline bg-canvas px-2.5 py-1 font-display text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{cert.shortTitle}</span>
                      <ArrowUpRight
                        className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </dd>
                <dd className="mt-1 font-serif text-xs text-ink-muted">
                  Amazon Web Services · Public badge verification links
                </dd>
              </div>

              <div className="py-3.5 last:pb-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {SYSTEMS_HIGHLIGHT.label}
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-ink">
                  {SYSTEMS_HIGHLIGHT.value}
                </dd>
                <dd className="mt-0.5 font-serif text-xs text-ink-muted">
                  {SYSTEMS_HIGHLIGHT.sub}
                </dd>
              </div>
            </dl>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic strength={7}>
                <a
                  href={SITE_CONFIG.resumeUrl}
                  download={SITE_CONFIG.resumeFileName}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-ink bg-ink px-6 font-display text-sm font-medium text-canvas transition-colors duration-200 ease-editorial hover:border-accent hover:bg-accent hover:text-accent-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download PDF</span>
                </a>
              </Magnetic>

              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-hairline bg-surface px-5 font-display text-sm font-medium text-ink transition-colors duration-200 ease-editorial hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open PDF</span>
              </a>

              <Link
                href="/resume"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full px-3.5 font-display text-sm font-medium text-ink-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full page view</span>
              </Link>
            </div>
          </Reveal>

          {/* Right Tactile Document Preview + Toggleable Live PDF Viewer */}
          <Reveal variant="scale" delay={0.06} className="lg:col-span-7">
            <SpatialSurface maxTiltDeg={3} disabled={viewerMode === "pdf"}>
              <div className="overflow-hidden rounded-[24px] border border-hairline bg-surface shadow-[0_24px_64px_-32px_rgba(19,23,32,0.22)] dark:border-white/12 dark:bg-[#121824] dark:shadow-[0_28px_72px_-28px_rgba(0,0,0,0.75)]">
                {/* Document Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-canvas/80 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span className="font-medium text-ink">{SITE_CONFIG.resumeFileName}</span>
                    <span className="hidden sm:inline">· 1 Page</span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Resume viewer mode"
                    className="inline-flex items-center rounded-full border border-hairline bg-surface p-0.5"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewerMode === "preview"}
                      onClick={() => setViewerMode("preview")}
                      className={cn(
                        "inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-medium transition-colors",
                        viewerMode === "preview"
                          ? "bg-ink text-canvas"
                          : "text-ink-muted hover:text-ink"
                      )}
                    >
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewerMode === "pdf"}
                      onClick={() => setViewerMode("pdf")}
                      className={cn(
                        "inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 font-mono text-[11px] font-medium transition-colors",
                        viewerMode === "pdf"
                          ? "bg-ink text-canvas"
                          : "text-ink-muted hover:text-ink"
                      )}
                    >
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      <span>Live PDF</span>
                    </button>
                  </div>
                </div>

                {/* Document Stage */}
                <div className="bg-surface-subtle/70 p-3 sm:p-5 dark:bg-[#0B0F17]/75">
                  {viewerMode === "preview" ? (
                    <a
                      href={SITE_CONFIG.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Aditya Singh Resume PDF in new tab"
                      className="group relative block overflow-hidden rounded-xl border border-black/10 bg-white shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Image
                        src={SITE_CONFIG.resumePreviewImage}
                        alt="Preview of Aditya Singh's one-page Software Engineering résumé"
                        width={1131}
                        height={1600}
                        sizes="(max-width: 1024px) 100vw, 660px"
                        className="h-auto w-full object-contain transition-transform duration-500 ease-editorial group-hover:scale-[1.012]"
                      />
                      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#131720]/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-white opacity-90 shadow-lg backdrop-blur-sm transition-opacity group-hover:opacity-100">
                        <span>Open full PDF</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </a>
                  ) : (
                    <div className="overflow-hidden rounded-xl border border-hairline bg-white">
                      <iframe
                        src={`${SITE_CONFIG.resumeUrl}#view=FitH`}
                        title="Aditya Singh Résumé PDF"
                        className="h-[580px] w-full sm:h-[680px]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </SpatialSurface>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
