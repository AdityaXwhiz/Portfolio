"use client";

import { useRef, type ReactNode } from "react";

import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { usePointerDamped } from "@/hooks/usePointerDamped";
import { cn } from "@/lib/cn";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle desktop-only magnetic wrapper using damped ref interpolation
 * (zero React re-renders on pointermove, disabled on touch & reduced motion).
 */
export function Magnetic({ children, strength = 10, className }: MagneticProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const { supportsRichDesktopMotion } = useDeviceCapabilities();

  usePointerDamped({
    containerRef: outerRef,
    lambda: 9,
    enabled: supportsRichDesktopMotion,
    onUpdate: (pointer) => {
      const node = innerRef.current;
      if (!node) return;
      if (!pointer.inside && Math.abs(pointer.x) < 0.005 && Math.abs(pointer.y) < 0.005) {
        node.style.transform = "";
        return;
      }
      const tx = pointer.x * strength;
      const ty = pointer.y * strength * 0.7;
      node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    },
  });

  return (
    <div ref={outerRef} className={cn("inline-flex", className)}>
      <div ref={innerRef} className="inline-flex will-change-transform">
        {children}
      </div>
    </div>
  );
}
