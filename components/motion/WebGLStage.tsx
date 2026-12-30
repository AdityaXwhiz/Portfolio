"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";

import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { cn } from "@/lib/cn";

interface WebGLErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("[WebGLStage] Falling back to static visual due to WebGL error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface WebGLStageRenderProps {
  /** True while the stage container intersects the viewport (pauses 3D loops offscreen). */
  isVisible: boolean;
  /** Capped adaptive DPR tuple for React Three Fiber <Canvas dpr={...} /> */
  dpr: [number, number];
  /** True on touch/coarse-pointer viewports so scenes can simplify geometry cleanly. */
  isCompactDevice: boolean;
}

interface WebGLStageProps {
  /** Fallback rendered on SSR, non-WebGL devices, reduced motion, or WebGL context errors. */
  fallback: ReactNode;
  /** Lazy-loaded R3F scene factory receiving visibility & adaptive DPR controls. */
  children: (props: WebGLStageRenderProps) => ReactNode;
  /** When true, falls back statically if prefers-reduced-motion is enabled (default true). */
  respectReducedMotion?: boolean;
  /** IntersectionObserver rootMargin for smooth pre-warming before entering viewport. */
  rootMargin?: string;
  className?: string;
}

/**
 * Performance-guarded host for Three.js / React Three Fiber experiences:
 * - Probes WebGL capability safely before mounting a canvas.
 * - Wraps scenes in an ErrorBoundary for zero crashes on context loss.
 * - Tracks viewport intersection so animation loops pause automatically offscreen.
 * - Degrades cleanly to accessible fallback content when WebGL or motion is disabled.
 */
export function WebGLStage({
  fallback,
  children,
  respectReducedMotion = true,
  rootMargin = "160px 0px",
  className,
}: WebGLStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { mounted, canUseWebGL, prefersReducedMotion, isCoarsePointer, adaptiveDpr } =
    useDeviceCapabilities();

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  const shouldRenderWebGL =
    mounted &&
    canUseWebGL &&
    !(respectReducedMotion && prefersReducedMotion);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {shouldRenderWebGL ? (
        <WebGLErrorBoundary fallback={fallback}>
          {children({
            isVisible,
            dpr: adaptiveDpr,
            isCompactDevice: isCoarsePointer,
          })}
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
