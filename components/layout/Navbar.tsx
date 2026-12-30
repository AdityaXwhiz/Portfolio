"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Magnetic } from "@/components/motion/Magnetic";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { label: "Home", href: "/", sectionId: "top" },
  { label: "Work", href: "/work", sectionId: "work" },
  { label: "Toolkit", href: "/#toolkit", sectionId: "toolkit" },
  { label: "About", href: "/#craft", sectionId: "craft" },
  { label: "Resume", href: "/#resume", sectionId: "resume" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const scrolledRef = useRef(false);
  const hiddenRef = useRef(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const nextScrolled = currentY > 24;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (mobileOpen || focusWithin) {
        if (hiddenRef.current) {
          hiddenRef.current = false;
          setHidden(false);
        }
        lastScrollY.current = currentY;
        return;
      }

      let nextHidden = hiddenRef.current;
      if (currentY <= 80) {
        nextHidden = false;
      } else if (currentY > lastScrollY.current + 12) {
        nextHidden = true;
      } else if (currentY < lastScrollY.current - 8) {
        nextHidden = false;
      }

      if (nextHidden !== hiddenRef.current) {
        hiddenRef.current = nextHidden;
        setHidden(nextHidden);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen, focusWithin]);

  // Active-section scroll spy on the homepage
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["top", "work", "toolkit", "craft", "resume", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const isNavActive = (href: string, sectionId: string) => {
    if (pathname.startsWith("/work")) return href === "/work";
    if (pathname.startsWith("/resume")) return sectionId === "resume";
    if (pathname === "/") {
      if (activeSection === sectionId) return true;
      if (activeSection === "contact" && sectionId === "craft") return false;
    }
    return false;
  };

  const navVisible = !hidden || mobileOpen || focusWithin;

  return (
    <>
      <header
        onFocusCapture={() => setFocusWithin(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4 transition-transform duration-300 ease-editorial",
          navVisible ? "translate-y-0" : "-translate-y-[125%]"
        )}
      >
        {/* Nuance-inspired centered floating pill bar with Aditya's portrait avatar */}
        <nav
          aria-label="Primary navigation"
          className={cn(
            "mx-auto flex w-full max-w-[760px] items-center justify-between gap-2 rounded-full border p-1.5 pl-2 transition-all duration-300 ease-editorial",
            scrolled
              ? "border-hairline bg-surface/95 shadow-[0_10px_30px_-14px_rgba(20,23,26,0.22)] backdrop-blur-md dark:shadow-[0_12px_34px_-14px_rgba(0,0,0,0.65)]"
              : "border-hairline/90 bg-surface/90 shadow-[0_8px_24px_-14px_rgba(20,23,26,0.16)] backdrop-blur-md"
          )}
        >
          {/* Portrait Avatar + Live Availability Dot (User's image on top) */}
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} — Home`}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="relative h-10 w-10 shrink-0">
              <Image
                src={SITE_CONFIG.portraitPath}
                alt={SITE_CONFIG.name}
                width={40}
                height={40}
                priority
                className="h-10 w-10 rounded-full border border-hairline object-cover object-top transition-transform duration-300 ease-editorial group-hover:scale-105"
              />
              {SITE_CONFIG.availability.active ? (
                <span
                  title={SITE_CONFIG.availability.label}
                  className="absolute bottom-0 right-0 flex h-3 w-3 items-center justify-center rounded-full bg-surface"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              ) : null}
            </span>
            <span className="font-display text-sm font-semibold tracking-[-0.02em] text-ink md:hidden lg:inline">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Center Links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.href, item.sectionId);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-[40px] items-center rounded-full px-3.5 font-display text-sm font-medium transition-colors duration-200 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      active
                        ? "text-[#D96B16] dark:text-[#FFA85C]"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : "nav-pill-active"}
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#FFF3E8] dark:bg-[#2A2018]"
                        aria-hidden="true"
                      />
                    ) : null}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Theme Toggle + Magnetic Let's Talk Pill + Mobile Menu */}
          <div className="flex items-center gap-1.5">
            <ThemeToggle className="h-10 min-h-[40px] w-10 min-w-[40px] rounded-full border-hairline/80 bg-canvas/80 px-0" />

            <Magnetic strength={7} className="hidden md:inline-flex">
              <Link
                href="/#contact"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-ink px-4 font-display text-sm font-medium text-canvas transition-colors duration-200 ease-editorial hover:bg-accent hover:text-accent-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-6" aria-hidden="true" />
                <span>Let&apos;s talk</span>
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:border-hairline-strong hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas px-6 py-5 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src={SITE_CONFIG.portraitPath}
                  alt={SITE_CONFIG.name}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border border-hairline object-cover object-top"
                />
                <span className="font-display text-base font-semibold text-ink">
                  {SITE_CONFIG.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle className="rounded-full" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-hairline bg-surface text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav aria-label="Mobile menu links" className="my-auto py-8">
              <ul className="space-y-2">
                {[...NAV_LINKS, { label: "Contact", href: "/#contact", sectionId: "contact" }].map(
                  (item, idx) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[54px] items-baseline justify-between border-b border-hairline/70 py-3 font-display text-3xl font-semibold tracking-[-0.025em] text-ink transition-colors hover:text-accent"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-ink-muted">
                          0{idx + 1}
                        </span>
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </nav>

            <div className="space-y-4 border-t border-hairline pt-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {SITE_CONFIG.availability.label} · {SITE_CONFIG.location}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 font-display text-sm">
                <a href={`mailto:${SITE_CONFIG.email}`} className="editorial-underline text-ink">
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={SITE_CONFIG.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline text-ink"
                >
                  GitHub
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline text-ink"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
