"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import {
  EASE_EDITORIAL,
  HERO_LINE_STAGGER,
  MOTION_DURATION,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface LineMaskRevealProps {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

/**
 * Reveals hero headline lines through overflow-hidden masks staggered ~60ms apart.
 * Animates once on initial entry and renders immediately when reduced motion is preferred.
 */
export function LineMaskReveal({
  lines,
  className,
  lineClassName,
  delay = 0.04,
}: LineMaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <span className={cn("block", className)}>
        {lines.map((line, index) => (
          <span key={index} className={cn("block", lineClassName)}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={cn("block", className)}>
      {lines.map((line, index) => (
        <span
          key={index}
          className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
        >
          <motion.span
            className={cn("block will-change-transform", lineClassName)}
            initial={{ y: "28%", opacity: 1 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: MOTION_DURATION.heroLine,
              delay: delay + index * HERO_LINE_STAGGER,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

type RevealVariant = "rise" | "clip" | "fade" | "scale";

interface RevealProps {
  variant?: RevealVariant;
  delay?: number;
  immediate?: boolean;
  className?: string;
  children: ReactNode;
}

export function Reveal({
  variant = "rise",
  delay = 0,
  immediate = false,
  className,
  children,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialByVariant = {
    rise: { opacity: 0, y: 20 },
    clip: { opacity: 0, clipPath: "inset(0 0 14% 0)" },
    fade: { opacity: 0 },
    scale: { opacity: 0, scale: 0.985 },
  }[variant];

  const targetByVariant = {
    rise: { opacity: 1, y: 0 },
    clip: { opacity: 1, clipPath: "inset(0 0 0% 0)" },
    fade: { opacity: 1 },
    scale: { opacity: 1, scale: 1 },
  }[variant];

  return (
    <motion.div
      className={className}
      initial={initialByVariant}
      {...(immediate
        ? { animate: targetByVariant }
        : { whileInView: targetByVariant, viewport: VIEWPORT_ONCE })}
      transition={{
        duration: MOTION_DURATION.reveal,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  className?: string;
  children: ReactNode;
}

export function StaggerGrid({ className, children }: StaggerGridProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.52,
            ease: EASE_EDITORIAL,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
