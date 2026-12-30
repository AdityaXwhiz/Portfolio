import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionSurface = "canvas" | "subtle" | "dark";
type SectionSpacing = "compact" | "default" | "spacious";

interface SectionProps {
  id?: string;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  borderTop?: boolean;
  borderBottom?: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  children: ReactNode;
}

const SURFACE_STYLES: Record<SectionSurface, string> = {
  canvas: "bg-canvas text-ink",
  subtle: "bg-surface-subtle text-ink",
  dark: "bg-band-dark text-ink-on-dark",
};

const SPACING_STYLES: Record<SectionSpacing, string> = {
  compact: "py-12 sm:py-16 lg:py-20",
  default: "py-16 sm:py-24 lg:py-30",
  spacious: "py-20 sm:py-28 lg:py-36",
};

export function Section({
  id,
  surface = "canvas",
  spacing = "default",
  borderTop = false,
  borderBottom = false,
  ariaLabel,
  ariaLabelledBy,
  className,
  children,
}: SectionProps) {
  const borderColor = surface === "dark" ? "border-hairline-on-dark" : "border-hairline";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "relative w-full",
        SURFACE_STYLES[surface],
        SPACING_STYLES[spacing],
        borderTop && `border-t ${borderColor}`,
        borderBottom && `border-b ${borderColor}`,
        className
      )}
    >
      {children}
    </section>
  );
}
