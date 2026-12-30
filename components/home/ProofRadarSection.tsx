import {
  ArrowUpRight,
  Award,
  Cloud,
  Cpu,
  Database,
  Server,
  ShieldCheck,
  Trophy,
} from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DisplayHeading } from "@/components/ui/Typography";
import { SITE_CONFIG } from "@/lib/site-config";

const RADAR_NODES = [
  { label: "AWS", bg: "#FCE0B8", fg: "#8B4A08", pos: "left-[14%] top-[34%]", Icon: Cloud },
  { label: "PG 16", bg: "#D4CAFA", fg: "#462A8F", pos: "left-[47%] top-[16%]", Icon: Database },
  { label: "Redis", bg: "#F7C6BE", fg: "#8C2217", pos: "right-[14%] top-[34%]", Icon: Cpu },
  { label: "Node", bg: "#BEEAD4", fg: "#0F5132", pos: "left-[19%] bottom-[20%]", Icon: Server },
  { label: "Auth", bg: "#C8D6FF", fg: "#1C3AA9", pos: "right-[21%] bottom-[22%]", Icon: ShieldCheck },
] as const;

const VERIFIED_PROOF_CARDS = [
  {
    title: "Nestly · 1,000 Parallel Holds",
    meta: "k6 Contention · PostgreSQL GiST",
    summary:
      "20/20 clean winners across 1,000 parallel contention holds (980 expected conflicts, zero 5xx) enforced by PostgreSQL exclusion constraints.",
    badgeBg: "#E7EDFF",
    badgeFg: "#2446C8",
    Icon: Database,
  },
  {
    title: "Nestly · 658.66 RPS (+78.6%)",
    meta: "Nginx Replicas · 90.92 ms p95",
    summary:
      "Redis cache-aside (83–91% hit rate) + OpenSearch on 25,000 listings lifted throughput 368.71 → 658.66 RPS and halved p95 latency (179.85 → 90.92 ms).",
    badgeBg: "#E3F6EC",
    badgeFg: "#168252",
    Icon: Server,
  },
  {
    title: "Nestly · 18× Outbox Lift",
    meta: "4 SQS Queues · >76s → 3.05s Drain",
    summary:
      "Fixed outbox polling bottleneck to lift throughput 2.50 → 45.10 msg/s (peaking at 124.21) and slash drain time from >76s to 3.05s with zero DLQs.",
    badgeBg: "#F1EBFF",
    badgeFg: "#6D28D9",
    Icon: Cpu,
  },
  {
    title: "Nestly · Payment Idempotency",
    meta: "200 Concurrent Retries · 240 Tests",
    summary:
      "20 exact charges across 200 concurrent payment retries with zero duplicate billing; backed by 240 server tests, 45 client tests & 19 invariants.",
    badgeBg: "#FFF0E0",
    badgeFg: "#D96B16",
    Icon: ShieldCheck,
  },
  {
    title: "2× AWS Certified",
    meta: "Solutions Architect – Associate + CCP",
    summary:
      "Certified AWS Solutions Architect – Associate & Cloud Practitioner; validated Terraform IaC (ECS Fargate, RDS, ElastiCache, CloudFront/S3) & chaos alerts.",
    badgeBg: "#FCE0B8",
    badgeFg: "#8B4A08",
    Icon: Award,
    links: SITE_CONFIG.certifications.map((cert, index) => ({
      label: index === 0 ? "Verify SAA" : "Verify CCP",
      href: cert.credentialUrl,
      ariaLabel: `Verify ${cert.title} on Credly`,
    })),
  },
  {
    title: "170+ LeetCode · 9.04 CGPA",
    meta: "Contest Rating 1,450 · SIH Rank 42/626",
    summary:
      "Solved 170+ LeetCode problems in Java (contest rating 1,450) alongside a 9.04/10 B.Tech CSE CGPA at Bennett University and SIH Rank 42/626.",
    badgeBg: "#FCE7F3",
    badgeFg: "#BE185D",
    Icon: Trophy,
  },
] as const;

export function ProofRadarSection() {
  return (
    <Section
      id="proof"
      spacing="default"
      ariaLabelledBy="proof-radar-heading"
    >
      <Container>
        <Reveal variant="clip" className="mb-10 text-center sm:mb-12">
          <DisplayHeading as="h2" variant="section" id="proof-radar-heading">
            Verified Engineering Proof
          </DisplayHeading>
        </Reveal>

        {/* Nuance-inspired Sweeping Coral-Peach (Light) & Twilight Indigo-Amber (Dark) Radar Stadium */}
        <Reveal variant="scale">
          <div className="relative mx-auto flex min-h-[300px] max-w-[980px] flex-col items-center justify-center overflow-hidden rounded-[999px] border border-[#F5C7AD] bg-gradient-to-br from-[#FFF9F2] via-[#FFE6D4] to-[#FFD0B5] px-8 py-14 text-center shadow-[0_24px_64px_-34px_rgba(232,122,30,0.34)] dark:border-[#3A3A5C] dark:from-[#12192E] dark:via-[#1C1B33] dark:to-[#271C24] dark:shadow-[0_28px_72px_-32px_rgba(96,132,255,0.32)] sm:min-h-[360px] sm:px-14">
            {/* Clockwise Sweeping Conic Radar Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-45%] animate-radar-sweep opacity-70 dark:hidden"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 245deg, rgba(242, 130, 56, 0.36) 354deg, rgba(242, 130, 56, 0.56) 360deg)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-45%] hidden animate-radar-sweep opacity-75 dark:block"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 235deg, rgba(143, 168, 255, 0.28) 330deg, rgba(247, 177, 92, 0.45) 358deg, transparent 360deg)",
              }}
            />

            {/* Floating Domain Medallions across the Radar */}
            {RADAR_NODES.map((node) => {
              const Icon = node.Icon;
              return (
                <div
                  key={node.label}
                  aria-hidden="true"
                  className={`pointer-events-none absolute hidden h-12 w-12 flex-col items-center justify-center rounded-full border border-white/80 shadow-md sm:flex ${node.pos}`}
                  style={{ backgroundColor: node.bg, color: node.fg }}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-mono text-[8px] font-bold">{node.label}</span>
                </div>
              );
            })}

            {/* Centered Editorial Statement */}
            <div className="relative z-10 max-w-[46ch] space-y-3">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#14171A] dark:text-[#ECEEF0] sm:text-4xl">
                Systems Built to Hold — End to End
              </h3>
              <p className="font-serif text-sm leading-relaxed text-[#4C4540] dark:text-[#B4BAC2] sm:text-base">
                Every metric below is backed by real repository tests, live deployments,
                or verified academic and cloud credentials — never invented numbers.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Continuous Horizontal Marquee of Dotted-Texture Proof Cards */}
      <div className="marquee-pause-root mask-edge-fade mx-auto mt-10 max-w-[1380px] overflow-hidden py-3">
        <div className="flex w-max items-stretch gap-5 animate-editorial-marquee-slow">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? true : undefined}
              className="flex shrink-0 items-stretch gap-5"
            >
              {VERIFIED_PROOF_CARDS.map((card) => {
                const Icon = card.Icon;
                const cardLinks = "links" in card ? card.links : undefined;
                return (
                  <article
                    key={`${dup}-${card.title}`}
                    className="flex w-[300px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 shadow-[0_12px_32px_-24px_rgba(20,23,26,0.18)] transition-colors hover:border-hairline-strong sm:w-[330px]"
                  >
                    <div>
                      <div className="bg-dot-matrix -mx-6 -mt-6 mb-4 flex items-center gap-3 border-b border-hairline/70 px-6 py-4">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                          style={{ backgroundColor: card.badgeBg, color: card.badgeFg }}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-semibold text-ink">
                            {card.title}
                          </h4>
                          <p className="font-mono text-[10px] text-ink-muted">{card.meta}</p>
                        </div>
                      </div>

                      <p className="font-serif text-sm leading-relaxed text-ink-muted">
                        {card.summary}
                      </p>
                    </div>

                    {cardLinks ? (
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-hairline/70 pt-3">
                        {cardLinks.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={dup === 1 ? -1 : undefined}
                            aria-label={link.ariaLabel}
                            className="group inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight
                              className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
