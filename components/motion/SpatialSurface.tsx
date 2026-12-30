"use client";

import { useRef, type ReactNode } from "react";

import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { usePointerDamped } from "@/hooks/usePointerDamped";
import { cn } from "@/lib/cn";
import { SPATIAL_TOKENS } from "@/lib/motion";

interface SpatialSurfaceProps {
  children: ReactNode;
  className?: string;
  /** Maximum X/Y tilt degrees on desktop pointer hover (default 6.5°). */
  maxTiltDeg?: number;
  /** Perspective distance in pixels (default 1100px). */
  perspectivePx?: number;
  /** Disable spatial tilt explicitly if needed. */
  disabled?: boolean;
}

/**
 * Lightweight CSS 3D perspective & damped tilt container.
 *
 * Updates CSS transform & shadow custom properties directly on the DOM node
 * inside a damped RAF loop so pointer motion causes ZERO React re-renders and
 * automatically disables on coarse touch devices or reduced-motion preferences.
 */
export function SpatialSurface({
  children,
  className,
  maxTiltDeg = SPATIAL_TOKENS.maxCardTiltDeg,
  perspectivePx = SPATIAL_TOKENS.cardPerspectivePx,
  disabled = false,
}: SpatialSurfaceProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const { supportsRichDesktopMotion } = useDeviceCapabilities();

  const active = supportsRichDesktopMotion && !disabled;

  usePointerDamped({
    containerRef: outerRef,
    lambda: 8,
    enabled: active,
    onUpdate: (pointer) => {
      const node = innerRef.current;
      if (!node) return;

      const rotateY = pointer.x * maxTiltDeg;
      const rotateX = -pointer.y * maxTiltDeg;

      if (Math.abs(rotateX) < 0.01 && Math.abs(rotateY) < 0.01 && !pointer.inside) {
        node.style.transform = "";
        node.style.setProperty("--spatial-px", "0");
        node.style.setProperty("--spatial-py", "0");
        return;
      }

      node.style.transform = `perspective(${perspectivePx}px) rotateX(${rotateX.toFixed(
        3
      )}deg) rotateY(${rotateY.toFixed(3)}deg)`;
      node.style.setProperty("--spatial-px", pointer.x.toFixed(3));
      node.style.setProperty("--spatial-py", pointer.y.toFixed(3));
    },
  });

  return (
    <div ref={outerRef} className={cn("relative", className)}>
      <div
        ref={innerRef}
        className="h-full w-full will-change-transform [transform-style:preserve-3d]"
      >
        {children}
      </div>
    </div>
  );
}
