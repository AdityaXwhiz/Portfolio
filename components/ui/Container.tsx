import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type ContainerElement = "div" | "section" | "header" | "footer" | "main" | "article" | "nav";

interface ContainerProps {
  as?: ContainerElement;
  bleed?: boolean;
  className?: string;
  children: ReactNode;
}

export function Container({
  as: Component = "div",
  bleed = false,
  className,
  children,
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "w-full",
        !bleed && "mx-auto max-w-container px-5 sm:px-8",
        className
      )}
    >
      {children}
    </Component>
  );
}
