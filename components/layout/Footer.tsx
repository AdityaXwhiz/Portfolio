"use client";

import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Magnetic } from "@/components/motion/Magnetic";
import { Container } from "@/components/ui/Container";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { SITE_CONFIG } from "@/lib/site-config";

const FOOTER_WORDS = ["Architect", "Engineer", "Ship", "Scale"] as const;

export function Footer() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState<number>(FOOTER_WORDS[0].length);
  const [deleting, setDeleting] = useState(false);

  // Subtle Nuance-inspired typewriter cycling headline (static first word under reduced motion)
  useEffect(() => {
    if (prefersReducedMotion) {
      setWordIndex(0);
      setCharCount(FOOTER_WORDS[0].length);
      return;
    }

    const currentWord = FOOTER_WORDS[wordIndex] ?? FOOTER_WORDS[0];
    let delay = deleting ? 55 : 95;

    if (!deleting && charCount === currentWord.length) {
      delay = 1700;
    } else if (deleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < currentWord.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setDeleting(false);
          setWordIndex((idx) => (idx + 1) % FOOTER_WORDS.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, wordIndex, prefersReducedMotion]);

  const activeWord = (FOOTER_WORDS[wordIndex] ?? FOOTER_WORDS[0]).slice(0, charCount);

  return (
    <footer className="bg-band-dark text-ink-on-dark">
      <Container className="pb-14 pt-16 sm:pb-16 sm:pt-24">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline-on-dark pb-12 lg:grid-cols-12 lg:items-center">
          {/* Oversized Typewriter Display Headline */}
          <div className="space-y-4 lg:col-span-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-on-dark-muted">
              {SITE_CONFIG.name} · {SITE_CONFIG.location}
            </p>
            <p className="font-display text-[clamp(2.25rem,5.8vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink-on-dark">
              Let&apos;s{" "}
              <span className="text-[#F5A642]">
                {activeWord}
                {!prefersReducedMotion ? (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] bg-[#8CA2FF] align-baseline"
                  />
                ) : null}
              </span>
              <br />
              dependable software together.
            </p>
          </div>

          {/* Clockwise Rotating Circular Availability Stamp (Nuance signature) */}
          <div className="flex items-center gap-4 lg:col-span-3 lg:justify-end">
            <Magnetic strength={9}>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label={`Email ${SITE_CONFIG.name} — Available for work`}
                className="group relative flex h-32 w-32 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CA2FF]"
              >
                <svg
                  viewBox="0 0 120 120"
                  aria-hidden="true"
                  className="h-full w-full animate-spin-stamp text-ink-on-dark-muted"
                >
                  <defs>
                    <path
                      id="availability-stamp-path"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="8.8"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="1.8"
                  >
                    <textPath href="#availability-stamp-path">
                      • AVAILABLE FOR WORK • LET&apos;S TALK
                    </textPath>
                  </text>
                </svg>
                <span className="absolute flex h-12 w-12 items-center justify-center rounded-full border border-hairline-on-dark bg-band-dark-surface text-[#F5A642] transition-all duration-300 group-hover:scale-110 group-hover:border-[#8CA2FF] group-hover:text-[#8CA2FF]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Clean Bottom Utility Bar */}
        <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={SITE_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1 font-display text-sm text-ink-on-dark-muted transition-colors hover:text-ink-on-dark"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1 font-display text-sm text-ink-on-dark-muted transition-colors hover:text-ink-on-dark"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1 font-display text-sm text-ink-on-dark-muted transition-colors hover:text-ink-on-dark"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
            </a>
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-on-dark-muted transition-colors hover:text-[#8CA2FF]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { label: "Home", href: "/" },
              { label: "Work", href: "/work" },
              { label: "Toolkit", href: "/#toolkit" },
              { label: "About", href: "/#craft" },
              { label: "Resume", href: "/resume" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group inline-flex min-h-[44px] items-center gap-1 font-display text-sm text-ink-on-dark-muted transition-colors hover:text-ink-on-dark"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            ))}
            <span className="font-mono text-xs text-ink-on-dark-muted/75">
              © 2026 {SITE_CONFIG.name}
            </span>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
