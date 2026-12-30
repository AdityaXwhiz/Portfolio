import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface EyebrowProps {
  index?: string;
  tone?: "default" | "on-dark" | "accent";
  className?: string;
  children: ReactNode;
}

export function Eyebrow({
  index,
  tone = "default",
  className,
  children,
}: EyebrowProps) {
  const toneClass =
    tone === "on-dark"
      ? "text-ink-on-dark-muted"
      : tone === "accent"
      ? "text-accent"
      : "text-ink-muted";

  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em]",
        toneClass,
        className
      )}
    >
      {index ? (
        <span className="text-accent" aria-hidden="true">
          {index}
        </span>
      ) : null}
      {index ? (
        <span className="opacity-45" aria-hidden="true">
          /
        </span>
      ) : null}
      <span>{children}</span>
    </p>
  );
}

type HeadingLevel = "h1" | "h2" | "h3" | "h4";
type HeadingVariant = "hero" | "statement" | "section" | "editorial" | "sub";

interface DisplayHeadingProps {
  as?: HeadingLevel;
  variant?: HeadingVariant;
  id?: string;
  className?: string;
  children: ReactNode;
}

const HEADING_VARIANT_STYLES: Record<HeadingVariant, string> = {
  hero: "font-display text-hero font-semibold text-balance",
  statement: "font-display text-statement font-semibold text-balance",
  section: "font-display text-section font-semibold text-balance",
  editorial: "font-display text-editorial font-medium text-balance",
  sub: "font-display text-[1.375rem] sm:text-[1.625rem] font-medium leading-[1.22] tracking-[-0.02em]",
};

export function DisplayHeading({
  as: Component = "h2",
  variant = "section",
  id,
  className,
  children,
}: DisplayHeadingProps) {
  return (
    <Component id={id} className={cn(HEADING_VARIANT_STYLES[variant], className)}>
      {children}
    </Component>
  );
}

interface EditorialTextProps {
  size?: "body" | "lead" | "compact";
  muted?: boolean;
  constrained?: boolean;
  className?: string;
  children: ReactNode;
}

export function EditorialText({
  size = "body",
  muted = false,
  constrained = true,
  className,
  children,
}: EditorialTextProps) {
  const sizeClass =
    size === "lead"
      ? "text-[1.25rem] sm:text-[1.375rem] leading-[1.6]"
      : size === "compact"
      ? "text-[1rem] leading-[1.62]"
      : "text-body";

  return (
    <p
      className={cn(
        "font-serif",
        sizeClass,
        muted ? "text-ink-muted" : "text-ink",
        constrained && "editorial-measure",
        className
      )}
    >
      {children}
    </p>
  );
}

interface TechAnnotationProps {
  className?: string;
  children: ReactNode;
}

export function TechAnnotation({ className, children }: TechAnnotationProps) {
  return (
    <span
      className={cn(
        "font-mono text-xs tracking-[0.04em] text-ink-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
