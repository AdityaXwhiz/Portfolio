"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";

import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scrollProgressRef: MutableRefObject<number>;
  isReducedMotion: boolean;
  isTouchDevice: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used within SmoothScrollProvider.");
  }
  return ctx;
}

/**
 * Unified Lenis + GSAP ScrollTrigger coordinator tuned for ultra-smooth
 * trackpad & wheel scrolling on desktop displays.
 *
 * - Uses continuous exponential lerp (0.085) instead of fixed-duration cubic
 *   clamping so Mac trackpad inertia and rapid wheel flicks feel weightless.
 * - Shares GSAP's single ticker loop (lagSmoothing disabled) so Lenis and
 *   ScrollTrigger stay phase-locked with zero double-smoothing jitter.
 * - Preserves 100% native touch scrolling on mobile devices.
 * - Disables smoothing completely when prefers-reduced-motion is requested.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    ensureGsapRegistered();

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    const reduced = reducedMotionQuery.matches;
    const touch = coarsePointerQuery.matches;
    setIsReducedMotion(reduced);
    setIsTouchDevice(touch);

    const updateNativeProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    if (reduced || touch) {
      document.documentElement.dataset.scrollEngine = reduced
        ? "native-reduced-motion"
        : "native-touch";
      updateNativeProgress();
      window.addEventListener("scroll", updateNativeProgress, { passive: true });
      return () => {
        window.removeEventListener("scroll", updateNativeProgress);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      autoResize: true,
      anchors: false,
    });

    setLenisInstance(lenis);
    document.documentElement.dataset.scrollEngine = "lenis-gsap";

    const handleLenisScroll = ({ progress }: { progress: number }) => {
      scrollProgressRef.current = progress;
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const pathPart = href.slice(0, hashIndex);
      if (pathPart && pathPart !== window.location.pathname) {
        return;
      }

      const id = href.slice(hashIndex + 1);
      if (!id) return;

      const destination = document.getElementById(id);
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination, {
        offset: -76,
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      window.history.pushState(null, "", `#${id}`);

      if (!destination.hasAttribute("tabindex")) {
        destination.setAttribute("tabindex", "-1");
      }
      destination.focus({ preventScroll: true });
    };

    document.addEventListener("click", handleAnchorClick);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
    }

    const handleMotionChange = () => {
      if (reducedMotionQuery.matches) {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenisInstance(null);
        setIsReducedMotion(true);
        document.documentElement.dataset.scrollEngine = "native-reduced-motion";
      }
    };

    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      gsap.ticker.remove(tick);
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();
    const timer = window.setTimeout(() => {
      lenisInstance?.resize();
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, lenisInstance]);

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis: lenisInstance,
      scrollProgressRef,
      isReducedMotion,
      isTouchDevice,
    }),
    [lenisInstance, isReducedMotion, isTouchDevice]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
