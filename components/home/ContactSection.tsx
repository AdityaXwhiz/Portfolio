import { ArrowUpRight, FileText, Mail } from "lucide-react";

import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { DisplayHeading } from "@/components/ui/Typography";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * Nuance-inspired rounded luminous aura Contact Card overlapping seamlessly
 * across the boundary into the full-bleed dark Footer below.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative pt-16 sm:pt-24"
    >
      {/* Lower half dark background seam creating the iconic overlapping card transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-band-dark"
      />

      <Container className="relative z-10">
        <Reveal variant="scale">
          <div className="bg-editorial-aura-warm overflow-hidden rounded-[28px] border border-hairline/90 p-5 shadow-[0_32px_80px_-36px_rgba(16,20,24,0.35)] dark:border-white/12 dark:shadow-[0_36px_90px_-32px_rgba(96,132,255,0.24)] sm:p-8 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Working Phase 1 Resend Enquiry Form (Left on Desktop, matching Nuance) */}
              <div className="order-2 lg:order-1 lg:col-span-6">
                <ContactForm />
              </div>

              {/* Editorial Callout & Direct SWE Links (Right on Desktop) */}
              <div className="order-1 space-y-6 lg:order-2 lg:col-span-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {SITE_CONFIG.availability.detail}
                </p>

                <DisplayHeading as="h2" variant="section" id="contact-heading">
                  Ready to build
                  <br />
                  something reliable
                  <br />
                  together<span className="text-accent">?</span>
                </DisplayHeading>

                <p className="editorial-measure font-serif text-base leading-relaxed text-ink-muted sm:text-lg">
                  Hiring for a backend or full-stack internship, or want to collaborate on a
                  challenging technical system? Drop a note here and I&apos;ll reply promptly.
                </p>

                <div className="flex flex-wrap gap-3 pt-2 font-display text-sm">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface/90 px-4 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface/90 px-4 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface/90 px-4 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface/90 px-4 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>LeetCode</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.resumeUrl}
                    download={SITE_CONFIG.resumeFileName}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface/90 px-4 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Download Résumé</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
