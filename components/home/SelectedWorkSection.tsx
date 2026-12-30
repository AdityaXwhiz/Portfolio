"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { ProjectShowcaseVisual } from "@/components/home/ProjectShowcaseVisual";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { SpatialSurface } from "@/components/motion/SpatialSurface";
import { EditorialLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { DisplayHeading, Eyebrow } from "@/components/ui/Typography";
import { HOME_FEATURED_PROJECTS } from "@/data/projects";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { gsap, useGsapContext } from "@/lib/gsap";

export function SelectedWorkSection() {
  const deckRef = useRef<HTMLDivElement>(null);
  const { supportsRichDesktopMotion } = useDeviceCapabilities();

  // Nuance-inspired desktop sticky stacking scale-into-depth choreography
  useGsapContext(
    () => {
      const container = deckRef.current;
      if (!container) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", container);
      if (cards.length < 2) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        cards.forEach((card, index) => {
          const nextCard = cards[index + 1];
          if (!nextCard) return;

          gsap.to(card, {
            scale: 0.955,
            force3D: true,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 86%",
              end: "top 18%",
              scrub: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    deckRef,
    [supportsRichDesktopMotion],
    supportsRichDesktopMotion
  );

  return (
    <Section
      id="work"
      spacing="default"
      ariaLabelledBy="selected-work-heading"
    >
      <Container>
        <Reveal variant="clip" className="mb-12 text-center sm:mb-16">
          <Eyebrow index="01" className="justify-center">
            Portfolio
          </Eyebrow>
          <DisplayHeading
            as="h2"
            variant="statement"
            id="selected-work-heading"
            className="mt-3"
          >
            Selected Work
          </DisplayHeading>
          <p className="mx-auto mt-3 max-w-[54ch] font-serif text-base leading-relaxed text-ink-muted sm:text-lg">
            Production architectures, applied ML pipelines, and full-stack products —
            click any project for full architecture diagrams and engineering trade-offs.
          </p>
        </Reveal>

        {/* Desktop Sticky Stacking Deck / Mobile Clean Vertical Stack */}
        <div ref={deckRef} className="space-y-8 lg:space-y-12">
          {HOME_FEATURED_PROJECTS.map((project, index) => (
            <div
              key={project.slug}
              data-stack-card
              style={{
                top: `${86 + index * 20}px`,
                zIndex: index + 1,
              }}
              className="lg:sticky will-change-transform"
            >
              <SpatialSurface maxTiltDeg={4.5} perspectivePx={1250}>
                <article className="group rounded-[26px] border border-hairline bg-surface p-5 shadow-[0_24px_60px_-34px_rgba(20,23,26,0.2)] transition-all duration-300 ease-editorial hover:border-accent/40 hover:shadow-[0_32px_72px_-30px_rgba(41,75,224,0.22)] dark:border-white/[0.09] dark:bg-gradient-to-b dark:from-[#151D2E] dark:to-[#111725] dark:shadow-[0_28px_68px_-30px_rgba(0,0,0,0.82)] dark:hover:border-[#8FA8FF]/45 dark:hover:shadow-[0_32px_76px_-28px_rgba(96,132,255,0.22)] sm:p-7 lg:p-9">
                  <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
                    {/* Left Editorial Column (40%) */}
                    <div className="flex h-full flex-col justify-between space-y-6 lg:col-span-5">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent">
                            {project.number}
                          </span>
                          <span className="uppercase tracking-[0.1em] text-ink-muted">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-[2.15rem] sm:leading-[1.1]">
                          <Link
                            href={`/work/${project.slug}`}
                            className="transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            {project.name}
                          </Link>
                        </h3>

                        <p className="font-serif text-base leading-relaxed text-ink-muted">
                          {project.summary}
                        </p>
                      </div>

                      {/* Concise SWE Stack + Status Pills (no visual clutter) */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          <span className="rounded-full border border-hairline bg-surface-subtle px-3 py-1 font-mono text-[11px] text-ink">
                            {project.status}
                          </span>
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-hairline bg-canvas px-3 py-1 font-mono text-[11px] text-ink-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <Magnetic strength={6}>
                            <EditorialLink
                              href={`/work/${project.slug}`}
                              variant="primary"
                              size="md"
                              className="rounded-full px-5"
                            >
                              <span>Case study</span>
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </EditorialLink>
                          </Magnetic>

                          {project.links.github ? (
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-hairline bg-canvas px-4 font-display text-sm font-medium text-ink transition-colors hover:border-hairline-strong hover:text-accent"
                            >
                              <GitHubIcon className="h-4 w-4" />
                              <span>Code</span>
                            </a>
                          ) : null}

                          {project.links.live ? (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-hairline bg-canvas px-4 font-display text-sm font-medium text-ink transition-colors hover:border-hairline-strong hover:text-accent"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                              <span>Live</span>
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {/* Right Elevated Visual Column (60%) */}
                    <div className="lg:col-span-7 lg:[transform:translateZ(20px)]">
                      <Link
                        href={`/work/${project.slug}`}
                        aria-label={`Open ${project.name} case study`}
                        className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
                      >
                        <div aria-hidden="true">
                          <ProjectShowcaseVisual project={project} />
                        </div>
                      </Link>
                    </div>
                  </div>
                </article>
              </SpatialSurface>
            </div>
          ))}
        </div>

        {/* Centered Dark Pill CTA matching Nuance 2.0 */}
        <div className="mt-14 flex justify-center sm:mt-16">
          <Magnetic strength={8}>
            <EditorialLink
              href="/work"
              variant="primary"
              size="lg"
              className="rounded-full px-7"
            >
              <span>More Case Studies</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </EditorialLink>
          </Magnetic>
        </div>
      </Container>
    </Section>
  );
}
