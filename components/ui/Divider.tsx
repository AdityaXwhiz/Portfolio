import { cn } from "@/lib/cn";

interface DividerProps {
  label?: string;
  tone?: "default" | "on-dark";
  className?: string;
}

export function Divider({ label, tone = "default", className }: DividerProps) {
  const lineColor = tone === "on-dark" ? "bg-hairline-on-dark" : "bg-hairline";
  const textColor = tone === "on-dark" ? "text-ink-on-dark-muted" : "text-ink-muted";

  if (!label) {
    return (
      <hr
        className={cn("h-px w-full border-0", lineColor, className)}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className={cn("font-mono text-xs uppercase tracking-[0.14em]", textColor)}>
        {label}
      </span>
      <span className={cn("h-px flex-1", lineColor)} aria-hidden="true" />
    </div>
  );
}
