import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useInView,
  useMotionTemplate,
  useMotionValue,
} from 'framer-motion'
import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import Card3D from './Card3D.jsx'
import ProfileCard3D from './ProfileCard3D.jsx'
import ProjectStack3D from './ProjectStack3D.jsx'
import ThreeBackground from './ThreeBackground.jsx'
import TimelineSection from './TimelineSection.jsx'
// useScrollProgress removed from App — only used in TimelineSection
// All parallax here uses framer-motion useTransform (MotionValues, zero re-renders)

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */


const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

const services = [
  {
    title: 'Languages',
    items: ['Java', 'Python', 'C++', 'JavaScript'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Tailwind', 'Bootstrap'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express'],
  },
  {
    title: 'Tools & Other',
    items: ['Git', 'Firebase', 'GitHub', 'DSA', 'Problem Solving', 'Aptitude'],
  },
]

const projects = [
  {
    category: 'AI / HealthTech',
    title: 'AURA',
    description:
      'An AI-powered fitness and nutrition companion that generates personalized meal and workout plans based on user lifestyle and goals. Features image-based calorie tracking, smart diet logging, and accessible health insights.',
    techStack: 'React, Node.js, MongoDB, Gemini API, Google Fit API, JWT, Render',
    liveLink: 'https://aura-zbb4.onrender.com',
    githubLink: 'https://github.com/AdityaXwhiz/AURA.git',
    highlight: 'AI-driven personalized fitness & nutrition platform',
    accent: 'from-violet-500/80 to-fuchsia-600/60',
  },
  {
    category: 'Fintech',
    title: 'SwipeBridge',
    description:
      'A fintech platform that enables users to discover premium credit card offers through a swipe-based interface, improving engagement and simplifying reward discovery.',
    techStack: 'React, Node.js, MongoDB, JWT, Razorpay API, Rapid API, Render',
    liveLink: 'https://swipebridge.onrender.com',
    githubLink: 'https://github.com/AdityaXwhiz/SwipeBridge.git',
    highlight: 'Maximizes savings via credit card optimization',
    accent: 'from-sky-500/70 to-indigo-600/60',
  },
  {
    category: 'GovTech',
    title: 'CivicSync',
    description:
      'A civic engagement platform that allows users to report and track local issues while enabling authorities to manage them through an admin dashboard.',
    techStack: 'TypeScript, Leaflet API, OpenRouter API, JWT',
    liveLink: 'https://civicsync-km4w.onrender.com',
    githubLink: 'https://github.com/AdityaXwhiz/CivicSync.git',
    highlight: 'Bridging citizens and governance through tech',
    accent: 'from-emerald-500/65 to-teal-700/50',
  },
]

const personalInfo = {
  name: 'Aditya Singh',
  role: 'Full Stack Developer / AI Enthusiast / Cloud Practitioner',
  tagline: 'Code is my craft. Precision is my magic.',
  bio: 'A Full Stack Developer, AI Enthusiast, and Cloud Practitioner focused on building scalable, intelligent, and user-centric digital products. Passionate about combining modern web technologies with AI to create impactful real-world solutions.',
  location: 'Greater Noida',
  email: 'adi9919977332@gmail.com',
  phone: '9305700723',
  resumeUrl: null, // Set to null as requested (hide resume button)
  github: 'https://github.com/AdityaXwhiz',
  linkedin: 'https://www.linkedin.com/in/aditya-singh-628082322/',
}

/* ═══════════════════════════════════════════
   UTILITIES & HOOKS
   ═══════════════════════════════════════════ */

/** Staggered section reveal — children fade and slide in with stagger */
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 40, rotateX: 6, filter: 'blur(8px) brightness(0.8)', scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px) brightness(1)',
    scale: 1,
    transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
  },
}

function SectionReveal({ children, className = '', id = '' }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return <div className={className} id={id}>{children}</div>
  }
  return (
    <motion.div
      className={`${className} section-snap-target`}
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1, margin: '-40px 0px' }}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  )
}

/** Wrap any element to animate it as part of stagger */
function StaggerChild({ children, className = '' }) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  )
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: [0, 0.15, 0.35, 0.55, 0.75, 1] },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])
  return active
}

function AnimatedStat({ value, suffix = '', label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!inView) return undefined
    let raf
    const duration = 1400
    const start = performance.now()
    const from = 0
    const to = value
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      setDisplay(Math.round(from + (to - from) * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return (
    <div ref={ref} className="stat-block text-center">
      <p className="stat-value">
        {display}
        {suffix}
      </p>
      <p className="stat-label">{label}</p>
    </div>
  )
}

/** Magnetic wrapper — pulls element toward cursor when nearby */
function MagneticWrap({ children, intensity = 0.3, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const onMove = useCallback(
    (e) => {
      if (reduce || !ref.current) return
      const r = ref.current.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = (e.clientX - cx) * intensity
      const dy = (e.clientY - cy) * intensity
      setOffset({ x: dx, y: dy })
    },
    [reduce, intensity],
  )

  const onLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 })
  }, [])

  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 25, mass: 0.4 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}

/* ═══════════════════════════════════════════
   APP
   ═══════════════════════════════════════════ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [faqOpen, setFaqOpen] = useState(-1)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const [navScrolled, setNavScrolled] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return localStorage.getItem('portfolio-theme') || 'light'
  })
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const { scrollYProgress } = useScroll()
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const orbY = useTransform(scrollYProgress, [0, 1], ['8%', '35%'])
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const orbMidY = useTransform(scrollYProgress, [0, 1], ['20%', '60%'])

  // Parallax offsets — MotionValues (zero React re-renders)
  const parallaxOrb1 = useTransform(scrollYProgress, [0, 1], [0, -30])
  const parallaxOrb2 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const parallaxOrb3 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const parallaxObj1 = useTransform(scrollYProgress, [0, 1], [0, -40])
  const parallaxObj2 = useTransform(scrollYProgress, [0, 1], [0, -70])
  const parallaxObj3 = useTransform(scrollYProgress, [0, 1], [0, -90])
  const parallaxHeroText = useTransform(scrollYProgress, [0, 1], [0, -40])
  const parallaxHeroCard = useTransform(scrollYProgress, [0, 1], [0, -20])

  // Deep 3D camera movement — main content moves along Z-axis on scroll
  const cameraRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -4])
  const cameraTranslateZ = useTransform(scrollYProgress, [0, 1], [0, 120])
  
  // Background depth — pushes background far back and moves it slightly as we scroll
  const bgTranslateZ = useTransform(scrollYProgress, [0, 1], [-200, -100])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1.1])

  // Decorative transforms
  const deco1X = useTransform(mouseX, x => x * 10)
  const deco1Y = useTransform(mouseY, y => y * 6)
  const deco1Transform = useMotionTemplate`translate(${deco1X}px, ${deco1Y}px) translateZ(-30px) rotateY(5deg)`

  const deco2X = useTransform(mouseX, x => x * -6)
  const deco2Y = useTransform(mouseY, y => y * -4)
  const deco2Transform = useMotionTemplate`translate(${deco2X}px, ${deco2Y}px) translateZ(-50px) rotateX(8deg) rotateY(-3deg)`

  const sectionIds = useMemo(() => navItems.map((n) => n.id), [])
  const activeSection = useActiveSection(sectionIds)

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    const lenis = new Lenis({ smoothWheel: true, duration: 0.9, lerp: 0.11, wheelMultiplier: 0.9 })
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [shouldReduceMotion])

  const onSubmit = useCallback((e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const name = formData.get('name')
    const email = formData.get('email')
    const service = formData.get('service')
    const message = formData.get('message')

    const mailtoLink = `mailto:${personalInfo.email}?subject=New Contact from ${name}&body=Name: ${name}%0AEmail: ${email}%0AService: ${service}%0A%0AMessage:%0A${message}`

    window.location.href = mailtoLink

    setSubmitted(true)
    e.target.reset()
    setTimeout(() => setSubmitted(false), 2800)
  }, [])

  const isDark = theme === 'dark'

  /* ── Hero text stagger variants ── */
  const heroTextVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  }
  const heroWordVariant = {
    hidden: { opacity: 0, y: 60, rotateX: 20, filter: 'blur(10px) brightness(0.8)', scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: 'blur(0px) brightness(1)',
      scale: 1,
      transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] },
    },
  }

  return (
    <div data-theme={theme} className="portavia-root min-h-screen overflow-x-hidden theme-text">
      {/* ── Three.js parallax background ── */}
      <ThreeBackground isDark={isDark} reduceMotion={shouldReduceMotion} />
      {/* ── Scroll progress bar ── */}
      <div
        className="fixed left-0 right-0 top-0 z-[100] h-[2px]"
        style={{ background: 'var(--portavia-progress-track)' }}
      >
        <motion.div
          className={`scroll-progress-bar h-full origin-left bg-gradient-to-r ${isDark ? 'from-violet-500 via-fuchsia-500 to-cyan-400' : 'from-amber-700 via-rose-600 to-orange-500'}`}
          style={{ width: progressWidth }}
        />
      </div>

      {/* ── Premium Light Theme Base & Depth ── */}
      <motion.div
        className="portavia-bg pointer-events-none fixed inset-0 -z-30 transform-gpu"
        style={{ translateZ: shouldReduceMotion ? 0 : bgTranslateZ, scale: shouldReduceMotion ? 1 : bgScale }}
      />

      {/* Noise grain overlay */}
      <motion.div 
        className="portavia-noise pointer-events-none fixed inset-0 -z-20 transform-gpu mix-blend-overlay" 
        style={{ translateZ: shouldReduceMotion ? 0 : bgTranslateZ }}
        aria-hidden 
      />

      {/* Perspective grid floor */}
      <motion.div 
        className="portavia-grid-floor pointer-events-none fixed inset-0 -z-20 transform-gpu" 
        style={{ translateZ: shouldReduceMotion ? 0 : bgTranslateZ }}
        aria-hidden 
      />

      {/* ── Animated Orbs (Light Blobs) ── */}
      {/* Blob 1: Top-left warm amber */}
      <motion.div
        className={`pointer-events-none fixed top-[-10%] left-[-10%] -z-20 h-[min(60vw,700px)] w-[min(60vw,700px)] rounded-full blur-[90px] ${
          isDark
            ? 'bg-violet-600/25'
            : 'bg-[#f59e0b]'
        }`}
        style={{ 
          y: parallaxOrb1, 
          x: useTransform(mouseX, x => x * 20),
          opacity: isDark ? 1 : 0.18, 
          animation: 'float-blob 15s ease-in-out infinite alternate' 
        }}
        aria-hidden
      />

      {/* Blob 2: Top-right soft pink */}
      <motion.div
        className={`pointer-events-none fixed top-[5%] right-[-5%] -z-20 h-[min(55vw,650px)] w-[min(55vw,650px)] rounded-full blur-[100px] ${
          isDark
            ? 'bg-cyan-500/20'
            : 'bg-[#f472b6]'
        }`}
        style={{ 
          y: parallaxOrb2, 
          x: useTransform(mouseX, x => x * -12),
          opacity: isDark ? 1 : 0.15, 
          animation: 'float-blob 18s ease-in-out infinite alternate-reverse' 
        }}
        aria-hidden
      />

      {/* Blob 3: Bottom-center light orange/cream */}
      <motion.div
        className={`pointer-events-none fixed bottom-[-15%] left-[20%] right-0 mx-auto -z-20 h-[min(65vw,800px)] w-[min(65vw,800px)] rounded-full blur-[110px] ${
          isDark
            ? 'bg-violet-800/15'
            : 'bg-[#fb923c]'
        }`}
        style={{ 
          top: orbMidY, 
          x: useTransform(mouseX, x => x * -8), 
          y: parallaxOrb3,          opacity: isDark ? 1 : 0.22,
          animation: 'float-blob 20s ease-in-out infinite alternate' 
        }}
        aria-hidden
      />
      <style>{`@keyframes float-blob { 0% { transform: translateY(0px) scale(1); } 100% { transform: translateY(-40px) scale(1.05); } }`}</style>

      {/* ── Floating 3D Geometric Objects ── */}
      <div className="pointer-events-none fixed inset-0 -z-15 overflow-hidden" style={{ perspective: 1000 }}>
        {/* Object 1: Floating glass torus/ring */}
        <motion.div
           className="absolute top-[15%] left-[8%] w-56 h-56 rounded-full border-[24px] border-white/20 backdrop-blur-md mix-blend-overlay shadow-[0_8px_32px_rgba(255,255,255,0.1)]"
           style={{
             translateZ: shouldReduceMotion ? 0 : -50,
             y: parallaxObj1,
             x: useTransform(mouseX, x => x * -15),
             rotateX: 60,
             rotateY: 20,
             opacity: isDark ? 0.3 : 0.8,
             animation: 'float-obj-slow 24s ease-in-out infinite alternate',
           }}
        />
        {/* Object 2: Frosted glass sphere */}
        <motion.div
           className="absolute top-[40%] right-[10%] w-40 h-40 rounded-full border border-white/40 backdrop-blur-xl bg-white/10 shadow-[inset_0_-10px_30px_rgba(255,255,255,0.4)]"
           style={{
             translateZ: shouldReduceMotion ? 0 : -120,
             y: parallaxObj2,
             x: useTransform(mouseX, x => x * 25),
             opacity: isDark ? 0.15 : 0.7,
             animation: 'float-obj-med 18s ease-in-out infinite alternate-reverse',
           }}
        />
        {/* Object 3: Glass Pill / Capsule */}
        <motion.div
           className="absolute bottom-[15%] left-[25%] w-24 h-64 rounded-full border border-white/30 backdrop-blur-lg bg-gradient-to-b from-white/20 to-transparent shadow-[inset_0_4px_24px_rgba(255,255,255,0.5)]"
           style={{
             translateZ: shouldReduceMotion ? 0 : -80,
             y: parallaxObj3,
             x: useTransform(mouseX, x => x * 10),
             rotateZ: 45,
             opacity: isDark ? 0.2 : 0.6,
             animation: 'float-obj-fast 14s ease-in-out infinite alternate',
           }}
        />
      </div>
      <style>{`
        @keyframes float-obj-slow { 0% { transform: translateY(0) rotateX(60deg) rotateY(20deg); } 100% { transform: translateY(-80px) rotateX(75deg) rotateY(35deg); } }
        @keyframes float-obj-med { 0% { transform: translateY(0) scale(1); } 100% { transform: translateY(50px) scale(1.15); } }
        @keyframes float-obj-fast { 0% { transform: translateY(0) rotateZ(45deg); } 100% { transform: translateY(-100px) rotateZ(60deg); } }
      `}</style>

      {/* ── Subtle Glass Diffusion + Shadows ── */}
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          translateZ: shouldReduceMotion ? 0 : bgTranslateZ,
          backdropFilter: isDark ? 'none' : 'blur(35px)',
          WebkitBackdropFilter: isDark ? 'none' : 'blur(35px)',
          background: isDark ? 'transparent' : 'rgba(255, 255, 255, 0.45)', // Soft white overlay
          boxShadow: isDark ? 'none' : 'inset 0 120px 100px -60px rgba(255,255,255,0.7), inset 0 -80px 100px -40px rgba(0,0,0,0.03)'
        }}
        aria-hidden
      />

      {/* ── Navigation ── */}
      <motion.header
        className={`portavia-nav fixed left-1/2 top-4 z-50 w-[min(1120px,calc(100%-1.5rem))] -translate-x-1/2 rounded-full border px-3 py-2.5 backdrop-blur-xl md:px-6 ${
          navScrolled ? 'portavia-nav-scrolled' : ''
        }`}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between gap-3">
          <a href="#home" className="flex items-center gap-2">
            <span className="portavia-logo">{personalInfo.name.split(' ').map(n => n[0]).join('')}</span>
            <span className="theme-text hidden text-sm font-semibold tracking-tight sm:inline">
              {personalInfo.name}
            </span>
          </a>
          <nav className="hidden items-center gap-0.5 md:flex">
            {navItems.map(({ label, id }) => (
              <a key={id} href={`#${id}`} className={`portavia-nav-link ${activeSection === id ? 'is-active' : ''}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="theme-toggle"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              <span aria-hidden>{isDark ? '☀' : '☽'}</span>
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn flex h-9 w-9 items-center justify-center rounded-full border md:hidden"
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? '×' : '☰'}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="theme-border mt-3 flex flex-col gap-0.5 overflow-hidden border-t pt-3 md:hidden"
            >
              {navItems.map(({ label, id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="theme-text rounded-lg px-3 py-2 text-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Main content with 3D camera ── */}
      <motion.main
        className="portavia-3d-root relative z-10 mx-auto w-[min(1120px,92%)] pb-20 pt-24 md:pt-28"
        style={{
          rotateX: shouldReduceMotion ? 0 : cameraRotateX,
          translateZ: shouldReduceMotion ? 0 : cameraTranslateZ,
          pointerEvents: 'none',
        }}
      >
        {/* ═══════════════════════════════════════
            HERO
            ═══════════════════════════════════════ */}
        <section id="home" className="grid min-h-[min(92vh,880px)] items-center gap-12 py-10 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:py-16 section-snap-target">
          {/* Hero text — staggered entry */}
          <motion.div
            style={{
              x: useTransform(mouseX, x => x * 10),
              y: parallaxHeroText,
            }}
            className="will-change-transform"
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              className="portavia-hi-badge mb-6 inline-block rounded-full px-4 py-1.5 text-xs font-medium shadow-sm"
              variants={heroWordVariant}
            >
              Hi
            </motion.span>
            <motion.h1
              className="theme-text font-['Instrument_Serif',Georgia,serif] text-5xl font-normal tracking-tight md:text-7xl lg:text-[5.25rem] lg:leading-[1.02]"
              variants={heroWordVariant}
            >
              {personalInfo.name}
            </motion.h1>
            <motion.div
              className="mt-6 space-y-1 font-['Instrument_Serif',Georgia,serif] text-4xl font-normal leading-none md:text-6xl lg:text-7xl"
              variants={heroWordVariant}
            >
              <p className="theme-muted">
                {personalInfo.tagline}
              </p>
            </motion.div>
            <motion.p
              className="theme-muted mt-8 max-w-md text-lg leading-relaxed md:text-xl"
              variants={heroWordVariant}
            >
              {personalInfo.bio}
            </motion.p>
            <motion.div className="mt-10 flex flex-wrap gap-4" variants={heroWordVariant}>
              <MagneticWrap intensity={0.25}>
                <a href="#projects" className="portavia-btn-primary">
                  View projects
                </a>
              </MagneticWrap>
              {personalInfo.resumeUrl && (
                <MagneticWrap intensity={0.25}>
                  <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="portavia-btn-ghost">
                    Resume
                  </a>
                </MagneticWrap>
              )}
              <MagneticWrap intensity={0.25}>
                <a href="#contact" className="portavia-btn-ghost">
                  Let&apos;s talk
                </a>
              </MagneticWrap>
            </motion.div>

            {/* Hero Social Icons */}
            <motion.div className="mt-8 flex gap-5" variants={heroWordVariant}>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="theme-muted hover:theme-text transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="theme-muted hover:theme-text transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </motion.div>
          </motion.div>

          {/* Hero profile card — drop-from-top entry */}
          <motion.div
            className="relative mx-auto w-full max-w-md md:max-w-none"
            style={{ y: parallaxHeroCard }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ProfileCard3D
              imageSrc={heroImg}
              badgeText="Available for work"
              isDark={isDark}
              scrollProgress={scrollYProgress}
            />
            {/* Decorative glassmorphism cubes */}
            <motion.div
              className="portavia-deco-square pointer-events-none absolute -right-4 -bottom-6 hidden h-28 w-28 rounded-2xl border shadow-lg backdrop-blur-sm md:block"
              style={{
                transform: deco1Transform,
                background: isDark
                  ? 'rgba(139,92,246,0.06)'
                  : 'rgba(255,255,255,0.5)',
              }}
              aria-hidden
            />
            <motion.div
              className="portavia-deco-square pointer-events-none absolute -left-6 -top-4 hidden h-20 w-20 rounded-xl border shadow-md backdrop-blur-sm md:block"
              style={{
                transform: deco2Transform,
                opacity: 0.6,
                background: isDark
                  ? 'rgba(34,211,238,0.05)'
                  : 'rgba(251,191,36,0.08)',
              }}
              aria-hidden
            />
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════
            SERVICES
            ═══════════════════════════════════════ */}
        <SectionReveal className="py-20 md:py-28" id="skills">
          <StaggerChild>
            <p className="theme-subtle text-center text-xs font-semibold uppercase tracking-[0.35em]">
              Technical Skills
            </p>
          </StaggerChild>
          <StaggerChild>
            <p className="theme-muted mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed md:text-xl">
              I focus on building scalable, intelligent, and user-centric digital products using modern web technologies and AI.
            </p>
          </StaggerChild>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <StaggerChild key={s.title}>
                <MagneticWrap intensity={0.15} className="h-full">
                  <Card3D className="h-full" intensity={12} glow>
                    <article className="portavia-service-card">
                      <span className="portavia-service-num">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="theme-text mt-4 font-['Instrument_Serif',Georgia,serif] text-2xl">
                        {s.title}
                      </h3>
                      <ul className="theme-muted mt-4 space-y-2.5 text-sm leading-relaxed">
                        {s.items.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span
                              className={`mt-2 h-1 w-1 shrink-0 rounded-full ${isDark ? 'bg-violet-400/80' : 'bg-amber-600/70'}`}
                            />
                            {line}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Card3D>
                </MagneticWrap>
              </StaggerChild>
            ))}
          </div>
        </SectionReveal>

        {/* ═══════════════════════════════════════
            ABOUT
            ═══════════════════════════════════════ */}
        <SectionReveal className="py-20 md:py-28" id="about">
          <StaggerChild>
            <Card3D className="rounded-[2rem]" intensity={8} glow>
              <section className="about-panel p-8 backdrop-blur-md md:p-12">
                <h2 className="theme-text font-['Instrument_Serif',Georgia,serif] text-3xl md:text-4xl">
                  About me
                </h2>
                <p className="theme-muted mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
                  Hi, I&apos;m Aditya — a web developer passionate about building meaningful digital products:
                  from polished marketing sites to complex apps with AI and 3D where it actually helps users.
                </p>
                <div className="theme-border mt-12 grid grid-cols-1 gap-10 border-t pt-10 sm:grid-cols-3">
                  <AnimatedStat value={3} suffix="+" label="Projects Built" />
                  <AnimatedStat value={100} suffix="+" label="DSA Problems" />
                  <AnimatedStat value={2} suffix="+" label="Hackathons" />
                </div>
                <div className="theme-muted mt-10 flex flex-wrap gap-8 text-sm">
                  <div>
                    <p className="theme-subtle text-xs font-semibold uppercase tracking-wider">Email</p>
                    <a href={`mailto:${personalInfo.email}`} className="link-accent mt-1 block font-medium">
                      {personalInfo.email}
                    </a>
                  </div>
                  <div>
                    <p className="theme-subtle text-xs font-semibold uppercase tracking-wider">Phone</p>
                    <a href={`tel:${personalInfo.phone}`} className="link-accent mt-1 block font-medium">
                      {personalInfo.phone}
                    </a>
                  </div>
                  <div>
                    <p className="theme-subtle text-xs font-semibold uppercase tracking-wider">Location</p>
                    <span className="theme-text mt-1 block font-medium">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
                <div className="theme-muted mt-8 flex flex-wrap gap-6 text-sm">
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="link-accent flex items-center gap-2.5 font-medium transition-transform hover:scale-105">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    GitHub
                  </a>
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="link-accent flex items-center gap-2.5 font-medium transition-transform hover:scale-105">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    LinkedIn
                  </a>
                </div>
              </section>
            </Card3D>
          </StaggerChild>
        </SectionReveal>
      </motion.main>

      {/* ═══════════════════════════════════════
          JOURNEY TIMELINE — OUTSIDE motion.main
          position:sticky requires NO ancestor transforms
          ═══════════════════════════════════════ */}
      <div className="relative z-10 mx-auto w-[min(1120px,92%)]">
        <TimelineSection isDark={isDark} />
      </div>

      {/* ── Continue content in a second motion wrapper ── */}
      <motion.main
        className="portavia-3d-root relative z-10 mx-auto w-[min(1120px,92%)] pb-20"
        style={{
          rotateX: shouldReduceMotion ? 0 : cameraRotateX,
          translateZ: shouldReduceMotion ? 0 : cameraTranslateZ,
          pointerEvents: 'none',
        }}
      >
        {/* ═══════════════════════════════════════
            FEATURED PROJECTS — 3D CARD STACK ⭐
            ═══════════════════════════════════════ */}
        <SectionReveal className="py-20 md:py-28" id="projects">
          <StaggerChild>
            <h2 className="theme-text font-['Instrument_Serif',Georgia,serif] text-3xl md:text-4xl">
              Featured projects
            </h2>
          </StaggerChild>
          <StaggerChild>
            <p className="theme-muted mt-4 max-w-2xl">
              Selected work that blends strategy with craft — solving real problems through thoughtful
              engineering and storytelling.
            </p>
          </StaggerChild>
          <StaggerChild className="mt-12">
            <div style={{ pointerEvents: 'auto' }}>
              <ProjectStack3D projects={projects} isDark={isDark} />
            </div>
          </StaggerChild>
        </SectionReveal>



        {/* ═══════════════════════════════════════
            CONTACT
            ═══════════════════════════════════════ */}
        <SectionReveal className="py-20 md:py-28" id="contact">
          <section className="mx-auto max-w-lg" style={{ pointerEvents: 'auto' }}>
            <StaggerChild>
              <h2 className="theme-text text-center font-['Instrument_Serif',Georgia,serif] text-3xl md:text-[2.5rem]">
                Let&apos;s Build Something Powerful
              </h2>
            </StaggerChild>
            <StaggerChild>
              <p className="theme-muted mt-4 text-center">
                Have an idea or opportunity? Let&apos;s collaborate and turn it into a real product.
              </p>
            </StaggerChild>
            <StaggerChild className="mt-10">
              <div style={{ pointerEvents: 'auto' }}>
                <Card3D intensity={9} glow>
                  <div className="contact-shell p-8 backdrop-blur-md">
                    <form onSubmit={onSubmit} className="space-y-5">
                      <div>
                        <label className="portavia-label">Name</label>
                        <input name="name" className="portavia-input" type="text" placeholder="Your name" required />
                      </div>
                      <div>
                        <label className="portavia-label">Email</label>
                        <input name="email" className="portavia-input" type="email" placeholder="you@domain.com" required />
                      </div>
                      <div>
                        <label className="portavia-label">Service needed?</label>
                        <select name="service" className="portavia-input portavia-select" defaultValue="">
                          <option value="" disabled>
                            Select…
                          </option>
                          <option>Full-stack product</option>
                          <option>Marketing / portfolio site</option>
                          <option>3D / immersive hero</option>
                          <option>AI features & integration</option>
                        </select>
                      </div>
                      <div>
                        <label className="portavia-label">What can I help you with?</label>
                        <textarea name="message" className="portavia-input min-h-[120px] resize-y" placeholder="Tell me about goals, timeline, and links…" required />
                      </div>
                      <MagneticWrap intensity={0.2}>
                        <button type="submit" className="portavia-submit w-full">
                          Submit
                        </button>
                      </MagneticWrap>
                    </form>
                    <AnimatePresence>
                      {submitted && (
                        <motion.p
                          className={`mt-4 text-center text-sm font-medium ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                        >
                          Thank you — I&apos;ll get back to you shortly.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </Card3D>
              </div>
            </StaggerChild>
            <StaggerChild>
              <div className="theme-muted mt-10 flex flex-wrap justify-center gap-8 text-center text-sm">
                <div>
                  <p className="theme-subtle text-xs uppercase tracking-wider">Email</p>
                  <a href={`mailto:${personalInfo.email}`} className="link-accent font-medium">
                    {personalInfo.email}
                  </a>
                </div>
                <div>
                  <p className="theme-subtle text-xs uppercase tracking-wider">Phone</p>
                  <a href={`tel:${personalInfo.phone}`} className="link-accent font-medium">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
            </StaggerChild>
          </section>
        </SectionReveal>

        <footer className="site-footer mt-16 border-t py-10 text-center">
          <p className="theme-muted text-sm">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="theme-subtle mt-2 text-xs">
            Inspired by editorial portfolio layouts · Built with React & Vite
          </p>
        </footer>
      </motion.main>
    </div>
  )
}
