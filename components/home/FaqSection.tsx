"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/ui/Container";
import { EditorialGrid } from "@/components/ui/EditorialGrid";
import { Section } from "@/components/ui/Section";
import { DisplayHeading, EditorialText, Eyebrow } from "@/components/ui/Typography";
import { FAQ_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <Section id="faq" spacing="default" borderBottom ariaLabelledBy="faq-heading">
      <Container>
        <EditorialGrid gap="wide" align="start">
          {/* Left Sticky-Style Intro */}
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-5">
            <Eyebrow index="05">Quick Answers</Eyebrow>
            <DisplayHeading as="h2" variant="section" id="faq-heading">
              Frequently Asked Questions
            </DisplayHeading>
            <EditorialText muted>
              Direct answers for recruiters, engineering managers, and potential
              collaborators evaluating fit and availability.
            </EditorialText>
          </div>

          {/* Right Single-Open Accordion */}
          <div className="rounded-lg border border-hairline bg-surface-subtle p-3 sm:p-4 lg:col-span-7">
            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="rounded-md border border-hairline bg-surface transition-colors duration-200 ease-editorial"
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:text-lg"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ease-editorial",
                            isOpen
                              ? "rotate-45 border-ink bg-ink text-canvas"
                              : "border-hairline bg-canvas text-ink"
                          )}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-hairline/70 px-5 pb-5 pt-4">
                            <p className="editorial-measure font-serif text-base leading-relaxed text-ink-muted">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </EditorialGrid>
      </Container>
    </Section>
  );
}
