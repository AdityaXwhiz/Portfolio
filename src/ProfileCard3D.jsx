import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useInView,
} from 'framer-motion'
import { useCallback, useMemo, useRef } from 'react'

const SPRING_CURSOR = { stiffness: 250, damping: 30, mass: 0.5 }
const SPRING_HOVER = { stiffness: 300, damping: 30, mass: 0.5 }

/**
 * Premium profile image card:
 * - Drop-from-top entry animation (translateY -200 → 0, rotateX 20 → 0, scale 0.85 → 1)
 * - Cursor-reactive tilt with spring smoothing
 * - Scroll-linked subtle tilt
 * - Glassmorphism layered frame behind
 * - Enhanced pulsing glow aura
 * - Dynamic soft shadow + moving glare
 */
export default function ProfileCard3D({ imageSrc, badgeText = 'Available for work', isDark, scrollProgress }) {
  const reduce = useReducedMotion()
  const rootRef = useRef(null)
  const isInView = useInView(rootRef, { once: true, amount: 0.2 })

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const hover = useMotionValue(0)

  const hoverSpring = useSpring(hover, SPRING_HOVER)
  const smoothX = useSpring(mx, SPRING_CURSOR)
  const smoothY = useSpring(my, SPRING_CURSOR)

  // Rotation — cursor reactive
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, 12])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-15, -10])

  const tiltX = useTransform([hoverSpring, rotateX], ([h, x]) => x * h)
  const tiltY = useTransform([hoverSpring, rotateY], ([h, y]) => y * h)

  // Scroll-linked subtle tilt
  const scrollTiltX = scrollProgress
    ? useTransform(scrollProgress, [0, 0.3, 0.6, 1], [0, 2, -1, 0])
    : useMotionValue(0)

  // Depth + scale on hover
  const lift = useSpring(useTransform(hoverSpring, [0, 1], [0, 40]), SPRING_HOVER)
  const scale = useSpring(useTransform(hoverSpring, [0, 1], [1, 1.05]), SPRING_HOVER)

  // Dynamic soft shadow
  const shadowX = useTransform([smoothX, hoverSpring], ([x, h]) => -x * 26 * h)
  const shadowY = useTransform([smoothY, hoverSpring], ([y, h]) => -y * 18 * h)
  const shadowOpacity = useTransform(hoverSpring, [0, 1], [0, 0.22])

  // Moving glare highlight
  const glossX = useTransform(smoothX, [-0.5, 0.5], [40, 62])
  const glossY = useTransform(smoothY, [-0.5, 0.5], [35, 62])
  const glareBg = useMotionTemplate`radial-gradient(ellipse 95% 75% at ${glossX}% ${glossY}%, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.12) 15%, transparent 55%)`

  const frameBg = useMemo(() => {
    if (isDark) {
      return 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))'
    }
    return 'linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.68))'
  }, [isDark])

  const onMove = useCallback(
    (e) => {
      if (reduce || !rootRef.current) return
      const r = rootRef.current.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    },
    [mx, my, reduce],
  )

  const onEnter = useCallback(() => {
    if (reduce) return
    hover.set(1)
  }, [hover, reduce])

  const onLeave = useCallback(() => {
    if (reduce) return
    hover.set(0)
    mx.set(0)
    my.set(0)
  }, [hover, mx, my, reduce])

  if (reduce) {
    return (
      <div className="relative">
        <div className="portavia-portrait-frame relative overflow-hidden rounded-[2rem] border backdrop-blur-md">
          <div className="portavia-avail-pill absolute left-6 top-6 z-10 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur">
            {badgeText}
          </div>
          <div className="aspect-[4/5] w-full">
            <img src={imageSrc} alt="Profile" className="h-full w-full object-cover object-top" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-perspective mx-auto w-full max-w-md" style={{ perspective: 1200 }}>
      {/* Glassmorphism layered frames behind */}
      <motion.div
        className="glassmorphism-frame hidden md:block"
        style={{
          inset: '-12px -16px -8px -10px',
          transform: 'rotateY(-4deg) rotateX(2deg) translateZ(-40px)',
          opacity: isDark ? 0.35 : 0.5,
          background: isDark
            ? 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(34,211,238,0.05))'
            : 'linear-gradient(135deg, rgba(251,191,36,0.12), rgba(244,114,182,0.06))',
        }}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: isDark ? 0.35 : 0.5 } : {}}
        transition={{ delay: 0.6, duration: 0.8 }}
        aria-hidden
      />
      <motion.div
        className="glassmorphism-frame hidden md:block"
        style={{
          inset: '-6px -8px -4px -6px',
          transform: 'rotateY(-2deg) rotateX(1deg) translateZ(-20px)',
          opacity: isDark ? 0.5 : 0.65,
          background: isDark
            ? 'linear-gradient(135deg, rgba(139,92,246,0.06), rgba(255,255,255,0.03))'
            : 'linear-gradient(135deg, rgba(255,255,255,0.5), rgba(255,255,255,0.25))',
        }}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: isDark ? 0.5 : 0.65 } : {}}
        transition={{ delay: 0.45, duration: 0.8 }}
        aria-hidden
      />

      <motion.div
        ref={rootRef}
        className="profile-card-3d profile-card-float relative rounded-[2rem] p-[2px]"
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        /* ── DROP-FROM-TOP ENTRY ANIMATION ── */
        initial={{
          opacity: 0,
          y: -200,
          rotateX: 20,
          scale: 0.85,
          translateZ: 80,
        }}
        animate={isInView ? {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          translateZ: 0,
        } : {}}
        transition={{
          duration: 1.1,
          ease: [0.16, 1, 0.3, 1],
          opacity: { duration: 0.6 },
          rotateX: { type: 'spring', stiffness: 120, damping: 20 },
          scale: { type: 'spring', stiffness: 160, damping: 22 },
        }}
        onMouseMove={onMove}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <motion.div
          className="relative h-full overflow-hidden rounded-[2rem] border"
          style={{
            transformStyle: 'preserve-3d',
            borderColor: 'var(--portavia-card-border)',
            rotateX: useTransform([tiltX, scrollTiltX], ([t, s]) => t + s),
            rotateY: tiltY,
            translateZ: lift,
            scale,
            background: frameBg,
          }}
        >
          {/* Layer 1 — background depth */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              translateZ: -26,
              background:
                isDark
                  ? 'radial-gradient(ellipse 80% 70% at 30% 20%, rgba(139,92,246,0.22), transparent 55%), radial-gradient(ellipse 60% 60% at 80% 70%, rgba(34,211,238,0.14), transparent 55%)'
                  : 'radial-gradient(ellipse 80% 70% at 30% 20%, rgba(251,191,36,0.26), transparent 55%), radial-gradient(ellipse 60% 60% at 80% 70%, rgba(244,114,182,0.14), transparent 55%)',
            }}
          />

          {/* Layer 2 — image mid depth */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              translateZ: 10,
              background: 'linear-gradient(180deg, rgba(255,255,255,0.06), transparent 40%)',
            }}
          />
          <div className="relative aspect-[4/5] w-full">
            <motion.img
              src={imageSrc}
              alt="Profile"
              className="h-full w-full object-cover object-top"
              style={{
                translateZ: 22,
                filter: isDark ? 'saturate(1.06) contrast(1.02)' : 'saturate(1.02) contrast(1.01)',
              }}
            />
          </div>

          {/* Inner highlight / glare overlay */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
            style={{
              translateZ: 30,
              background: glareBg,
              opacity: hoverSpring,
            }}
          />

          {/* Layer 3 — content forward */}
          <motion.div
            className="absolute left-6 top-6 z-10"
            style={{
              translateZ: 40,
            }}
          >
            <div
              className={`portavia-avail-pill rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur ${isDark ? 'bg-white/10 text-stone-200 border-white/10' : ''
                }`}
            >
              {badgeText}
            </div>
          </motion.div>

          {/* Soft shadow under the card */}
          <div className="profile-shadow-wrap" aria-hidden>
            <motion.div
              className="profile-shadow"
              style={{
                x: shadowX,
                y: shadowY,
                opacity: shadowOpacity,
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
