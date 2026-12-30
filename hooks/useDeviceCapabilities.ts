"use client";

import { useEffect, useState } from "react";

export interface DeviceCapabilities {
  mounted: boolean;
  prefersReducedMotion: boolean;
  isCoarsePointer: boolean;
  canUseWebGL: boolean;
  /** Capped DPR tuple [min, max] suitable for React Three Fiber <Canvas dpr={...} /> */
  adaptiveDpr: [number, number];
  /** True when desktop pointer-driven & scroll-scrubbed effects should run */
  supportsRichDesktopMotion: boolean;
}

let cachedWebGLSupport: boolean | null = null;

function detectWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport;
  }
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { powerPreference: "high-performance", failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });

    if (!gl) {
      cachedWebGLSupport = false;
      return false;
    }

    // Release temporary probe context immediately to avoid exhausting WebGL slots
    const loseExt = gl.getExtension("WEBGL_lose_context");
    loseExt?.loseContext();
    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

function computeAdaptiveDpr(isCoarsePointer: boolean): [number, number] {
  if (typeof window === "undefined") {
    return [1, 1.5];
  }
  const hardwareCores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency ?? 4 : 4;
  const maxAllowed = isCoarsePointer ? 1.25 : hardwareCores <= 4 ? 1.5 : 1.75;
  const capped = Math.min(window.devicePixelRatio || 1, maxAllowed);
  return [1, Math.max(1, Number(capped.toFixed(2)))];
}

const SSR_DEFAULT: DeviceCapabilities = {
  mounted: false,
  prefersReducedMotion: false,
  isCoarsePointer: false,
  canUseWebGL: false,
  adaptiveDpr: [1, 1.5],
  supportsRichDesktopMotion: false,
};

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(SSR_DEFAULT);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const webgl = detectWebGLSupport();

    const update = () => {
      const prefersReducedMotion = reducedMotionQuery.matches;
      const isCoarsePointer = coarsePointerQuery.matches;
      setCapabilities({
        mounted: true,
        prefersReducedMotion,
        isCoarsePointer,
        canUseWebGL: webgl,
        adaptiveDpr: computeAdaptiveDpr(isCoarsePointer),
        supportsRichDesktopMotion: !prefersReducedMotion && !isCoarsePointer,
      });
    };

    update();
    reducedMotionQuery.addEventListener("change", update);
    coarsePointerQuery.addEventListener("change", update);

    return () => {
      reducedMotionQuery.removeEventListener("change", update);
      coarsePointerQuery.removeEventListener("change", update);
    };
  }, []);

  return capabilities;
}
