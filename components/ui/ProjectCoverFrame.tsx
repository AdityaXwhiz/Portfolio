import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface CoverPalette {
  /** Scoped background for the project cover stage */
  bg: string;
  /** Subtle border tint tailored to the cover */
  border: string;
  /** Primary foreground inside the cover */
  ink: string;
  /** Secondary muted label inside the cover */
  muted: string;
  /** Scoped accent color isolated to this cover */
  accent: string;
}

interface ProjectCoverFrameProps {
  palette: CoverPalette;
  className?: string;
  children: ReactNode;
}

/**
 * Isolates a project's distinct visual identity through scoped CSS custom
 * properties so individual covers feel bespoke without disrupting the global
 * light/dark editorial colour system.
 */
export function ProjectCoverFrame({
  palette,
  className,
  children,
}: ProjectCoverFrameProps) {
  const scopedVars = {
    "--cover-bg": palette.bg,
    "--cover-border": palette.border,
    "--cover-ink": palette.ink,
    "--cover-muted": palette.muted,
    "--cover-accent": palette.accent,
  } as CSSProperties;

  return (
    <div
      style={scopedVars}
      className={cn(
        "relative overflow-hidden rounded-lg border bg-[var(--cover-bg)] border-[var(--cover-border)] text-[var(--cover-ink)]",
        className
      )}
    >
      {children}
    </div>
  );
}
