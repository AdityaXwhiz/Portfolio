"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, type DependencyList, type RefObject } from "react";

let pluginsRegistered = false;

/**
 * Registers GSAP ScrollTrigger safely once on the client and sets global defaults
 * aligned with the portfolio's editorial easing system.
 */
export function ensureGsapRegistered(): typeof gsap {
  if (typeof window !== "undefined" && !pluginsRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false });
    ScrollTrigger.config({ ignoreMobileResize: true });
    pluginsRegistered = true;
  }
  return gsap;
}

export { gsap, ScrollTrigger };

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Scoped GSAP context hook with automatic revert() cleanup for React 18
 * StrictMode safety and zero leaked ScrollTriggers across route changes.
 */
export function useGsapContext(
  setup: (context: gsap.Context) => void,
  scope: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
  enabled: boolean = true
): void {
  useIsomorphicLayoutEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    ensureGsapRegistered();

    const ctx = gsap.context((self) => {
      setup(self);
    }, scope.current ?? undefined);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, ...deps]);
}
