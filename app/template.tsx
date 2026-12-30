"use client";

import { useRef, type ReactNode } from "react";

import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { gsap, useGsapContext } from "@/lib/gsap";
import { GSAP_EASE_EDITORIAL, MOTION_DURATION } from "@/lib/motion";

/**
 * Coordinated App Router page transition combining a crisp top editorial
 * reveal veil with a gentle content settle that clears inline transforms
 * immediately upon completion (zero sticky/pinned regressions, instant
 * browser back/forward support, zero artificial loading delay).
 */
export default function Template({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { mounted, prefersReducedMotion } = useDeviceCapabilities();

  useGsapContext(
    () => {
      const veil = veilRef.current;
      const content = contentRef.current;
      if (!veil || !content) return;

      const tl = gsap.timeline();
      tl.fromTo(
        veil,
        { scaleY: 1, opacity: 0.9 },
        {
          scaleY: 0,
          opacity: 0,
          duration: MOTION_DURATION.page,
          ease: GSAP_EASE_EDITORIAL,
          clearProps: "transform,opacity",
        },
        0
      ).fromTo(
        content,
        { y: 10 },
        {
          y: 0,
          duration: MOTION_DURATION.page,
          ease: GSAP_EASE_EDITORIAL,
          clearProps: "transform",
        },
        0.04
      );
    },
    containerRef,
    [mounted],
    mounted && !prefersReducedMotion
  );

  return (
    <div ref={containerRef} className="relative">
      {!prefersReducedMotion ? (
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-24 origin-top bg-gradient-to-b from-canvas via-canvas/70 to-transparent opacity-0"
        />
      ) : null}
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
