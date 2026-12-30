"use client";

import { useEffect, useRef, type MutableRefObject, type RefObject } from "react";

import { clamp, damp } from "@/lib/motion";

export interface DampedPointerState {
  /** Smoothed normalized X in [-1, 1] */
  x: number;
  /** Smoothed normalized Y in [-1, 1] */
  y: number;
  /** Raw target X in [-1, 1] */
  targetX: number;
  /** Raw target Y in [-1, 1] */
  targetY: number;
  /** True while pointer is inside the tracked bounds */
  inside: boolean;
}

interface UsePointerDampedOptions {
  /** Target element to track relative coordinates against; defaults to window viewport. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Exponential damping stiffness (higher = snappier). Default 7. */
  lambda?: number;
  /** Disable listeners & RAF entirely (e.g. on mobile touch or reduced motion). */
  enabled?: boolean;
  /** Optional frame callback invoked whenever damped values move; avoids React re-renders. */
  onUpdate?: (state: DampedPointerState) => void;
}

/**
 * Tracks pointer movement inside a mutable ref with smooth frame-rate-independent
 * damping and returns to resting (0, 0) when the pointer leaves.
 *
 * Causes ZERO React re-renders on pointermove.
 */
export function usePointerDamped({
  containerRef,
  lambda = 7,
  enabled = true,
  onUpdate,
}: UsePointerDampedOptions = {}): MutableRefObject<DampedPointerState> {
  const stateRef = useRef<DampedPointerState>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    inside: false,
  });

  const onUpdateRef = useRef(onUpdate);
  onUpdateRef.current = onUpdate;

  useEffect(() => {
    const state = stateRef.current;

    if (!enabled || typeof window === "undefined") {
      state.x = 0;
      state.y = 0;
      state.targetX = 0;
      state.targetY = 0;
      state.inside = false;
      onUpdateRef.current?.(state);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      state.x = damp(state.x, state.targetX, lambda, dt);
      state.y = damp(state.y, state.targetY, lambda, dt);

      const settled =
        Math.abs(state.x - state.targetX) < 0.0005 &&
        Math.abs(state.y - state.targetY) < 0.0005;

      if (settled) {
        state.x = state.targetX;
        state.y = state.targetY;
      }

      onUpdateRef.current?.(state);

      if (!settled) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(step);
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const el = containerRef?.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        state.targetX = clamp(nx, -1, 1);
        state.targetY = clamp(ny, -1, 1);
      } else {
        const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
        const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
        state.targetX = clamp(nx, -1, 1);
        state.targetY = clamp(ny, -1, 1);
      }

      state.inside = true;
      scheduleTick();
    };

    const handleLeave = () => {
      state.targetX = 0;
      state.targetY = 0;
      state.inside = false;
      scheduleTick();
    };

    const targetNode: Window | HTMLElement = containerRef?.current ?? window;
    targetNode.addEventListener("pointermove", handleMove as EventListener, { passive: true });
    if (containerRef?.current) {
      containerRef.current.addEventListener("pointerleave", handleLeave, { passive: true });
    } else {
      window.addEventListener("blur", handleLeave);
      document.addEventListener("mouseleave", handleLeave);
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      targetNode.removeEventListener("pointermove", handleMove as EventListener);
      if (containerRef?.current) {
        containerRef.current.removeEventListener("pointerleave", handleLeave);
      } else {
        window.removeEventListener("blur", handleLeave);
        document.removeEventListener("mouseleave", handleLeave);
      }
    };
  }, [containerRef, enabled, lambda]);

  return stateRef;
}
