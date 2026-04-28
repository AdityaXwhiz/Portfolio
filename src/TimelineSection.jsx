import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect, useCallback, useMemo } from 'react'
import heroImg from './assets/hero.png'
import './timeline.css'


/* ═══════════════════════════════════════════
   TIMELINE DATA
   ═══════════════════════════════════════════ */

const milestones = [
  {
    year: '2023',
    title: 'Completed Schooling',
    description:
      'Completed my schooling at Patanjali Rishikul, Prayagraj. This laid the foundation for my academic journey and interest in technology.',
    icon: '🎓',
  },
  {
    year: '2024',
    title: 'Started B.Tech',
    description:
      'Began my Bachelor of Technology at Bennett University. Immersed myself in computer science fundamentals and started exploring the vast world of software engineering.',
    icon: '🏫',
  },
  {
    year: '2024',
    title: 'Google Developers Group',
    description:
      'Joined as a Multimedia Core member of Google Developers Group at Bennett University, collaborating on creative projects and community events.',
    icon: '🎨',
  },
  {
    year: '2025',
    title: 'Building Projects',
    description:
      'Started building impactful projects like CivicSync and others, focusing on solving real-world problems through technology and clean code.',
    icon: '💻',
  },
  {
    year: '2025',
    title: 'Hackathon Achievement',
    description:
      'Achieved Rank 42 out of 626 teams at the SIH college level hackathon, showcasing problem-solving skills under pressure.',
    icon: '🏆',
  },
  {
    year: '2026',
    title: 'AWS Certified',
    description:
      'Became an AWS Certified Cloud Practitioner, validating my knowledge of cloud concepts, security, and infrastructure.',
    icon: '☁️',
  },
]

/* ═══════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════ */

const STEP_EASE = [0.23, 1, 0.32, 1]
const DEBOUNCE_MS = 600 // wheel debounce between steps
const EXIT_SCROLL_PX = 140 // nudge to escape section

/* ═══════════════════════════════════════════
   MILESTONE NODE — Center column dot
   ═══════════════════════════════════════════ */

function MilestoneNode({ milestone, index, activeIndex, onClick }) {
  const isActive = index === activeIndex
  const isPast = index < activeIndex

  return (
    <button
      type="button"
      className={`tl-node ${isActive ? 'is-active' : ''} ${isPast ? 'is-past' : ''}`}
      onClick={() => onClick(index)}
      aria-label={`Go to milestone: ${milestone.title}`}
    >
      {/* Year label */}
      <span className={`tl-node-year ${isActive ? 'is-active' : ''}`}>
        {milestone.year}
      </span>

      {/* Dot */}
      <span className={`tl-node-dot ${isActive ? 'is-active' : ''}`}>
        <span className="tl-node-icon">{milestone.icon}</span>
        <span className={`tl-node-ring ${isActive ? 'is-visible' : ''}`} />
      </span>

      {/* Title */}
      <span className={`tl-node-title ${isActive ? 'is-active' : ''}`}>
        {milestone.title}
      </span>
    </button>
  )
}

/* ═══════════════════════════════════════════
   DESCRIPTION CARD — Right column
   ═══════════════════════════════════════════ */

const cardVariants = {
  initial: { opacity: 0, y: 40, scale: 0.96 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: STEP_EASE },
  },
  exit: {
    opacity: 0,
    y: -30,
    scale: 0.97,
    transition: { duration: 0.35, ease: STEP_EASE },
  },
}

function DescriptionCard({ milestone, activeIndex, isDark }) {
  return (
    <div className={`tl-desc-card ${isDark ? 'dark' : 'light'}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          className="tl-desc-inner"
          variants={cardVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <div className="tl-desc-icon">{milestone.icon}</div>
          <div className="tl-desc-year">{milestone.year}</div>
          <h3 className="tl-desc-title">{milestone.title}</h3>
          <p className="tl-desc-text">{milestone.description}</p>

          {/* Progress pips */}
          <div className="tl-desc-pips">
            {milestones.map((_, i) => (
              <div
                key={i}
                className={`tl-pip ${
                  i === activeIndex ? 'is-active' : i < activeIndex ? 'is-past' : ''
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ═══════════════════════════════════════════
   PROFILE CARD — Left column
   ═══════════════════════════════════════════ */

function ProfileSideCard({ isDark, activeIndex }) {
  return (
    <div className={`tl-profile-card ${isDark ? 'dark' : 'light'}`}>
      <div className={`tl-profile-glow ${isDark ? 'dark' : 'light'}`} />
      <div className="tl-profile-img-wrap">
        <img src={heroImg} alt="Profile" className="tl-profile-img" />
        {/* Step counter badge */}
        <div className="tl-profile-counter">
          <span className="tl-counter-num">{activeIndex + 1}</span>
          <span className="tl-counter-sep">/</span>
          <span className="tl-counter-total">{milestones.length}</span>
        </div>
      </div>
      <div className="tl-profile-info">
        <p className="tl-profile-name">Aditya Singh</p>
        <p className="tl-profile-role">Full Stack Developer</p>
        <div className="tl-profile-socials mt-3 flex gap-4">
          <a href="https://github.com/AdityaXwhiz" target="_blank" rel="noopener noreferrer" className="tl-social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a href="https://www.linkedin.com/in/aditya-singh-628082322/" target="_blank" rel="noopener noreferrer" className="tl-social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */

export default function TimelineSection({ isDark }) {
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const isLockedRef = useRef(false)
  const isNudgingRef = useRef(false) // prevents double-nudge during release
  const [isEngaged, setIsEngaged] = useState(false) // true = scroll locked

  // ─── Line fill percentage ───
  const lineFill = useMemo(
    () => ((activeIndex + 0.5) / milestones.length) * 100,
    [activeIndex],
  )

  // ─── Check if section fills the viewport ───
  const checkInView = useCallback(() => {
    const el = sectionRef.current
    if (!el) return false
    const rect = el.getBoundingClientRect()
    // More robust check: is the section roughly centered and covering the viewport?
    // Using 50px tolerance for entry
    const isCentered = Math.abs(rect.top) < 50
    return isCentered && rect.bottom >= window.innerHeight - 50
  }, [])

  // ─── Engage / disengage scroll lock ───
  useEffect(() => {
    if (isEngaged) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isEngaged])

  // ─── Wheel handler: step through milestones ───
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleWheel = (e) => {
      const inView = checkInView()

      if (!inView) {
        // Not covering viewport — release
        setIsEngaged(false)
        return
      }

      // We're covering viewport — engage
      setIsEngaged(true)
      e.preventDefault()

      if (isLockedRef.current) return
      isLockedRef.current = true

      const scrollDown = e.deltaY > 0

      setActiveIndex((prev) => {
        if (scrollDown) {
          if (prev < milestones.length - 1) return prev + 1
          // At last step, nudge page out
          if (!isNudgingRef.current) {
            isNudgingRef.current = true
            setTimeout(() => {
              setIsEngaged(false)
              document.body.style.overflow = ''
              window.scrollBy({ top: EXIT_SCROLL_PX, behavior: 'smooth' })
              setTimeout(() => { isNudgingRef.current = false }, 1000)
            }, 50)
          }
          return prev
        } else {
          if (prev > 0) return prev - 1
          // At first step, nudge page out upwards
          if (!isNudgingRef.current) {
            isNudgingRef.current = true
            setTimeout(() => {
              setIsEngaged(false)
              document.body.style.overflow = ''
              window.scrollBy({ top: -EXIT_SCROLL_PX, behavior: 'smooth' })
              setTimeout(() => { isNudgingRef.current = false }, 1000)
            }, 50)
          }
          return prev
        }
      })

      setTimeout(() => {
        isLockedRef.current = false
      }, DEBOUNCE_MS)
    }

    // Touch support for mobile
    let touchStartY = 0
    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY
    }
    const handleTouchEnd = (e) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY
      if (Math.abs(deltaY) < 30) return // ignore small swipes
      handleWheel({ deltaY, preventDefault: () => {} })
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    section.addEventListener('touchstart', handleTouchStart, { passive: true })
    section.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      section.removeEventListener('touchstart', handleTouchStart)
      section.removeEventListener('touchend', handleTouchEnd)
      document.body.style.overflow = ''
    }
  }, [checkInView])

  // ─── Keyboard navigation while engaged ───
  useEffect(() => {
    if (!isEngaged) return
    const handleKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveIndex((p) => Math.min(p + 1, milestones.length - 1))
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveIndex((p) => Math.max(p - 1, 0))
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isEngaged])

  const activeMilestone = milestones[activeIndex]

  // ─── Reduced-motion fallback ───
  if (reduce) {
    return (
      <div className="tl-reduced">
        <h3 className="tl-reduced-heading">Journey</h3>
        <div className="tl-reduced-list">
          {milestones.map((m, i) => (
            <div key={i} className="tl-reduced-item">
              <span className="tl-reduced-year">{m.year}</span>
              <div>
                <h4 className="tl-reduced-title">{m.title}</h4>
                <p className="tl-reduced-desc">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section
      ref={sectionRef}
      className={`tl-section ${isEngaged ? 'is-engaged' : ''}`}
      aria-label="Journey timeline"
    >
      {/* ── Background ambient layer ── */}
      <div className="tl-bg-layer" aria-hidden>
        <div className={`tl-bg-orb tl-bg-orb-1 ${isDark ? 'dark' : 'light'}`} />
        <div className={`tl-bg-orb tl-bg-orb-2 ${isDark ? 'dark' : 'light'}`} />
        <div className={`tl-bg-orb tl-bg-orb-3 ${isDark ? 'dark' : 'light'}`} />
      </div>

      {/* ── 3-column grid ── */}
      <div className="tl-grid">
        {/* LEFT — Profile */}
        <div className="tl-col tl-col-left">
          <ProfileSideCard isDark={isDark} activeIndex={activeIndex} />
        </div>

        {/* CENTER — Timeline nodes + line */}
        <div className="tl-col tl-col-center">
          <div className="tl-line-track">
            <div
              className={`tl-line-fill ${isDark ? 'dark' : 'light'}`}
              style={{ height: `${lineFill}%` }}
            />
          </div>

          <div className="tl-nodes">
            {milestones.map((m, i) => (
              <MilestoneNode
                key={i}
                milestone={m}
                index={i}
                activeIndex={activeIndex}
                onClick={setActiveIndex}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — Description */}
        <div className="tl-col tl-col-right">
          <DescriptionCard
            milestone={activeMilestone}
            activeIndex={activeIndex}
            isDark={isDark}
          />
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <AnimatePresence>
        {activeIndex === 0 && (
          <motion.div
            className="tl-scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="tl-scroll-hint-arrow">↓</span>
            <span>Scroll to explore</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
