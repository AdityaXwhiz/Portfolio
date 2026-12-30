/**
 * Unified Motion Design System (Portfolio V2 — Phase A Foundation)
 *
 * Shared easing, timing, spring physics, and spatial depth constants consumed
 * across Framer Motion, GSAP timelines/ScrollTrigger, CSS transitions, and
 * Three.js / React Three Fiber camera & geometry interpolation.
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const CSS_EASE_EDITORIAL = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Equivalent smooth deceleration curve for GSAP timelines and scrubbed tweens. */
export const GSAP_EASE_EDITORIAL = "power3.out";
export const GSAP_EASE_IN_OUT = "power3.inOut";

export const MOTION_DURATION = {
  /** Micro button & press feedback (150–250ms) */
  micro: 0.2,
  /** Hover transitions & card depth responses (250–400ms) */
  hover: 0.32,
  /** Route & page overlay transitions (400–700ms) */
  page: 0.45,
  /** Masked text & editorial line reveals (500–800ms) */
  textReveal: 0.65,
  /** Standard section & content entrances (600–1000ms) */
  reveal: 0.72,
  /** Hero display line mask cadence */
  heroLine: 0.68,
  /** Architecture SVG path drawing */
  diagramPath: 0.72,
} as const;

export const HERO_LINE_STAGGER = 0.065;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.05,
} as const;

/** Spring presets tuned for organic editorial weight (never overly bouncy). */
export const MOTION_SPRINGS = {
  magnetic: { type: "spring", stiffness: 260, damping: 24, mass: 0.6 } as const,
  tilt: { type: "spring", stiffness: 220, damping: 26, mass: 0.7 } as const,
  settle: { type: "spring", stiffness: 180, damping: 28, mass: 0.9 } as const,
  drawer: { type: "spring", stiffness: 320, damping: 34, mass: 0.8 } as const,
};

/** Spatial depth limits keeping typography legible and avoiding exaggerated tilt. */
export const SPATIAL_TOKENS = {
  cardPerspectivePx: 1100,
  maxCardTiltDeg: 6.5,
  maxBentoTiltDeg: 5,
  foregroundLiftPx: 28,
  pointerDamping: 0.1,
  webglDamping: 0.075,
} as const;

/**
 * Pure frame-rate-independent exponential damping helper used by pointer
 * tracking and 3D scene interpolation so motion feels identical across
 * 60 Hz and 120 Hz displays.
 */
export function damp(current: number, target: number, lambda: number, deltaSeconds: number): number {
  const safeDelta = Math.min(Math.max(deltaSeconds, 0), 0.1);
  return current + (target - current) * (1 - Math.exp(-lambda * safeDelta));
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
