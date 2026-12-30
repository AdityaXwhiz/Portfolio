import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { EditorialGrid } from "@/components/ui/EditorialGrid";
import { ProjectCoverFrame } from "@/components/ui/ProjectCoverFrame";
import { Section } from "@/components/ui/Section";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { DisplayHeading, EditorialText, Eyebrow } from "@/components/ui/Typography";
import { getNextProject, getProjectBySlug, PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/lib/site-config";

interface CaseStudyPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: `Project Not Found — ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: `${project.name} — Engineering Case Study | ${SITE_CONFIG.name}`,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — ${project.category}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const isDarkCover = project.slug === "cinematch" || project.slug === "cardproxy";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.summary,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
    },
    programmingLanguage: project.technologies,
    ...(project.links.github ? { codeRepository: project.links.github } : {}),
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-32">
        {/* 1, 2, 3. Title, Overview, Role & Implementation Status */}
        <Section spacing="compact">
          <Container>
            <div className="space-y-8">
              <Link
                href="/work"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Projects</span>
              </Link>

              <div className="space-y-5">
                <Eyebrow index={project.number}>{project.category}</Eyebrow>
                <DisplayHeading as="h1" variant="hero">
                  {project.name}
                </DisplayHeading>
                <EditorialText size="lead" muted>
                  {project.tagline}
                </EditorialText>
              </div>

              {/* Metadata Specification Strip */}
              <dl className="grid grid-cols-1 gap-6 rounded-lg border border-hairline bg-surface p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    My Role
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-semibold text-ink">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Implementation Status
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-semibold text-ink">
                    {project.status}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Year
                  </dt>
                  <dd className="mt-1.5 font-display text-sm font-semibold text-ink">
                    {project.year}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Links
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-3 font-display text-sm font-medium">
                    {project.links.github ? (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-underline inline-flex items-center gap-1 text-ink"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-underline inline-flex items-center gap-1 text-ink"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}
                    {!project.links.github && !project.links.live ? (
                      <span className="font-mono text-xs text-ink-muted">
                        Private / Local Repo
                      </span>
                    ) : null}
                  </dd>
                </div>
              </dl>

              {/* Status Transparency Banner */}
              <div className="rounded-md border border-hairline bg-surface-subtle px-5 py-4 font-serif text-sm leading-relaxed text-ink-muted">
                <span className="mr-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-accent">
                  Scope Note:
                </span>
                {project.statusNote}
              </div>
            </div>
          </Container>
        </Section>

        {/* 4. Large Verified Application Screenshot or Architectural Cover */}
        <Section spacing="compact">
          <Container>
            <Reveal variant="scale">
              <ProjectCoverFrame palette={project.coverPalette} className="p-4 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span style={{ color: "var(--cover-accent)" }}>
                    {project.coverKind === "screenshot"
                      ? "VERIFIED APPLICATION SCREENSHOT"
                      : "ORIGINAL SYSTEM ARCHITECTURE COVER"}
                  </span>
                  <span style={{ color: "var(--cover-muted)" }}>
                    {project.number} · {project.name.toUpperCase()}
                  </span>
                </div>

                {project.coverKind === "screenshot" && project.coverImage ? (
                  <figure className="space-y-3">
                    <div className="overflow-hidden rounded-md border border-black/10 bg-white">
                      <Image
                        src={project.coverImage.src}
                        alt={project.coverImage.alt}
                        width={1280}
                        height={900}
                        priority
                        sizes="(max-width: 1200px) 100vw, 1136px"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                    <figcaption
                      className="font-mono text-xs"
                      style={{ color: "var(--cover-muted)" }}
                    >
                      {project.coverImage.caption}
                    </figcaption>
                  </figure>
                ) : (
                  <ArchitectureDiagram
                    project={project.slug}
                    variant="full"
                    darkSurface={isDarkCover}
                  />
                )}
              </ProjectCoverFrame>
            </Reveal>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Container>
        </Section>

        {/* 5, 6, 7. Overview, Problem Statement, Requirements & Implemented vs Planned Scope */}
        <Section spacing="default" borderTop>
          <Container>
            <div className="space-y-16">
              <EditorialGrid gap="wide" align="start">
                <div className="lg:col-span-4">
                  <Eyebrow index="01">Overview &amp; Problem</Eyebrow>
                  <DisplayHeading as="h2" variant="editorial" className="mt-3">
                    Why this system was built.
                  </DisplayHeading>
                </div>
                <div className="space-y-6 lg:col-span-8">
                  <EditorialText>{project.overview}</EditorialText>
                  <div className="rounded-lg border border-hairline bg-surface p-6">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                      Problem Statement
                    </p>
                    <p className="editorial-measure mt-3 font-serif text-base leading-relaxed text-ink">
                      {project.problemStatement}
                    </p>
                  </div>
                </div>
              </EditorialGrid>

              <Divider />

              <EditorialGrid gap="wide" align="start">
                <div className="lg:col-span-4">
                  <Eyebrow index="02">Requirements &amp; Constraints</Eyebrow>
                  <DisplayHeading as="h2" variant="editorial" className="mt-3">
                    Core engineering goals.
                  </DisplayHeading>
                </div>
                <div className="space-y-6 lg:col-span-8">
                  <ul className="space-y-3">
                    {project.requirements.map((req, idx) => (
                      <li
                        key={req}
                        className="flex items-start gap-3 border-b border-hairline pb-3 font-serif text-base leading-relaxed text-ink"
                      >
                        <span className="mt-1 font-mono text-xs text-accent">
                          0{idx + 1}
                        </span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </EditorialGrid>

              <Divider />

              {/* Implemented vs Planned Scope + Solution */}
              <EditorialGrid gap="wide" align="start">
                <div className="lg:col-span-4">
                  <Eyebrow index="03">Solution &amp; Scope</Eyebrow>
                  <DisplayHeading as="h2" variant="editorial" className="mt-3">
                    Implemented vs. planned architecture.
                  </DisplayHeading>
                </div>
                <div className="space-y-6 lg:col-span-8">
                  <EditorialText>{project.solutionOverview}</EditorialText>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-lg border border-hairline bg-surface p-5 sm:p-6">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-success">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Implemented</span>
                      </div>
                      <ul className="mt-4 space-y-2.5 font-serif text-sm leading-relaxed text-ink">
                        {project.implementedScope.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-success" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-dashed border-hairline-strong bg-surface-subtle p-5 sm:p-6">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                        <Clock3 className="h-4 w-4" aria-hidden="true" />
                        <span>Planned / Validated Next</span>
                      </div>
                      <ul className="mt-4 space-y-2.5 font-serif text-sm leading-relaxed text-ink-muted">
                        {project.plannedScope.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {project.secondaryImage ? (
                    <figure className="overflow-hidden rounded-lg border border-hairline bg-surface p-4">
                      <div className="overflow-hidden rounded-md border border-hairline">
                        <Image
                          src={project.secondaryImage.src}
                          alt={project.secondaryImage.alt}
                          width={1280}
                          height={900}
                          sizes="(max-width: 1024px) 100vw, 760px"
                          className="h-auto w-full object-cover"
                        />
                      </div>
                      <figcaption className="mt-3 font-mono text-xs text-ink-muted">
                        {project.secondaryImage.caption}
                      </figcaption>
                    </figure>
                  ) : null}
                </div>
              </EditorialGrid>
            </div>
          </Container>
        </Section>

        {/* 8 & 10. System Architecture (Sticky on Desktop, Above Explanation on Mobile) + Data Flow */}
        <Section
          surface="subtle"
          spacing="default"
          borderTop
          borderBottom
          ariaLabelledBy="architecture-heading"
        >
          <Container>
            <div className="mb-10 space-y-3">
              <Eyebrow index="04">System Architecture &amp; Data Flow</Eyebrow>
              <DisplayHeading as="h2" variant="section" id="architecture-heading">
                How requests move through the system.
              </DisplayHeading>
              <EditorialText muted>{project.architectureSummary}</EditorialText>
            </div>

            {/* Mobile: Diagram sits above explanation; Desktop: Sticky diagram on left while explanation & data flow scroll on right */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:sticky lg:top-24 lg:col-span-7">
                <div className="rounded-lg border border-hairline bg-surface p-4 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                      {project.name} — Service &amp; Data Topology
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                      {project.architectureHasPlannedLayer
                        ? "Includes Planned / Validated Layer"
                        : "Implemented Topology"}
                    </span>
                  </div>
                  <ArchitectureDiagram project={project.slug} variant="full" />
                  {project.architecturePlannedLabel ? (
                    <p className="mt-3 rounded-sm border border-dashed border-accent/40 bg-accent-soft px-3 py-2 font-mono text-[11px] text-accent">
                      {project.architecturePlannedLabel}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Scrolling Data Flow & Communication Steps */}
              <div className="space-y-4 lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  Request &amp; Service Communication Sequence
                </p>
                <ol className="space-y-3">
                  {project.dataFlow.map((item) => (
                    <li
                      key={item.step}
                      className="rounded-lg border border-hairline bg-surface p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-ink">
                          {item.actor}
                        </span>
                        <span className="font-mono text-xs font-medium text-accent">
                          STEP {item.step}
                        </span>
                      </div>
                      <p className="mt-2 font-serif text-sm leading-relaxed text-ink-muted">
                        {item.action}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Container>
        </Section>

        {/* 9. Key Technical Decisions */}
        <Section spacing="default" borderBottom>
          <Container>
            <div className="mb-10 space-y-3">
              <Eyebrow index="05">Key Technical Decisions</Eyebrow>
              <DisplayHeading as="h2" variant="section">
                Why each choice was made — and what it traded off.
              </DisplayHeading>
            </div>

            <div className="space-y-6">
              {project.technicalDecisions.map((decision, idx) => (
                <article
                  key={decision.title}
                  className="rounded-lg border border-hairline bg-surface p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-4">
                    <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                      {decision.title}
                    </h3>
                    <span className="font-mono text-xs text-accent">
                      ADR / 0{idx + 1}
                    </span>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        Selected Approach
                      </dt>
                      <dd className="mt-1.5 font-serif text-base leading-relaxed text-ink">
                        {decision.choice}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        Problem Solved
                      </dt>
                      <dd className="mt-1.5 font-serif text-base leading-relaxed text-ink-muted">
                        {decision.problemSolved}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        Alternatives Considered
                      </dt>
                      <dd className="mt-1.5 font-serif text-base leading-relaxed text-ink-muted">
                        {decision.alternatives}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        Trade-Off Accepted
                      </dt>
                      <dd className="mt-1.5 font-serif text-base leading-relaxed text-ink-muted">
                        {decision.tradeOff}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        {/* 11, 12, 13. Challenges, Lessons Learned & Future Improvements */}
        <Section spacing="default" borderBottom>
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="rounded-lg border border-hairline bg-surface p-6">
                <Eyebrow index="06">Challenges &amp; Trade-Offs</Eyebrow>
                <ul className="mt-5 space-y-3.5 font-serif text-sm leading-relaxed text-ink-muted">
                  {project.challengesAndTradeOffs.map((item) => (
                    <li key={item} className="border-b border-hairline/70 pb-3 last:border-b-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-hairline bg-surface p-6">
                <Eyebrow index="07">Results &amp; Lessons Learned</Eyebrow>
                <ul className="mt-5 space-y-3.5 font-serif text-sm leading-relaxed text-ink">
                  {project.resultsAndLessons.map((item) => (
                    <li key={item} className="border-b border-hairline/70 pb-3 last:border-b-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-hairline bg-surface p-6">
                <Eyebrow index="08">Future Improvements</Eyebrow>
                <ul className="mt-5 space-y-3.5 font-serif text-sm leading-relaxed text-ink-muted">
                  {project.futureImprovements.map((item) => (
                    <li key={item} className="border-b border-hairline/70 pb-3 last:border-b-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 14. External Links CTA Strip */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-hairline bg-surface-subtle p-6">
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  Explore {project.name} further
                </p>
                <p className="font-serif text-sm text-ink-muted">
                  Inspect the repository or discuss the architectural choices directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.links.github ? (
                  <EditorialLink href={project.links.github} variant="primary" external>
                    <GitHubIcon className="h-4 w-4" />
                    <span>View GitHub Repo</span>
                  </EditorialLink>
                ) : null}
                {project.links.live ? (
                  <EditorialLink href={project.links.live} variant="secondary" external>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live App</span>
                  </EditorialLink>
                ) : null}
                <EditorialLink href="/#contact" variant="secondary">
                  <span>Discuss this project</span>
                </EditorialLink>
              </div>
            </div>
          </Container>
        </Section>

        {/* 15. Next Project Navigation */}
        <Section spacing="compact">
          <Container>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-lg border border-hairline bg-surface p-6 transition-colors duration-200 ease-editorial hover:border-accent sm:flex-row sm:items-center sm:p-8"
            >
              <div className="space-y-1.5">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  Next Case Study · {nextProject.number}
                </span>
                <p className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-accent sm:text-3xl">
                  {nextProject.name}
                </p>
                <p className="font-serif text-sm text-ink-muted">
                  {nextProject.category}
                </p>
              </div>
              <span className="inline-flex min-h-[44px] items-center gap-2 font-display text-sm font-medium text-ink transition-colors group-hover:text-accent">
                <span>Read next</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
