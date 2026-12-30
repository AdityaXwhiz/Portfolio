import { MARQUEE_TECHNOLOGIES } from "@/data/portfolio";

export function TechMarquee() {
  return (
    <section
      aria-label="Verified technology stack"
      className="marquee-pause-root relative overflow-hidden border-y border-hairline bg-surface-subtle py-4"
    >
      {/* Screen-reader friendly static list */}
      <span className="sr-only">
        Verified technologies: {MARQUEE_TECHNOLOGIES.join(", ")}
      </span>

      {/* Animated continuous horizontal strip (pauses on hover/focus; static under reduced motion) */}
      <div
        aria-hidden="true"
        className="flex w-max items-center animate-editorial-marquee motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 motion-reduce:px-5"
      >
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className={
              dupIndex === 1
                ? "flex shrink-0 items-center motion-reduce:hidden"
                : "flex shrink-0 items-center"
            }
          >
            {MARQUEE_TECHNOLOGIES.map((tech) => (
              <span
                key={`${dupIndex}-${tech}`}
                className="inline-flex items-center gap-6 px-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
              >
                <span>{tech}</span>
                <span className="h-1 w-1 rounded-full bg-hairline-strong" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
