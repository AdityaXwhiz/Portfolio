import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface EditorialGridProps {
  gap?: "default" | "wide" | "tight";
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  className?: string;
  children: ReactNode;
}

const GAP_STYLES = {
  tight: "gap-4 lg:gap-6",
  default: "gap-6 lg:gap-8",
  wide: "gap-8 lg:gap-12",
} as const;

const ALIGN_STYLES = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const;

export function EditorialGrid({
  gap = "default",
  align = "stretch",
  className,
  children,
}: EditorialGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12",
        GAP_STYLES[gap],
        ALIGN_STYLES[align],
        className
      )}
    >
      {children}
    </div>
  );
}
