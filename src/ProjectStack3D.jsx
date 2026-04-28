import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useCallback, useRef } from 'react'

const SPRING_POINTER = { stiffness: 250, damping: 30, mass: 0.5 }

/**
 * Portavia-style project section:
 * - Full-width sticky stacking cards that overlay each other on scroll
 * - Each card is a full-bleed visual with centered content
 * - Below the sticky stack, a 2-column grid shows remaining details
 *
 * The container height = (numCards) * 100vh to give each card scroll room.
 * Cards use position: sticky so the active card stays in view while the next overlays it.
 */
export default function ProjectStack3D({ projects, isDark }) {
  const reduce = useReducedMotion()
  const containerRef = useRef(null)

  if (reduce) {
    return (
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="overflow-hidden rounded-2xl border border-[var(--portavia-border)] bg-[var(--portavia-surface)] shadow-sm"
          >
            <div className={`relative aspect-[16/10] bg-gradient-to-br ${p.accent}`} />
            <div className="p-6">
              <span className="portavia-project-cat inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide">
                {p.category}
              </span>
              <h3 className="theme-text mt-3 font-['Instrument_Serif',Georgia,serif] text-xl md:text-2xl">
                {p.title}
              </h3>
              <p className="theme-muted mt-3 text-sm leading-relaxed">{p.description}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="link-accent text-sm font-semibold">Live Demo →</a>
                <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="link-accent text-sm font-semibold">GitHub →</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    )
  }

  return (
    <div ref={containerRef}>
      {/* Sticky stacking section */}
      <div className="project-stack-scroll-container" style={{ height: `${projects.length * 100}vh` }}>
        {projects.map((project, index) => (
          <StickyStackCard
            key={project.title}
            project={project}
            index={index}
            total={projects.length}
            containerRef={containerRef}
            isDark={isDark}
          />
        ))}
      </div>
    </div>
  )
}

/**
 * Individual sticky stacking card.
 * Each card sticks to top and the next card scrolls over it.
 */
function StickyStackCard({ project, index, total, containerRef, isDark }) {
  const cardRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Cursor tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smoothX = useSpring(mx, SPRING_POINTER)
  const smoothY = useSpring(my, SPRING_POINTER)

  const segStart = index / total
  const segEnd = (index + 1) / total
  const segMid = (segStart + segEnd) / 2

  // Scale: active card is 1, then shrinks as next card comes
  const cardScale = useTransform(
    scrollYProgress,
    [segStart, segMid, segEnd],
    [1, 1, 0.92]
  )

  // Opacity: fade out as next card overlays
  const cardOpacity = useTransform(
    scrollYProgress,
    [segStart, segMid, Math.min(1, segEnd - 0.02), segEnd],
    [1, 1, 0.8, 0.3]
  )

  // Border radius: increase slightly as it shrinks
  const borderRadius = useTransform(
    scrollYProgress,
    [segStart, segEnd],
    [24, 32]
  )

  // Subtle Y offset when being pushed back
  const translateY = useTransform(
    scrollYProgress,
    [segMid, segEnd],
    [0, -40]
  )

  // Cursor-reactive tilt (subtle)
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3])

  // Dynamic glow overlay position
  const glowX = useTransform(smoothX, [-0.5, 0.5], [30, 70])
  const glowY = useTransform(smoothY, [-0.5, 0.5], [30, 70])
  const glowBg = useMotionTemplate`radial-gradient(ellipse 60% 50% at ${glowX}% ${glowY}%, rgba(255,255,255,0.08) 0%, transparent 60%)`

  const onMove = useCallback(
    (e) => {
      if (!cardRef.current) return
      const r = cardRef.current.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    },
    [mx, my],
  )

  const onLeave = useCallback(() => {
    mx.set(0)
    my.set(0)
  }, [mx, my])

  const { accent, category, title, description, liveLink, githubLink } = project

  const normalizeLink = (url) => {
    if (!url) return '#'
    if (url.startsWith('http://') || url.startsWith('https://')) return url
    return `https://${url}`
  }

  const liveHref = normalizeLink(liveLink)
  const githubHref = normalizeLink(githubLink)

  // Accent colors for the gradient background
  const accentColors = {
    'from-violet-500/80 to-fuchsia-600/60': isDark
      ? 'linear-gradient(135deg, rgba(245,158,11,0.9), rgba(234,138,50,0.75), rgba(69,26,3,0.95))'
      : 'linear-gradient(135deg, rgba(245,158,11,0.85), rgba(234,138,50,0.6), rgba(255,251,235,0.4))',
    'from-sky-500/70 to-indigo-600/60': isDark
      ? 'linear-gradient(135deg, rgba(251,146,60,0.85), rgba(234,138,50,0.75), rgba(43,20,6,0.95))'
      : 'linear-gradient(135deg, rgba(251,146,60,0.8), rgba(234,138,50,0.6), rgba(255,247,237,0.4))',
    'from-amber-500/70 to-rose-600/55': isDark
      ? 'linear-gradient(135deg, rgba(245,158,11,0.85), rgba(225,29,72,0.7), rgba(76,5,25,0.95))'
      : 'linear-gradient(135deg, rgba(245,158,11,0.8), rgba(225,29,72,0.55), rgba(255,241,242,0.4))',
    'from-emerald-500/65 to-teal-700/50': isDark
      ? 'linear-gradient(135deg, rgba(16,185,129,0.8), rgba(15,118,110,0.7), rgba(4,47,46,0.95))'
      : 'linear-gradient(135deg, rgba(16,185,129,0.75), rgba(15,118,110,0.5), rgba(204,251,241,0.4))',
  }

  const cardBg = accentColors[accent] || `linear-gradient(135deg, rgba(139,92,246,0.8), rgba(34,211,238,0.5))`

  return (
    <div
      className="project-sticky-card-wrap"
      style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 0',
        zIndex: 50 + index,
        perspective: 1200,
      }}
    >
      <motion.div
        ref={cardRef}
        className="project-sticky-card group relative w-full overflow-hidden border"
        style={{
          borderColor: 'var(--portavia-card-border)',
          scale: cardScale,
          opacity: cardOpacity,
          borderRadius,
          rotateX,
          rotateY,
          height: 'min(85vh, 620px)',
          minHeight: '480px',
          background: cardBg,
          boxShadow: isDark
            ? '0 24px 80px -16px rgba(0,0,0,0.6), 0 0 60px -20px rgba(139,92,246,0.15)'
            : '0 24px 80px -16px rgba(0,0,0,0.2)',
          willChange: 'transform, opacity',
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {/* Pattern overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden
        />

        {/* Dark gradient overlay for text readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.65) 100%)'
              : 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.45) 100%)',
          }}
          aria-hidden
        />

        {/* Cursor-following glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: glowBg }}
          aria-hidden
        />

        {/* Neon edge glow — dark mode */}
        {isDark && (
          <div
            className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 0 1px rgba(167,139,250,0.25), 0 0 40px -10px rgba(139,92,246,0.3)',
            }}
            aria-hidden
          />
        )}

        {/* Content — centered */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
          {/* Category badge */}
          <motion.span
            className="mb-6 inline-block rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em]"
            style={{
              borderColor: 'rgba(255,255,255,0.25)',
              background: 'rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(8px)',
              translateZ: 30,
            }}
          >
            {category}
          </motion.span>

          {/* Title — large, impactful */}
          <motion.h3
            className="font-['Instrument_Serif',Georgia,serif] text-4xl font-normal tracking-tight text-white md:text-5xl lg:text-6xl"
            style={{ translateZ: 50 }}
          >
            {title}
          </motion.h3>

          {/* Description */}
          <motion.p
            className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 md:text-base"
            style={{ translateZ: 40 }}
          >
            {description}
          </motion.p>

          {/* Project Links */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-6 relative z-[999]" style={{ translateZ: 60 }}>
            <motion.a
              style={{ pointerEvents: 'auto', position: 'relative', zIndex: 999 }}
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-105"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              Live Demo
            </motion.a>
            <motion.a
              style={{ pointerEvents: 'auto', position: 'relative', zIndex: 999 }}
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-105"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              GitHub
            </motion.a>
          </div>
        </div>

        {/* Bottom number indicator */}
        <div className="absolute bottom-6 right-8 z-10">
          <span className="text-sm font-bold text-white/30 tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Light sweep on hover */}
        <div className="card-3d-sweep" aria-hidden />
      </motion.div>
    </div>
  )
}
