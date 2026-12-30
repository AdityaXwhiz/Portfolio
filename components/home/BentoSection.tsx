"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Lock,
  MousePointer2,
  Server,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

import { SpatialSurface } from "@/components/motion/SpatialSurface";
import { Container } from "@/components/ui/Container";
import { WORKFLOW_STEPS } from "@/data/portfolio";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";
import { SITE_CONFIG } from "@/lib/site-config";

const CRAFT_PILLARS = [
  { label: "CONCURRENCY", color: "#2446C8", bg: "#E7EDFF", Icon: Cpu },
  { label: "IDEMPOTENCY", color: "#D96B16", bg: "#FFF0E0", Icon: ShieldCheck },
  { label: "DATA INTEGRITY", color: "#168252", bg: "#E3F6EC", Icon: Database },
  { label: "CLEAN APIS", color: "#7C3AED", bg: "#F1EBFF", Icon: Server },
  { label: "CLOUD READY", color: "#0E7490", bg: "#E4F7FA", Icon: Cloud },
  { label: "SECURITY", color: "#BE185D", bg: "#FCE7F3", Icon: Lock },
  { label: "VERSIONED", color: "#B45309", bg: "#FEF3C7", Icon: GitBranch },
] as const;

const FOCUS_TRACKS = [
  { label: "DISTRIBUTED BACKENDS", color: "#E8871C", fill: "94%" },
  { label: "POSTGRES · REDIS · SQS", color: "#2446C8", fill: "90%" },
  { label: "AWS · DOCKER · K6", color: "#7C3AED", fill: "86%" },
  { label: "REACT · GEMINI LLM", color: "#168252", fill: "84%" },
] as const;

function GoldenLaurel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex items-center justify-center gap-3 py-2">
      <svg
        width="38"
        height="72"
        viewBox="0 0 38 72"
        fill="none"
        aria-hidden="true"
        className="shrink-0 text-[#F0A018]"
      >
        <path
          d="M32 66C14 58 8 42 12 22C14 14 19 8 25 4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <ellipse cx="14" cy="54" rx="6" ry="3" transform="rotate(-35 14 54)" fill="currentColor" />
        <ellipse cx="8" cy="42" rx="6" ry="3" transform="rotate(-15 8 42)" fill="currentColor" />
        <ellipse cx="8" cy="29" rx="6" ry="3" transform="rotate(10 8 29)" fill="currentColor" />
        <ellipse cx="13" cy="17" rx="5.5" ry="2.8" transform="rotate(32 13 17)" fill="currentColor" />
        <ellipse cx="22" cy="56" rx="5" ry="2.5" transform="rotate(20 22 56)" fill="currentColor" />
        <ellipse cx="18" cy="43" rx="5" ry="2.5" transform="rotate(35 18 43)" fill="currentColor" />
        <ellipse cx="18" cy="30" rx="5" ry="2.5" transform="rotate(52 18 30)" fill="currentColor" />
      </svg>

      <div className="text-center">{children}</div>

      <svg
        width="38"
        height="72"
        viewBox="0 0 38 72"
        fill="none"
        aria-hidden="true"
        className="shrink-0 -scale-x-100 text-[#F0A018]"
      >
        <path
          d="M32 66C14 58 8 42 12 22C14 14 19 8 25 4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <ellipse cx="14" cy="54" rx="6" ry="3" transform="rotate(-35 14 54)" fill="currentColor" />
        <ellipse cx="8" cy="42" rx="6" ry="3" transform="rotate(-15 8 42)" fill="currentColor" />
        <ellipse cx="8" cy="29" rx="6" ry="3" transform="rotate(10 8 29)" fill="currentColor" />
        <ellipse cx="13" cy="17" rx="5.5" ry="2.8" transform="rotate(32 13 17)" fill="currentColor" />
        <ellipse cx="22" cy="56" rx="5" ry="2.5" transform="rotate(20 22 56)" fill="currentColor" />
        <ellipse cx="18" cy="43" rx="5" ry="2.5" transform="rotate(35 18 43)" fill="currentColor" />
        <ellipse cx="18" cy="30" rx="5" ry="2.5" transform="rotate(52 18 30)" fill="currentColor" />
      </svg>
    </div>
  );
}

export function BentoSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="craft"
      aria-label="Engineering craft, credentials, and process"
      className="bg-editorial-aura-warm relative border-y border-hairline py-16 sm:py-24 lg:py-28"
    >
      <Container>
        {/* Main 3-Column Nuance-Inspired Luminous Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* COLUMN 1: Tall Editorial Portrait Card (Aditya's verified portrait) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="group relative min-h-[420px] overflow-hidden rounded-[26px] border border-white/60 bg-[#14171A] shadow-[0_24px_60px_-30px_rgba(20,23,26,0.35)] dark:border-hairline lg:col-span-4 lg:min-h-[540px]"
          >
            <Image
              src={SITE_CONFIG.portraitPath}
              alt="Portrait of Aditya Singh — Full-Stack & Backend Engineer"
              fill
              sizes="(max-width: 1024px) 100vw, 390px"
              className="object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 pt-20 text-white">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFC68A]">
                {SITE_CONFIG.education.institution}
              </p>
              <p className="mt-1 font-display text-xl font-semibold tracking-tight">
                {SITE_CONFIG.name}
              </p>
              <p className="font-serif text-xs text-white/85">
                {SITE_CONFIG.education.degree} · CGPA {SITE_CONFIG.education.cgpa} ({SITE_CONFIG.education.period})
              </p>
            </div>
          </motion.div>

          {/* COLUMN 2: Engineering Craft Marquee Card (Top) + AWS Golden Laurel Dark Card (Bottom) */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-4">
            {/* Top White Card: Engineering Thinking & Craft */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.06, ease: EASE_EDITORIAL }}
              className="marquee-pause-root overflow-hidden rounded-[24px] border border-hairline/80 bg-surface/95 p-6 shadow-[0_14px_38px_-24px_rgba(20,23,26,0.2)] backdrop-blur-sm"
            >
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                Systems Thinking &amp; Craft
              </h3>
              <div className="mask-edge-fade mt-5 overflow-hidden">
                <div className="flex w-max items-center gap-5 animate-editorial-marquee">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex shrink-0 items-center gap-5">
                      {CRAFT_PILLARS.map((item) => {
                        const Icon = item.Icon;
                        return (
                          <div
                            key={`${dup}-${item.label}`}
                            className="flex flex-col items-center gap-2"
                          >
                            <span
                              className="flex h-11 w-11 items-center justify-center rounded-xl"
                              style={{ backgroundColor: item.bg, color: item.color }}
                            >
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="font-mono text-[9px] font-medium tracking-[0.12em] text-ink-muted">
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom Dark Warm-Glow Laurel Card: Verified AWS Certifications */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_EDITORIAL }}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[24px] border border-[#3B2E22] bg-gradient-to-br from-[#121520] via-[#151722] to-[#1D1614] p-6 text-[#F1F4F9] shadow-[0_24px_54px_-28px_rgba(11,15,23,0.75)] dark:border-[#4B3A28]"
            >
              {/* Warm amber-gold atmospheric inner wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#F59E0B]/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[#5E7BFF]/20 blur-3xl"
              />
              <p className="relative font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA3AD]">
                2× AWS CERTIFICATIONS
              </p>

              <div className="relative my-3">
                <GoldenLaurel>
                  <div className="font-display text-3xl font-bold tracking-tight text-white">
                    AWS
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5B951]">
                    SAA + CCP
                  </div>
                </GoldenLaurel>
              </div>

              <div className="relative space-y-2.5">
                <h3 className="font-display text-lg font-semibold leading-snug text-white">
                  AWS Certified Solutions Architect – Associate
                </h3>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {SITE_CONFIG.certifications.map((cert, index) => (
                    <a
                      key={cert.title}
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} credential on Credly`}
                      className={
                        index === 0
                          ? "group inline-flex items-center gap-1 rounded-full border border-[#F5B951]/45 bg-[#F5B951]/15 px-2.5 py-1 font-mono text-[10px] font-medium text-[#F8CC78] transition-colors hover:border-[#F5B951]/80 hover:bg-[#F5B951]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B951]"
                          : "group inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#D6DBE2] transition-colors hover:border-white/35 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      }
                    >
                      <span>{cert.shortTitle}</span>
                      <ArrowUpRight
                        className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
                <p className="font-serif text-xs leading-relaxed text-[#9AA3AD]">
                  Click a badge to verify on Credly · EC2, S3, IAM, SQS, ECS Fargate, RDS &amp;
                  Terraform IaC.
                </p>
              </div>
            </motion.div>
          </div>

          {/* COLUMN 3: Tilted Philosophy Card + Animated Live System Flow + Mint 100+ DSA Card */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-4">
            {/* Top Floating Tilted Philosophy Card (with desktop 3D tilt, flat on mobile) */}
            <SpatialSurface maxTiltDeg={6} className="lg:-rotate-1 lg:hover:rotate-0 transition-transform duration-300">
              <div className="relative overflow-hidden rounded-[24px] border border-white/85 bg-gradient-to-br from-white via-[#FFF7EE] to-[#EEF2FF] p-6 shadow-[0_22px_48px_-24px_rgba(20,23,26,0.22)] dark:border-white/12 dark:from-[#1A2238] dark:via-[#161D30] dark:to-[#221A2E] dark:shadow-[0_24px_56px_-24px_rgba(96,132,255,0.24)]">
                <MousePointer2
                  className="absolute right-5 top-5 h-5 w-5 text-ink/70"
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                  Craftsmanship
                </h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  I don&apos;t code to impress. I engineer software to handle contention,
                  recover cleanly, and stay readable.
                </p>
              </div>
            </SpatialSurface>

            {/* Middle White Card: System Flow with Live Drifting Colorful Badges */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_EDITORIAL }}
              className="relative overflow-hidden rounded-[24px] border border-hairline/80 bg-surface/95 p-6 shadow-[0_14px_38px_-24px_rgba(20,23,26,0.18)]"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                ARCHITECTURE
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                End-to-End Request Flow
              </h3>
              <p className="mt-1.5 font-serif text-sm leading-relaxed text-ink-muted">
                Connecting responsive UIs cleanly with auth guards, relational invariants,
                and async workers.
              </p>

              {/* Live gently bobbing colorful system badges (zero overlap on desktop or mobile) */}
              <div className="relative mt-4 flex flex-wrap items-center gap-2.5 pt-1">
                <span className="animate-float-a inline-flex items-center gap-1.5 rounded-full bg-[#C8288F] px-3 py-1 font-mono text-[11px] font-medium text-white shadow-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                  API Gateway
                </span>
                <span className="animate-float-b inline-flex items-center gap-1.5 rounded-full bg-[#19995E] px-3 py-1 font-mono text-[11px] font-medium text-white shadow-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                  PostgreSQL
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2446C8] px-3 py-1 font-mono text-[11px] font-medium text-white shadow-sm">
                  Redis · SQS
                </span>
              </div>
            </motion.div>

            {/* Bottom Mint Card: Verified LeetCode Record from Resume */}
            <motion.a
              href={SITE_CONFIG.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_EDITORIAL }}
              className="group flex flex-1 items-center justify-between gap-4 rounded-[24px] border border-[#BDE7CE] bg-gradient-to-br from-[#F0FCF5] to-[#DCF5E7] p-6 shadow-[0_14px_38px_-24px_rgba(22,130,82,0.22)] transition-colors hover:border-[#19995E] dark:border-[#245A43] dark:from-[#0E241C] dark:to-[#133226] dark:hover:border-[#4ADE9A]"
            >
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-[#135A38] group-hover:underline dark:text-[#7BE0AC]">
                  DSA &amp; LeetCode ({SITE_CONFIG.leetcode.language}) ↗
                </h3>
                <p className="font-serif text-xs leading-relaxed text-[#33664C] dark:text-[#9FCDB4]">
                  Contest Rating{" "}
                  <strong className="font-semibold">{SITE_CONFIG.leetcode.contestRating}</strong> · SIH Rank 42 / 626 Teams
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-display text-4xl font-bold tracking-tight text-[#11643D] dark:text-[#6EE7A8]">
                  {SITE_CONFIG.leetcode.totalSolved}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#2F6A4D] dark:text-[#98CBB0]">
                  DSA Solved
                </div>
              </div>
            </motion.a>
          </div>

          {/* BOTTOM ROW LEFT: Engineering Focus Bars (replacing spoken languages with real SWE focus) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
            className="rounded-[24px] border border-hairline/80 bg-surface/95 p-6 shadow-[0_14px_38px_-24px_rgba(20,23,26,0.16)] lg:col-span-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              ENGINEERING FOCUS
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
              {FOCUS_TRACKS.map((track, idx) => (
                <div key={track.label} className="space-y-1.5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.06em] text-ink">
                    {track.label}
                  </p>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: track.color }}
                      initial={prefersReducedMotion ? { width: track.fill } : { width: "0%" }}
                      whileInView={{ width: track.fill }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.8,
                        delay: 0.12 + idx * 0.08,
                        ease: EASE_EDITORIAL,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* BOTTOM ROW RIGHT: Iconic Connected Engineering Process Timeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between rounded-[24px] border border-hairline/80 bg-surface/95 p-6 shadow-[0_14px_38px_-24px_rgba(20,23,26,0.16)] lg:col-span-8"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              MY ENGINEERING PROCESS
            </p>

            <div className="relative mt-6">
              {/* Connecting Warm Amber Track Line */}
              <div
                aria-hidden="true"
                className="absolute left-4 right-4 top-3.5 hidden h-[2px] bg-[#F1D5BC] dark:bg-[#3A2D22] sm:block"
              />
              <motion.div
                aria-hidden="true"
                className="absolute left-4 right-4 top-3.5 hidden h-[2px] origin-left bg-[#E87A1E] sm:block"
                initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.05, delay: 0.2, ease: EASE_EDITORIAL }}
              />

              <ol className="relative grid grid-cols-3 gap-4 sm:grid-cols-6">
                {WORKFLOW_STEPS.map((item, idx) => (
                  <motion.li
                    key={item.step}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.35,
                      delay: 0.08 + idx * 0.05,
                      ease: EASE_EDITORIAL,
                    }}
                    className="flex flex-col items-start sm:items-center sm:text-center"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E87A1E] text-white shadow-sm">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span className="mt-2.5 font-display text-sm font-semibold text-ink">
                      {item.label}
                    </span>
                    <span className="mt-0.5 hidden font-serif text-[11px] leading-snug text-ink-muted md:block">
                      {item.detail}
                    </span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
