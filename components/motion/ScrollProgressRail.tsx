"use client";

import { useRef } from "react";

import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { gsap, useGsapContext } from "@/lib/gsap";

/**
 * Hairline 2px reading-progress indicator synchronized with Lenis + GSAP
 * ScrollTrigger via GPU-composited scaleX (zero React re-renders on scroll).
 */
export function ScrollProgressRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const { mounted, prefersReducedMotion } = useDeviceCapabilities();

  useGsapContext(
    () => {
      const rail = railRef.current;
      if (!rail) return;

      gsap.fromTo(
        rail,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    },
    railRef,
    [mounted],
    mounted && !prefersReducedMotion
  );

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={railRef}
        className="h-full w-full origin-left bg-accent/80 will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
