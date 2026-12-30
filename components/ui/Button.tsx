import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "accent" | "ghost";
export type ButtonSize = "md" | "lg";

const BASE_STYLES =
  "group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md font-display font-medium transition-colors duration-200 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-60";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "border border-ink bg-ink text-canvas hover:border-accent hover:bg-accent hover:text-accent-contrast",
  secondary:
    "border border-hairline bg-surface text-ink hover:border-ink hover:bg-surface-subtle",
  accent:
    "border border-accent bg-accent text-accent-contrast hover:border-accent-hover hover:bg-accent-hover",
  ghost:
    "border border-transparent bg-transparent text-ink hover:bg-surface-subtle hover:text-accent",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
): string {
  return cn(BASE_STYLES, VARIANT_STYLES[variant], SIZE_STYLES[size], className);
}

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function EditorialButton({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: EditorialButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface EditorialLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  children: ReactNode;
}

export function EditorialLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className,
  children,
  ...props
}: EditorialLinkProps) {
  const classes = getButtonClasses(variant, size, className);

  if (external || href.startsWith("mailto:") || href.startsWith("#")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
