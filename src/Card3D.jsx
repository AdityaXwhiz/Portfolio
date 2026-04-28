import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useCallback, useRef } from 'react'

/**
 * Premium tilt card — pointer-reactive 3D rotation, cursor-following light,
 * light sweep reflection, and depth pop on hover. Disabled for reduced motion.
 */
export default function Card3D({ children, className = '', intensity = 15, glow = true }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const hover = useMotionValue(0)

  // Stable smooth springs — lower stiffness + higher damping = reliable motion
  const smoothX = useSpring(mx, { stiffness: 250, damping: 30, mass: 0.5 })
  const smoothY = useSpring(my, { stiffness: 250, damping: 30, mass: 0.5 })
  const hoverSpring = useSpring(hover, { stiffness: 300, damping: 30, mass: 0.5 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [intensity, -intensity])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-intensity, intensity])
  
  // Subtle depth pop — stable and predictable
  const translateZ = useTransform(hoverSpring, [0, 1], [0, 16])
  const scale = useTransform(hoverSpring, [0, 1], [1, 1.02])

  // Native CSS cursor variables for advanced lighting
  const handleMouseMove = useCallback(
    (e) => {
      if (reduce || !ref.current) return
      const r = ref.current.getBoundingClientRect()
      
      // Calculate continuous 0-1 values for standard CSS
      const xPercent = (e.clientX - r.left) / r.width
      const yPercent = (e.clientY - r.top) / r.height
      
      ref.current.style.setProperty('--x', `${xPercent * 100}%`)
      ref.current.style.setProperty('--y', `${yPercent * 100}%`)
      
      // Update motion values for 3D tilt calculations
      mx.set(xPercent - 0.5)
      my.set(yPercent - 0.5)
    },
    [reduce, mx, my],
  )

  const onEnter = useCallback(() => {
    if (reduce) return
    hover.set(1)
  }, [reduce, hover])

  const onLeave = useCallback(() => {
    if (reduce) return
    hover.set(0)
    mx.set(0)
    my.set(0)
    if (ref.current) {
      ref.current.style.setProperty('--x', '50%')
      ref.current.style.setProperty('--y', '50%')
    }
  }, [reduce, hover, mx, my])

  if (reduce) {
    return <div className={`h-full ${className}`}>{children}</div>
  }

  return (
    <div className="card-3d-perspective h-full" style={{ perspective: 1500 }}>
      <motion.div
        ref={ref}
        className={`card-3d-inner group h-full ${glow ? 'card-3d-glow card-neon-edge' : ''} ${className}`}
        style={{
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
          translateZ,
          scale,
          '--x': '50%',
          '--y': '50%'
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        {children}

        {/* Dynamic radial gradient driven by CSS variables */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-50 rounded-[inherit] mix-blend-soft-light transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle 350px at var(--x) var(--y), rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)',
            opacity: hoverSpring,
          }}
          aria-hidden
        />

        {/* Spotlight edge bleed / glow driven by CSS variables */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow: 'inset 0 0 40px rgba(255,255,255,0.05)',
            background: 'radial-gradient(circle 100px at var(--x) var(--y), var(--glow-primary) 0%, transparent 100%)',
          }}
          aria-hidden
        />

        {/* Cinematic depth shadow */}
        <motion.div
          className="pointer-events-none absolute -inset-8 z-[-1] rounded-[4rem] transition-opacity duration-500"
          style={{
            background: 'var(--glow-secondary)',
            filter: 'blur(30px)',
            opacity: useTransform(hoverSpring, [0, 1], [0, 0.4]),
            translateZ: -60,
          }}
          aria-hidden
        />

        {/* Light sweep reflection */}
        <div className="card-3d-sweep" aria-hidden />
      </motion.div>
    </div>
  )
}
