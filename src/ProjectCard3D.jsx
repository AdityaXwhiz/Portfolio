import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useCallback, useRef } from 'react'

const SPRING_POINTER = { stiffness: 300, damping: 30, mass: 0.52 }
const SPRING_HOVER = { stiffness: 400, damping: 24, mass: 0.62 }
const MAX_ROT = 12

/**
 * Premium layered 3D project card — subtle tilt, parallax, dynamic shadow, gloss.
 */
export default function ProjectCard3D({ project, index, isDark }) {
  const rootRef = useRef(null)
  const reduce = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const hover = useMotionValue(0)

  const smoothX = useSpring(mx, SPRING_POINTER)
  const smoothY = useSpring(my, SPRING_POINTER)

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [MAX_ROT, -MAX_ROT])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-MAX_ROT, MAX_ROT])

  const translateZ = useSpring(useTransform(hover, [0, 1], [0, 20]), SPRING_HOVER)
  const scale = useSpring(useTransform(hover, [0, 1], [1, 1.04]), SPRING_HOVER)

  const shadowX = useTransform(smoothX, [-0.5, 0.5], [12, -12])
  const shadowY = useTransform(smoothY, [-0.5, 0.5], [16, -10])
  const shadowBlur = useTransform(hover, [0, 1], [18, 32])
  const shadowAlpha = useTransform(hover, [0, 1], [0.09, 0.15])
  const boxShadow = useMotionTemplate`${shadowX}px ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowAlpha})`

  const glossX = useTransform(smoothX, [-0.5, 0.5], [40, 60])
  const glossY = useTransform(smoothY, [-0.5, 0.5], [35, 65])
  const glossGradient = useMotionTemplate`radial-gradient(ellipse 95% 75% at ${glossX}% ${glossY}%, rgba(255,255,255,0.26) 0%, transparent 52%)`

  const layerBackX = useTransform(smoothX, [-0.5, 0.5], [9, -9])
  const layerBackY = useTransform(smoothY, [-0.5, 0.5], [7, -7])
  const layerMidX = useTransform(smoothX, [-0.5, 0.5], [5, -5])
  const layerMidY = useTransform(smoothY, [-0.5, 0.5], [4, -4])
  const layerFrontX = useTransform(smoothX, [-0.5, 0.5], [2.5, -2.5])
  const layerFrontY = useTransform(smoothY, [-0.5, 0.5], [2, -2])

  const onMove = useCallback(
    (e) => {
      if (reduce || !rootRef.current) return
      const r = rootRef.current.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    },
    [mx, my, reduce],
  )

  const onEnter = useCallback(() => hover.set(1), [hover])
  const onLeave = useCallback(() => {
    hover.set(0)
    mx.set(0)
    my.set(0)
  }, [hover, mx, my])

  const { accent, category, title, description, liveLink, githubLink } = project

  const normalizeLink = (url) => {
    if (!url) return '#'
    if (url.startsWith('http://') || url.startsWith('https://')) return url
    return `https://${url}`
  }

  const liveHref = normalizeLink(liveLink)
  const githubHref = normalizeLink(githubLink)

  if (reduce) {
    return (
      <article className="project-card-flat overflow-hidden rounded-2xl border border-[var(--portavia-border)] bg-[var(--portavia-surface)] shadow-sm">
        <div className={`relative aspect-[16/10] bg-gradient-to-br ${accent}`} />
        <div className="p-6">
          <span className="portavia-project-cat inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide">
            {category}
          </span>
          <h3 className="theme-text mt-3 font-['Instrument_Serif',Georgia,serif] text-xl md:text-2xl">{title}</h3>
          <p className="theme-muted mt-3 text-sm leading-relaxed">{description}</p>
        </div>
      </article>
    )
  }

  return (
    <motion.div
      className="h-full [transform:translateZ(0)]"
      initial={{ opacity: 0, y: 32, scale: 0.96, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        delay: index * 0.1,
        opacity: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        y: { type: 'spring', stiffness: 260, damping: 34 },
        scale: { type: 'spring', stiffness: 280, damping: 30 },
        filter: { duration: 0.45 },
      }}
    >
      <div className="project-card-3d-idle h-full">
      <div
        ref={rootRef}
        className="group relative h-full p-[2px]"
        style={{ perspective: 1000, pointerEvents: 'auto' }}
        onMouseMove={onMove}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <motion.div
          className="relative h-full overflow-hidden rounded-2xl border border-[var(--portavia-border)] bg-[var(--portavia-surface)] will-change-transform [transform-style:preserve-3d] [backface-visibility:hidden]"
          style={{
            rotateX,
            rotateY,
            translateZ,
            scale,
            boxShadow,
          }}
        >
          {/* Layer 1 — rear */}
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[var(--portavia-bg-2)] opacity-70"
            style={{
              translateZ: -18,
              x: layerBackX,
              y: layerBackY,
            }}
            aria-hidden
          />

          {/* Layer 2 — visual */}
          <motion.div
            className={`relative aspect-[16/10] bg-gradient-to-br ${accent}`}
            style={{
              translateZ: 0,
              x: layerMidX,
              y: layerMidY,
            }}
          >
            <div
              className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.08\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60"
              aria-hidden
            />
            <span
              className="portavia-project-cat absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide shadow-sm"
              style={{ transform: 'translateZ(22px)' }}
            >
              {category}
            </span>
            <motion.div
              className="pointer-events-none absolute inset-0 mix-blend-soft-light"
              style={{ background: glossGradient, translateZ: 14 }}
              aria-hidden
            />
            <div
              className={`pointer-events-none absolute inset-0 ${
                isDark
                  ? 'bg-gradient-to-br from-white/[0.07] via-transparent to-violet-500/[0.08]'
                  : 'bg-gradient-to-br from-white/40 via-transparent to-white/[0.06]'
              }`}
              style={{ translateZ: 8 }}
              aria-hidden
            />
          </motion.div>

          {/* Layer 3 — content */}
          <motion.div
            className="relative p-6"
            style={{
              translateZ: 32,
              x: layerFrontX,
              y: layerFrontY,
            }}
          >
            <h3 className="theme-text font-['Instrument_Serif',Georgia,serif] text-xl md:text-2xl">{title}</h3>
            <p className="theme-muted mt-3 text-sm leading-relaxed">{description}</p>
            <div className="mt-5 flex gap-4">
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:link-accent"
              >
                Live Demo →
              </a>
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:link-accent"
              >
                GitHub →
              </a>
            </div>
          </motion.div>

          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.12] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ translateZ: 36 }}
            aria-hidden
          />
        </motion.div>
      </div>
      </div>
    </motion.div>
  )
}
