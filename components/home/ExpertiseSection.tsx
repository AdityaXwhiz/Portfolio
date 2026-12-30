"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Boxes, Cloud, Code2, Cpu, Database, GitBranch, Layers, Network, Server, Sparkles, Terminal } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DisplayHeading } from "@/components/ui/Typography";
import { SKILL_GROUPS, SKILLS, type SkillGroupId } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

const MARQUEE_MEDALLIONS = [
  { name: "Node.js", abbr: "NJ", bg: "#BEEAD4", fg: "#0F5132", Icon: Server },
  { name: "PostgreSQL", abbr: "PG", bg: "#D4CAFA", fg: "#462A8F", Icon: Database },
  { name: "AWS SAA", abbr: "AW", bg: "#FCE0B8", fg: "#8B4A08", Icon: Cloud },
  { name: "TypeScript", abbr: "TS", bg: "#C8D6FF", fg: "#1C3AA9", Icon: Code2 },
  { name: "Redis", abbr: "RD", bg: "#F7C6BE", fg: "#8C2217", Icon: Cpu },
  { name: "Docker", abbr: "DK", bg: "#BCE2FA", fg: "#0E5280", Icon: Boxes },
  { name: "Java", abbr: "JV", bg: "#F9E7B2", fg: "#7D5A0B", Icon: Terminal },
  { name: "React", abbr: "RE", bg: "#C3E6FC", fg: "#0F4C81", Icon: Layers },
  { name: "k6 Load", abbr: "K6", bg: "#F7C9D4", fg: "#881D40", Icon: Sparkles },
  { name: "Nginx", abbr: "NX", bg: "#BDE5E1", fg: "#0E5A54", Icon: Network },
  { name: "Terraform", abbr: "TF", bg: "#E3D4FF", fg: "#4C1D95", Icon: GitBranch },
] as const;

const PILLARS = [
  {
    id: "backend",
    title: "Backend & Distributed Systems",
    summary:
      "Node.js, Express.js, JWT/RBAC, PostgreSQL exclusion constraints, Redis cache-aside, Saga workflows, transactional outbox, and 4 SQS queues.",
    medallionBg: "#D4CAFA",
    medallionFg: "#3D2191",
    hoverBorder: "hover:border-[#8CA2FF]/70",
    Icon: Server,
  },
  {
    id: "cloud-reliability",
    title: "AWS Cloud, Docker & k6 Load Testing",
    summary:
      "AWS Certified Solutions Architect – Associate & Cloud Practitioner; EC2, S3, IAM, SQS, CloudWatch, Docker, Nginx, Terraform IaC, GitHub Actions, and k6.",
    medallionBg: "#FCE0B8",
    medallionFg: "#944E07",
    hoverBorder: "hover:border-[#F5A642]/70",
    Icon: Cloud,
  },
  {
    id: "fullstack-ai",
    title: "Full-Stack & Multimodal AI",
    summary:
      "React.js, Next.js, TypeScript, Tailwind CSS, Gemini Flash multimodal image inputs, prompt engineering, and Google Fit API integration.",
    medallionBg: "#BEEAD4",
    medallionFg: "#0F5A38",
    hoverBorder: "hover:border-[#48C78E]/70",
    Icon: Sparkles,
  },
] as const;

export function ExpertiseSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<SkillGroupId>("core");
  const visibleSkills = SKILLS.filter((s) => s.group === activeGroup);
  const [selectedId, setSelectedId] = useState<string>(visibleSkills[0]?.id ?? "nodejs");

  const selectedSkill =
    visibleSkills.find((s) => s.id === selectedId) ?? visibleSkills[0] ?? SKILLS[0]!;

  function handleGroupSwitch(next: SkillGroupId) {
    setActiveGroup(next);
    const first = SKILLS.find((s) => s.group === next);
    if (first) setSelectedId(first.id);
  }

  return (
    <Section
      id="toolkit"
      surface="dark"
      spacing="default"
      ariaLabelledBy="toolkit-heading"
    >
      <Container>
        {/* Top Row: Nuance-inspired Left Headline + Right Colorful Circular Medallion Marquee */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal variant="clip" className="space-y-3 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-on-dark-muted">
              EXPERTISE
            </p>
            <DisplayHeading
              as="h2"
              variant="section"
              id="toolkit-heading"
              className="text-ink-on-dark"
            >
              The tools that
              <br />
              power my systems.
            </DisplayHeading>
          </Reveal>

          <div className="marquee-pause-root mask-edge-fade overflow-hidden py-2 lg:col-span-7">
            <span className="sr-only">
              Verified technologies: {MARQUEE_MEDALLIONS.map((m) => m.name).join(", ")}
            </span>
            <div
              aria-hidden="true"
              className="flex w-max items-center gap-4 animate-editorial-marquee"
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-4">
                  {MARQUEE_MEDALLIONS.map((item) => {
                    const Icon = item.Icon;
                    return (
                      <div
                        key={`${dup}-${item.name}`}
                        title={item.name}
                        className="group flex h-16 w-16 flex-col items-center justify-center rounded-full shadow-lg transition-transform duration-300 hover:scale-105 sm:h-[74px] sm:w-[74px]"
                        style={{ backgroundColor: item.bg, color: item.fg }}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="mt-0.5 font-mono text-[9px] font-bold tracking-wider">
                          {item.abbr}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Elevated Dark Pillar Cards matching Nuance's Expertise Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.Icon;
            return (
              <div
                key={pillar.id}
                className={cn(
                  "group rounded-2xl border border-hairline-on-dark bg-gradient-to-b from-[#141B2B] to-[#0F1422] p-6 sm:p-7 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.7)] transition-all duration-300 ease-editorial hover:-translate-y-1 hover:from-[#182135] hover:to-[#111726]",
                  pillar.hoverBorder
                )}
              >
                <div
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full shadow-sm transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: pillar.medallionBg, color: pillar.medallionFg }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink-on-dark">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 font-serif text-sm leading-relaxed text-ink-on-dark-muted">
                  {pillar.summary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Compact Interactive Applied-Usage Explorer (Core / Working / Exploring) */}
        <div className="mt-10 rounded-2xl border border-hairline-on-dark bg-band-dark-surface/80 p-5 sm:p-6">
          <div className="flex flex-col gap-4 border-b border-hairline-on-dark pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div role="tablist" aria-label="Skill depth filter" className="flex flex-wrap gap-2">
              {SKILL_GROUPS.map((group) => {
                const active = group.id === activeGroup;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleGroupSwitch(group.id)}
                    className={cn(
                      "min-h-[40px] rounded-full border px-4 py-1.5 font-display text-xs font-medium transition-colors",
                      active
                        ? "border-[#8CA2FF] bg-[#8CA2FF] text-[#101418]"
                        : "border-hairline-on-dark bg-band-dark text-ink-on-dark-muted hover:text-ink-on-dark"
                    )}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-[11px] text-ink-on-dark-muted">
              Click any tool to inspect verified usage
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-wrap gap-2 lg:col-span-7">
              {visibleSkills.map((skill) => {
                const selected = skill.id === selectedSkill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedId(skill.id)}
                    className={cn(
                      "min-h-[40px] rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-200",
                      selected
                        ? "border-[#8CA2FF] bg-[#1C253A] text-white"
                        : "border-hairline-on-dark bg-band-dark text-ink-on-dark-muted hover:border-ink-on-dark-muted/60 hover:text-ink-on-dark"
                    )}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-hairline-on-dark bg-band-dark p-4 sm:p-5 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-ink-on-dark">
                      {selectedSkill.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8CA2FF]">
                      {selectedSkill.projectRef ?? selectedSkill.category}
                    </span>
                  </div>
                  <p className="font-serif text-sm leading-relaxed text-ink-on-dark-muted">
                    {selectedSkill.usage}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
