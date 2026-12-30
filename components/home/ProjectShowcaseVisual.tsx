"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import type { ProjectCaseStudy } from "@/data/projects";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";

interface ProjectShowcaseVisualProps {
  project: ProjectCaseStudy;
}

const TICKERS: Record<string, string[]> = {
  nestly: ["NESTLY", "658.66 RPS · 90.92MS P95", "240 SERVER TESTS", "POSTGRESQL GIST · 4 SQS QUEUES"],
  cinematch: ["CINEMATCH", "APPLIED ML", "TF-IDF VECTORS", "COSINE SIMILARITY"],
  aura: ["AURA", "GEMINI FLASH · MULTIMODAL", "GOOGLE FIT API", "DOCKER · STATELESS REST"],
  cardproxy: ["CARDPROXY", "SWIPEBRIDGE", "FINTECH REST API", "OFFER OPTIMIZER"],
  civicsync: ["CIVICSYNC", "GOVTECH PLATFORM", "LEAFLET MAPS", "TYPESCRIPT · REACT"],
};

function CineMatchVisual({ reduced }: { reduced: boolean }) {
  const recs = [
    { title: "Interstellar", tag: "Sci-Fi · Nolan", score: "0.94", width: "94%", color: "#8CA2FF" },
    { title: "Arrival", tag: "Sci-Fi · Linguistics", score: "0.89", width: "89%", color: "#68D391" },
    { title: "Ex Machina", tag: "Thriller · AI", score: "0.84", width: "84%", color: "#F6AD55" },
  ];

  return (
    <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#131A2A] via-[#1B2440] to-[#111726] p-5 text-[#EEF2F7] sm:min-h-[340px] sm:p-6">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#9BA7B8]">
        <span className="text-[#8CA2FF]">TF-IDF SIMILARITY PIPELINE</span>
        <span>CONCEPTUAL VISUALIZATION</span>
      </div>

      {/* Seed Movie -> Top-K Cosine Matches */}
      <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
        <div className="rounded-lg border border-[#8CA2FF]/45 bg-[#1E2A48]/90 p-3.5 shadow-lg sm:col-span-5 [transform:translateZ(18px)]">
          <p className="font-mono text-[10px] uppercase text-[#8CA2FF]">Seed Query</p>
          <p className="mt-1 font-display text-lg font-semibold">Inception (2010)</p>
          <p className="mt-1 font-mono text-[10px] text-[#9BA7B8]">
            tokens: sci-fi · dream · heist · nolan
          </p>
        </div>

        <div className="hidden items-center justify-center sm:col-span-1 sm:flex" aria-hidden="true">
          <div className="h-px w-full bg-gradient-to-r from-[#8CA2FF] to-[#68D391]" />
        </div>

        <div className="space-y-2.5 sm:col-span-6">
          {recs.map((rec, idx) => (
            <motion.div
              key={rec.title}
              initial={reduced ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: EASE_EDITORIAL }}
              className="rounded-lg border border-white/10 bg-white/[0.05] p-3 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-display font-semibold">{rec.title}</span>
                <span className="font-mono text-[11px]" style={{ color: rec.color }}>
                  cos {rec.score}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: rec.color }}
                  initial={reduced ? { width: rec.width } : { width: "0%" }}
                  whileInView={{ width: rec.width }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.7, delay: 0.2 + idx * 0.1, ease: EASE_EDITORIAL }}
                />
              </div>
              <p className="mt-1 font-mono text-[10px] text-[#9BA7B8]">{rec.tag}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <p className="font-mono text-[10px] text-[#9BA7B8]">
        Offline sparse vectorization · Fast dot-product Top-K retrieval · Collaborative filtering planned
      </p>
    </div>
  );
}

function AuraVisual({ reduced }: { reduced: boolean }) {
  const modules = [
    { label: "Gemini Flash Plans", sub: "Personalized meals & workouts", progress: 88, color: "#19995E" },
    { label: "Image Calorie Scan", sub: "Multimodal food photo logging", progress: 82, color: "#E8871C" },
    { label: "Google Fit Sync", sub: "Activity data feeding AI insights", progress: 92, color: "#2446C8" },
  ];

  return (
    <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#EAF4EE] via-[#F4F8EE] to-[#E6EFF8] p-5 text-[#14201A] dark:from-[#0E211A] dark:via-[#112425] dark:to-[#131D30] dark:text-[#ECF5F0] sm:min-h-[340px] sm:p-6">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#466153] dark:text-[#8EB5A0]">
        <span className="text-[#168252] dark:text-[#4ADE9A]">GEMINI FLASH · GOOGLE FIT · DOCKER</span>
        <span>LIVE ON RENDER</span>
      </div>

      <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {modules.map((mod, idx) => (
          <motion.div
            key={mod.label}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.48, delay: 0.08 + idx * 0.09, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between rounded-xl border border-[#168252]/15 bg-white/95 p-4 shadow-sm transition-transform duration-300 group-hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.06] dark:backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white"
                style={{ backgroundColor: mod.color }}
              >
                0{idx + 1}
              </span>
              <span className="font-mono text-[10px] text-[#556B5F] dark:text-[#96B5A4]">REST + JWT</span>
            </div>
            <div className="mt-4">
              <p className="font-display text-sm font-semibold text-[#14201A] dark:text-[#F1F7F4]">{mod.label}</p>
              <p className="mt-1 font-serif text-xs leading-snug text-[#4E6358] dark:text-[#A3BEB0]">{mod.sub}</p>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E3EBE6] dark:bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: mod.color }}
                initial={reduced ? { width: `${mod.progress}%` } : { width: "0%" }}
                whileInView={{ width: `${mod.progress}%` }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.75, delay: 0.2 + idx * 0.1, ease: EASE_EDITORIAL }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <p className="font-mono text-[10px] text-[#4C6055] dark:text-[#8FB09E]">
        React · Node.js · MongoDB · Stateless JWT REST APIs · Dockerized on Render
      </p>
    </div>
  );
}

function CardProxyVisual({ reduced }: { reduced: boolean }) {
  const routes = [
    { method: "GET", path: "/api/cards/network", note: "Public card catalog" },
    { method: "POST", path: "/api/offers/optimize", note: "Server-side offer ranking" },
    { method: "GET", path: "/api/user/trust-score", note: "Trust score & perks" },
  ];

  return (
    <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#161926] via-[#1E2238] to-[#131722] p-5 text-[#EEF0F6] sm:min-h-[340px] sm:p-6">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#9BA3B5]">
        <span className="text-[#8CA2FF]">CARDPROXY REST API · SWIPEBRIDGE</span>
        <span>VERIFIED ENDPOINTS</span>
      </div>

      <div className="my-5 grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
        {/* Layered Fanned Fintech Card Deck */}
        <div className="relative mx-auto h-[156px] w-full max-w-[230px] sm:col-span-5">
          <div className="absolute inset-x-3 top-0 h-28 -rotate-6 rounded-xl border border-white/15 bg-gradient-to-br from-[#E8871C] to-[#C85A17] p-3.5 opacity-90 shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-8">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/85">
              Travel Tier
            </span>
          </div>
          <div className="absolute inset-x-1.5 top-4 h-28 rotate-3 rounded-xl border border-white/15 bg-gradient-to-br from-[#168252] to-[#0F5C3A] p-3.5 opacity-95 shadow-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/85">
              Dining Rewards
            </span>
          </div>
          <div className="absolute inset-x-0 top-9 h-28 rounded-xl border border-[#8CA2FF]/45 bg-gradient-to-br from-[#2446C8] to-[#1A2D85] p-4 shadow-2xl transition-transform duration-300 group-hover:translate-y-1">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold">CardProxy</span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[9px]">
                OPTIMIZED
              </span>
            </div>
            <p className="mt-5 font-mono text-[10px] text-white/80">
              Every card&apos;s discount. Zero cards.
            </p>
          </div>
        </div>

        {/* Verified REST Endpoint Stack */}
        <div className="space-y-2 sm:col-span-7">
          {routes.map((r, idx) => (
            <motion.div
              key={r.path}
              initial={reduced ? false : { opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: 0.08 + idx * 0.08, ease: EASE_EDITORIAL }}
              className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="rounded bg-[#8CA2FF]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#8CA2FF]">
                  {r.method}
                </span>
                <span className="text-[#EEF0F6]">{r.path}</span>
              </div>
              <span className="hidden font-mono text-[10px] text-[#9BA3B5] sm:inline">
                {r.note}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <p className="font-mono text-[10px] text-[#9BA3B5]">
        JWT + Google OAuth · MongoDB · Razorpay SDK · express-validator
      </p>
    </div>
  );
}

export function ProjectShowcaseVisual({ project }: ProjectShowcaseVisualProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const tickerItems = TICKERS[project.slug] ?? [project.name.toUpperCase(), project.category.toUpperCase()];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-hairline/80 bg-surface-subtle shadow-inner">
      {/* Clip-path editorial reveal stage */}
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { clipPath: "inset(8% 0% 8% 0% round 12px)", opacity: 0.85 }
        }
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)", opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        className="p-3 sm:p-4"
      >
        {project.coverKind === "screenshot" && project.coverImage ? (
          <div className="relative overflow-hidden rounded-xl border border-black/10 bg-white">
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              width={1280}
              height={900}
              sizes="(max-width: 1024px) 100vw, 660px"
              className="h-auto w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.035]"
            />
            <div className="pointer-events-none absolute left-3 top-3 rounded-full border border-black/10 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#14171A] shadow-sm">
              Verified Production Build
            </div>
          </div>
        ) : project.slug === "cinematch" ? (
          <CineMatchVisual reduced={prefersReducedMotion} />
        ) : project.slug === "aura" ? (
          <AuraVisual reduced={prefersReducedMotion} />
        ) : (
          <CardProxyVisual reduced={prefersReducedMotion} />
        )}
      </motion.div>

      {/* Nuance-inspired dark bottom kinetic ticker bar */}
      <div
        aria-hidden="true"
        className="marquee-pause-root overflow-hidden bg-[#12161C] py-2.5 text-[#ECEEF0]"
      >
        <div className="flex w-max items-center animate-editorial-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {tickerItems.map((label) => (
                <span
                  key={`${dup}-${label}`}
                  className="inline-flex items-center gap-4 px-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#D7DCE2]"
                >
                  <span>{label}</span>
                  <span className="text-[#8CA2FF]">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
