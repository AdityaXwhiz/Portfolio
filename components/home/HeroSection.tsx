"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { Magnetic } from "@/components/motion/Magnetic";
import { LineMaskReveal } from "@/components/motion/Reveal";
import { WebGLStage } from "@/components/motion/WebGLStage";
import { useTheme } from "@/components/theme/ThemeProvider";
import { Hero3DFallback } from "@/components/three/Hero3DFallback";
import type { HeroLayerId } from "@/components/three/Hero3DScene";
import { EditorialLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HERO_ARCHITECTURE_NODES } from "@/data/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { usePointerDamped } from "@/hooks/usePointerDamped";
import { cn } from "@/lib/cn";
import { gsap, useGsapContext } from "@/lib/gsap";
import { EASE_EDITORIAL, GSAP_EASE_EDITORIAL } from "@/lib/motion";
import { SITE_CONFIG } from "@/lib/site-config";

const Hero3DScene = dynamic(() => import("@/components/three/Hero3DScene"), {
  ssr: false,
  loading: () => <Hero3DFallback />,
});

const CYCLING_VERBS = [
  { word: "Build", bg: "bg-[#294BE0] dark:bg-[#5E7BFF]", text: "text-white", rotate: "-rotate-2" },
  { word: "Architect", bg: "bg-[#F28C28] dark:bg-[#F7A440]", text: "text-[#131720]", rotate: "rotate-1" },
  { word: "Scale", bg: "bg-[#179E62] dark:bg-[#34C782]", text: "text-white dark:text-[#0B0F17]", rotate: "-rotate-1" },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const heroScrollProgressRef = useRef(0);

  const prefersReducedMotion = useReducedMotion();
  const { supportsRichDesktopMotion } = useDeviceCapabilities();
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const [verbIndex, setVerbIndex] = useState(0);
  const [activeLayer, setActiveLayer] = useState<HeroLayerId>("services");

  const pointerRef = usePointerDamped({
    containerRef: sectionRef,
    lambda: 6.5,
    enabled: supportsRichDesktopMotion,
  });

  // Cycle the Nuance-inspired tilted engineering verb pill
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setVerbIndex((prev) => (prev + 1) % CYCLING_VERBS.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  // Coordinated GSAP entrance + scroll-driven hero parallax & 3D exploded transition
  useGsapContext(
    () => {
      const section = sectionRef.current;
      const headline = headlineWrapRef.current;
      const stage = stageWrapRef.current;
      if (!section || !headline || !stage) return;

      // Subtle entrance settle on the 3D stage without hiding SSR content
      gsap.fromTo(
        stage,
        { y: 18, scale: 0.96 },
        {
          y: 0,
          scale: 1,
          duration: 0.85,
          delay: 0.14,
          ease: GSAP_EASE_EDITORIAL,
          clearProps: "transform",
        }
      );

      // Scroll-scrubbed transition locked directly to Lenis (scrub: true avoids double-smoothing lag)
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            heroScrollProgressRef.current = self.progress;
          },
        },
      })
        .to(headline, { y: -40, force3D: true, ease: "none" }, 0)
        .to(stage, { y: 24, force3D: true, ease: "none" }, 0);
    },
    sectionRef,
    [supportsRichDesktopMotion],
    supportsRichDesktopMotion
  );

  const currentVerb = CYCLING_VERBS[verbIndex] ?? CYCLING_VERBS[0];
  const activeNode =
    HERO_ARCHITECTURE_NODES.find((n) => n.id === activeLayer) ??
    HERO_ARCHITECTURE_NODES[2]!;

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative px-3 pb-10 pt-22 sm:px-5 sm:pb-14 sm:pt-24 lg:px-8"
    >
      {/* Nuance-inspired full-bleed luminous peach-to-periwinkle / twilight aurora hero frame */}
      <div className="bg-editorial-aura relative mx-auto max-w-[1380px] overflow-hidden rounded-[28px] border border-hairline/90 px-5 pb-10 pt-10 shadow-[0_24px_70px_-42px_rgba(20,23,26,0.22)] dark:border-white/10 dark:shadow-[0_32px_90px_-36px_rgba(96,132,255,0.22)] sm:px-10 sm:pb-14 sm:pt-14 lg:px-14 lg:pb-16 lg:pt-16">
        <Container bleed className="mx-auto max-w-container">
          {/* Top Compact Identity Strip */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{SITE_CONFIG.headlineTitle}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.location}
              </span>
              {SITE_CONFIG.availability.active ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-800 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {SITE_CONFIG.availability.label}
                </span>
              ) : null}
            </div>
          </div>

          {/* 12-Column Hero Composition: Expressive Typography Left + Interactive 3D Sculpture Right */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div ref={headlineWrapRef} className="space-y-6 lg:col-span-7">
              <h1 className="font-display text-[clamp(2.6rem,6.4vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
                <LineMaskReveal
                  lines={[
                    <span key="l1" className="inline-flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span>I</span>
                      <span className="relative inline-flex min-w-[4.5ch] items-center justify-center">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={currentVerb.word}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, y: 12, scale: 0.94 }
                            }
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { opacity: 0, y: -12, scale: 0.94 }
                            }
                            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                            className={cn(
                              "inline-flex items-center rounded-xl border-2 border-ink px-3.5 py-0.5 shadow-[4px_4px_0_0_rgba(20,23,26,0.92)] dark:border-ink/90 dark:shadow-[4px_4px_0_0_rgba(0,0,0,0.65)]",
                              currentVerb.bg,
                              currentVerb.text,
                              currentVerb.rotate
                            )}
                          >
                            {currentVerb.word}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <span>software</span>
                    </span>,
                    "that works beyond",
                    <span key="l3">
                      the interface<span className="text-accent">.</span>
                    </span>,
                  ]}
                />
              </h1>

              <p className="editorial-measure font-serif text-[1.15rem] leading-[1.65] text-ink-muted sm:text-[1.25rem]">
                Full-stack developer building distributed booking &amp; payment systems with
                measured reliability — concurrency control, idempotent payments, Saga
                workflows, and Gemini LLM apps, load-tested with k6.
              </p>

              {/* Magnetic Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Magnetic strength={8}>
                  <EditorialLink href="#work" variant="primary" size="md" className="rounded-full px-6">
                    <span>Explore selected work</span>
                    <ArrowDownRight
                      className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </EditorialLink>
                </Magnetic>

                <Magnetic strength={6}>
                  <a
                    href={SITE_CONFIG.resumeUrl}
                    download={SITE_CONFIG.resumeFileName}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-hairline bg-surface px-5 py-2.5 font-display text-sm font-medium text-ink transition-colors duration-200 ease-editorial hover:border-ink hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Download résumé</span>
                  </a>
                </Magnetic>

                <EditorialLink href="#contact" variant="ghost" size="md" className="rounded-full">
                  <span>Get in touch</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </EditorialLink>
              </div>
            </div>

            {/* Interactive 3D Modular Architecture Sculpture Stage */}
            <div ref={stageWrapRef} className="lg:col-span-5">
              <div className="relative rounded-2xl border border-hairline/90 bg-surface/80 bg-dot-matrix p-3 shadow-[0_20px_50px_-32px_rgba(20,23,26,0.26)] backdrop-blur-sm dark:border-white/12 dark:bg-[#0D1320]/85 dark:shadow-[0_24px_60px_-28px_rgba(96,132,255,0.25)]">
                <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    3D Modular Architecture
                  </span>
                  <span>Move cursor · Scroll to explode</span>
                </div>

                {/* Lazy-loaded Three.js Canvas pausing immediately once offscreen for silky scrolling */}
                <WebGLStage
                  rootMargin="0px"
                  fallback={<Hero3DFallback className="h-[300px] sm:h-[340px]" />}
                  className="h-[300px] w-full sm:h-[340px]"
                >
                  {({ isVisible, dpr, isCompactDevice }) => (
                    <Hero3DScene
                      pointerRef={pointerRef}
                      scrollProgressRef={heroScrollProgressRef}
                      activeLayer={activeLayer}
                      onSelectLayer={setActiveLayer}
                      isDark={isDark}
                      isVisible={isVisible}
                      dpr={dpr}
                      isCompactDevice={isCompactDevice}
                    />
                  )}
                </WebGLStage>

                {/* Interactive Layer Inspector Strip */}
                <div className="mt-2 rounded-xl border border-hairline bg-canvas/95 p-3">
                  <div
                    role="tablist"
                    aria-label="Inspect 3D architecture layers"
                    className="grid grid-cols-4 gap-1.5"
                  >
                    {HERO_ARCHITECTURE_NODES.map((node) => {
                      const selected = node.id === activeLayer;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveLayer(node.id)}
                          className={cn(
                            "min-h-[38px] rounded-lg px-2 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                            selected
                              ? "bg-ink text-canvas"
                              : "bg-surface text-ink-muted hover:text-ink"
                          )}
                        >
                          {node.label.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 font-serif text-xs leading-relaxed text-ink-muted">
                    <span className="mr-1.5 font-mono text-[11px] font-semibold text-accent">
                      {activeNode.sublabel}:
                    </span>
                    {activeNode.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
