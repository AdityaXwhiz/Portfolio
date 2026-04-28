import { useEffect, useRef, useState, useCallback } from 'react'

/**
 * Scroll-event-driven progress hook.
 * Only updates on actual scroll — NO continuous RAF loop.
 * Returns a normalized progress value [0, 1].
 */
export default function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const [direction, setDirection] = useState(0) // -1 up, 0 idle, 1 down
  const lastScrollRef = useRef(0)
  const rafRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const y = window.scrollY || window.pageYOffset
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const raw = docHeight > 0 ? y / docHeight : 0

      const dir = y > lastScrollRef.current ? 1 : y < lastScrollRef.current ? -1 : 0
      lastScrollRef.current = y

      setProgress(raw)
      setScrollY(y)
      setDirection(dir)
      rafRef.current = null
    }

    const onScroll = () => {
      // Debounce to one update per animation frame
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update() // initial value
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return { progress, scrollY, direction }
}
