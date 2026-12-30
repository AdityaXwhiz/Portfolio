import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialGrid } from "@/components/ui/EditorialGrid";
import { ProjectCoverFrame } from "@/components/ui/ProjectCoverFrame";
import { Section } from "@/components/ui/Section";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { DisplayHeading, EditorialText, Eyebrow } from "@/components/ui/Typography";
import { PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Selected Work & Case Studies — ${SITE_CONFIG.name}`,
  description:
    "Engineering case studies covering backend architecture, distributed booking systems, applied machine learning pipelines, AI applications, and full-stack web platforms.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkArchivePage() {
  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main-content" className="pt-28 sm:pt-32">
        <Section spacing="compact" borderBottom>
          <Container>
            <div className="space-y-6">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to home</span>
              </Link>

              <EditorialGrid gap="wide" align="end">
                <div className="space-y-4 lg:col-span-7">
                  <Eyebrow index="01">Engineering Archive</Eyebrow>
                  <DisplayHeading as="h1" variant="statement">
                    All Projects &amp; Case Studies
                  </DisplayHeading>
                </div>
                <div className="lg:col-span-5">
                  <EditorialText muted>
                    Each entry documents the real problem, system architecture, technical
                    decisions, and an honest split between implemented features and planned
                    work.
                  </EditorialText>
                </div>
              </EditorialGrid>
            </div>
          </Container>
        </Section>

        <Section spacing="default">
          <Container>
            <div className="space-y-12 sm:space-y-16">
              {PROJECTS.map((project, index) => {
                const isDarkCover =
                  project.slug === "cinematch" || project.slug === "cardproxy";
                return (
                  <Reveal key={project.slug} variant="rise" delay={index * 0.03}>
                    <article className="group rounded-lg border border-hairline bg-surface p-5 sm:p-8 transition-colors duration-200 ease-editorial hover:border-hairline-strong">
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="space-y-5 lg:col-span-5">
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="font-medium text-accent">
                              {project.number} / {project.category.toUpperCase()}
                            </span>
                            <span className="text-ink-muted">{project.year}</span>
                          </div>

                          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink">
                            <Link
                              href={`/work/${project.slug}`}
                              className="transition-colors hover:text-accent"
                            >
                              {project.name}
                            </Link>
                          </h2>

                          <p className="font-serif text-base leading-relaxed text-ink-muted">
                            {project.summary}
                          </p>

                          <div className="space-y-1 border-y border-hairline py-3 font-mono text-xs">
                            <div className="text-ink">
                              <span className="text-ink-muted">Role: </span>
                              {project.role}
                            </div>
                            <div className="text-ink">
                              <span className="text-ink-muted">Status: </span>
                              {project.status}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-ink-muted">
                            {project.technologies.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-sm border border-hairline bg-canvas px-2 py-1"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <EditorialLink
                              href={`/work/${project.slug}`}
                              variant="primary"
                              size="md"
                            >
                              <span>Read case study</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </EditorialLink>
                            {project.links.github ? (
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3.5 font-display text-sm font-medium text-ink hover:border-hairline-strong hover:text-accent"
                              >
                                <GitHubIcon className="h-4 w-4" />
                                <span>Source</span>
                              </a>
                            ) : null}
                            {project.links.live ? (
                              <a
                                href={project.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3.5 font-display text-sm font-medium text-ink hover:border-hairline-strong hover:text-accent"
                              >
                                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                <span>Live</span>
                              </a>
                            ) : null}
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <Link
                            href={`/work/${project.slug}`}
                            aria-label={`Open ${project.name} case study`}
                            className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <ProjectCoverFrame
                              palette={project.coverPalette}
                              className="p-4 sm:p-6"
                            >
                              {project.coverKind === "screenshot" && project.coverImage ? (
                                <div className="overflow-hidden rounded-md border border-black/10 bg-white">
                                  <Image
                                    src={project.coverImage.src}
                                    alt={project.coverImage.alt}
                                    width={1280}
                                    height={900}
                                    sizes="(max-width: 1024px) 100vw, 640px"
                                    className="h-auto w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                                  />
                                </div>
                              ) : (
                                <ArchitectureDiagram
                                  project={project.slug}
                                  variant="cover"
                                  darkSurface={isDarkCover}
                                />
                              )}
                            </ProjectCoverFrame>
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
