"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";

import { useTheme } from "@/components/theme/ThemeProvider";
import type { ArchitectureDiagramId } from "@/data/projects";
import { cn } from "@/lib/cn";
import { EASE_EDITORIAL } from "@/lib/motion";

type NodeKind =
  | "client"
  | "gateway"
  | "service"
  | "database"
  | "cache"
  | "broker"
  | "external";

interface DiagramNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  detail: string;
  kind: NodeKind;
  stage: number;
  planned?: boolean;
}

interface DiagramEdge {
  id: string;
  d: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  stage: number;
  dashed?: boolean;
  accent?: boolean;
}

interface DiagramPlannedZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

interface DiagramSpec {
  title: string;
  description: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  plannedZone?: DiagramPlannedZone;
  legend: NodeKind[];
}

const KIND_LABELS: Record<NodeKind, string> = {
  client: "Client",
  gateway: "API Gateway",
  service: "Service",
  database: "Database",
  cache: "Cache",
  broker: "Message Broker",
  external: "External API",
};

const DIAGRAMS: Record<ArchitectureDiagramId, DiagramSpec> = {
  nestly: {
    title: "Nestly multi-resource booking and transactional outbox system architecture",
    description:
      "Request flow from React SPA through NGINX reverse proxy to stateless Express modular monolith, enforcing PostgreSQL GiST exclusion constraints, Redis cache/locks, transactional outbox to ElasticMQ/SQS workers, OpenSearch indexing, and HMAC payment adapter, with a dashed zone indicating validated Terraform AWS IaC.",
    plannedZone: {
      x: 18,
      y: 14,
      w: 644,
      h: 82,
      label: "VALIDATED AWS IAC (OFFLINE-PLANNED · NOT LIVE-DEPLOYED): CLOUDFRONT + S3 EDGE",
    },
    nodes: [
      {
        id: "client",
        x: 34,
        y: 38,
        w: 148,
        h: 46,
        title: "React 18 SPA",
        subtitle: "Booking Builder UI",
        detail: "Multi-step venue + event-service builder sending client Idempotency-Key headers and uploading media via presigned URLs.",
        kind: "client",
        stage: 1,
      },
      {
        id: "edge",
        x: 256,
        y: 38,
        w: 168,
        h: 46,
        title: "NGINX / Edge",
        subtitle: "Reverse Proxy · /api/*",
        detail: "Serves static SPA bundles and load-balances /api/* requests across stateless Express replicas (CloudFront + S3 in validated Terraform IaC).",
        kind: "gateway",
        stage: 3,
      },
      {
        id: "store",
        x: 498,
        y: 38,
        w: 148,
        h: 46,
        title: "MinIO / S3",
        subtitle: "Presigned Media PUT",
        detail: "Direct browser-to-object-store uploads keeping binary image streams off API server memory.",
        kind: "external",
        stage: 6,
        planned: true,
      },
      {
        id: "api",
        x: 214,
        y: 138,
        w: 252,
        h: 54,
        title: "Express Modular Monolith",
        subtitle: "Auth · Saga · Idempotency · Outbox",
        detail: "Stateless Node.js/Express replicas coordinating Saga state transitions, idempotency hash verification, and advisory-locked outbox publishing.",
        kind: "service",
        stage: 4,
      },
      {
        id: "pg",
        x: 34,
        y: 248,
        w: 184,
        h: 56,
        title: "PostgreSQL 16",
        subtitle: "GiST · FOR UPDATE · Outbox",
        detail: "Authoritative transactional store enforcing btree_gist venue exclusion constraints, atomic capacity updates, SQL over-refund triggers, and outbox rows.",
        kind: "database",
        stage: 5,
      },
      {
        id: "redis",
        x: 248,
        y: 248,
        w: 184,
        h: 56,
        title: "Redis 7",
        subtitle: "Cache-Aside · Locks · Auth TTL",
        detail: "Accelerates catalog reads (83%–91% hit rate), caches user revocation status (<=60s TTL), and offers soft locks failing safe to PostgreSQL.",
        kind: "cache",
        stage: 5,
      },
      {
        id: "pay",
        x: 462,
        y: 248,
        w: 184,
        h: 56,
        title: "Payment Adapter",
        subtitle: "Idempotent · HMAC Webhooks",
        detail: "Deterministic payment settlement boundary enforcing raw-body HMAC-SHA256 webhook verification and UNIQUE provider_event_id deduplication.",
        kind: "external",
        stage: 6,
      },
      {
        id: "sqs",
        x: 118,
        y: 356,
        w: 204,
        h: 52,
        title: "ElasticMQ / SQS + DLQ",
        subtitle: "Batched Outbox -> 5-Retry DLQ",
        detail: "At-least-once asynchronous queue fed by batched outbox publishers (100/batch) with idempotent ON CONFLICT consumers and 5-attempt dead-letter queues.",
        kind: "broker",
        stage: 6,
      },
      {
        id: "os",
        x: 374,
        y: 356,
        w: 204,
        h: 52,
        title: "OpenSearch 2.18",
        subtitle: "Versioned Catalog (PG Fallback)",
        detail: "Eventual full-text search index updated with external_gte versioning and automatic PostgreSQL query fallback.",
        kind: "service",
        stage: 6,
      },
    ],
    edges: [
      { id: "e1", d: "M 182 61 L 256 61", label: "HTTPS + Key", labelX: 219, labelY: 53, stage: 2, accent: true },
      { id: "e2", d: "M 424 61 L 498 61", label: "Presigned", labelX: 461, labelY: 53, stage: 6, dashed: true },
      { id: "e3", d: "M 340 84 L 340 138", label: "/api/*", labelX: 365, labelY: 115, stage: 3, accent: true },
      { id: "e4", d: "M 268 192 L 126 248", label: "Authoritative SQL", labelX: 146, labelY: 212, stage: 5, accent: true },
      { id: "e5", d: "M 340 192 L 340 248", label: "Cache / Lock", labelX: 388, labelY: 222, stage: 5 },
      { id: "e6", d: "M 412 192 L 554 248", label: "Capture / Webhook", labelX: 540, labelY: 212, stage: 6, dashed: true },
      { id: "e7", d: "M 126 304 L 195 356", label: "Outbox Poll", labelX: 126, labelY: 336, stage: 6, accent: true },
      { id: "e8", d: "M 322 382 L 374 382", label: "Index Sync", labelX: 348, labelY: 373, stage: 6 },
    ],
    legend: ["client", "gateway", "service", "database", "cache", "broker", "external"],
  },

  cinematch: {
    title: "CineMatch TF-IDF and cosine similarity movie recommendation architecture",
    description:
      "Request flow from React web client through REST API to the Python TF-IDF and cosine similarity scoring service reading precomputed sparse matrices, with a dashed planned zone showing future collaborative filtering and query cache extensions.",
    plannedZone: {
      x: 416,
      y: 232,
      w: 242,
      h: 170,
      label: "PLANNED HYBRID EXTENSIONS",
    },
    nodes: [
      {
        id: "client",
        x: 36,
        y: 66,
        w: 156,
        h: 54,
        title: "Web Client",
        subtitle: "Search & Top-K Results",
        detail: "Interactive search interface letting users pick a seed title and explore ranked content-similarity recommendations.",
        kind: "client",
        stage: 1,
      },
      {
        id: "api",
        x: 262,
        y: 66,
        w: 164,
        h: 54,
        title: "Application API",
        subtitle: "Title Lookup & Validation",
        detail: "Maps user query strings to canonical dataset movie IDs and handles ambiguous or missing-title responses cleanly.",
        kind: "gateway",
        stage: 3,
      },
      {
        id: "ml",
        x: 492,
        y: 66,
        w: 156,
        h: 54,
        title: "Python ML Service",
        subtitle: "Cosine Similarity Ranker",
        detail: "Computes fast sparse dot-products against the L2-normalized TF-IDF matrix to return top-K nearest neighbors.",
        kind: "service",
        stage: 4,
      },
      {
        id: "offline",
        x: 36,
        y: 258,
        w: 172,
        h: 56,
        title: "Offline ETL Pipeline",
        subtitle: "Clean · Tokenize · Soup",
        detail: "Normalizes movie genres, synopses, cast, and keywords offline so runtime requests never rebuild vocabularies.",
        kind: "service",
        stage: 5,
      },
      {
        id: "tfidf",
        x: 230,
        y: 258,
        w: 168,
        h: 56,
        title: "TF-IDF Vector Store",
        subtitle: "Precomputed Sparse Matrix",
        detail: "Serialized sparse feature matrix loaded read-only at startup for predictable low-latency retrieval.",
        kind: "database",
        stage: 5,
      },
      {
        id: "collab",
        x: 436,
        y: 262,
        w: 202,
        h: 52,
        title: "Collaborative Filter",
        subtitle: "User-Item Matrix (Planned)",
        detail: "Planned extension: blend user interaction ratings with content similarity once persistent rating logs exist.",
        kind: "service",
        stage: 6,
        planned: true,
      },
      {
        id: "cache",
        x: 436,
        y: 334,
        w: 202,
        h: 50,
        title: "Redis Query Cache",
        subtitle: "Hot Title Cache (Planned)",
        detail: "Planned extension: cache top-K results for frequently queried blockbuster titles.",
        kind: "cache",
        stage: 6,
        planned: true,
      },
    ],
    edges: [
      { id: "c1", d: "M 192 93 L 262 93", label: "GET /match", labelX: 227, labelY: 82, stage: 2, accent: true },
      { id: "c2", d: "M 426 93 L 492 93", label: "Movie ID", labelX: 459, labelY: 82, stage: 4, accent: true },
      { id: "c3", d: "M 208 286 L 230 286", stage: 5 },
      { id: "c4", d: "M 314 258 L 548 120", label: "Top-K Cosine", labelX: 462, labelY: 160, stage: 5, accent: true },
      { id: "c5", d: "M 570 120 L 537 262", label: "Hybrid Re-rank", labelX: 604, labelY: 194, stage: 6, dashed: true },
      { id: "c6", d: "M 344 120 L 436 359", label: "Cache Lookup", labelX: 332, labelY: 204, stage: 6, dashed: true },
    ],
    legend: ["client", "gateway", "service", "database", "cache"],
  },

  aura: {
    title: "AURA AI fitness and nutrition full-stack system architecture",
    description:
      "Request flow from React frontend through Express 5 authenticated REST API with Helmet and rate limiting to AI orchestration services invoking Gemini/OpenAI APIs and MongoDB persistence via Mongoose.",
    nodes: [
      {
        id: "client",
        x: 36,
        y: 66,
        w: 162,
        h: 54,
        title: "React Web Client",
        subtitle: "Onboarding · Plans · Logs",
        detail: "Collects lifestyle and nutrition goals during onboarding and renders tailored daily meal plans, workouts, and calorie logs.",
        kind: "client",
        stage: 1,
      },
      {
        id: "api",
        x: 262,
        y: 66,
        w: 176,
        h: 54,
        title: "Express 5 API",
        subtitle: "JWT · Helmet · Rate Limit",
        detail: "Verifies bearer JWT sessions, applies Helmet security headers, compression, and express-rate-limit guards before AI routes execute.",
        kind: "gateway",
        stage: 3,
      },
      {
        id: "services",
        x: 496,
        y: 66,
        w: 152,
        h: 54,
        title: "Domain Services",
        subtitle: "Plans · Diet · Progress",
        detail: "Formats user profile context into structured prompts and normalizes returned workout/nutrition payloads.",
        kind: "service",
        stage: 4,
      },
      {
        id: "mongo",
        x: 96,
        y: 248,
        w: 214,
        h: 58,
        title: "MongoDB (Mongoose)",
        subtitle: "Users · Meal Plans · Diet Logs",
        detail: "Document store persisting user accounts (bcrypt hashes), generated plans, and daily calorie/workout history.",
        kind: "database",
        stage: 5,
      },
      {
        id: "ai",
        x: 378,
        y: 248,
        w: 214,
        h: 58,
        title: "Generative AI APIs",
        subtitle: "Gemini & OpenAI Inference",
        detail: "Server-only SDK integration keeping API credentials hidden from browsers while powering plan generation and meal analysis.",
        kind: "external",
        stage: 6,
      },
    ],
    edges: [
      { id: "a1", d: "M 198 93 L 262 93", label: "Bearer JWT", labelX: 230, labelY: 84, stage: 2, accent: true },
      { id: "a2", d: "M 438 93 L 496 93", label: "Validated", labelX: 467, labelY: 84, stage: 4, accent: true },
      { id: "a3", d: "M 540 120 L 236 248", label: "Profile & Logs", labelX: 344, labelY: 178, stage: 5, accent: true },
      { id: "a4", d: "M 572 120 L 494 248", label: "Server-Only Prompt", labelX: 576, labelY: 192, stage: 6, dashed: true },
      { id: "a5", d: "M 378 277 L 310 277", label: "Persist Plan", labelX: 344, labelY: 268, stage: 6 },
    ],
    legend: ["client", "gateway", "service", "database", "external"],
  },

  cardproxy: {
    title: "CardProxy (SwipeBridge) fintech REST API and offer optimization architecture",
    description:
      "Request flow from React + Vite SPA through Express middleware (JWT, rate limiting, express-validator) into Auth, Cards, Offer Optimization, Transactions, and Trust Score controllers backed by MongoDB and Razorpay SDK.",
    nodes: [
      {
        id: "client",
        x: 34,
        y: 58,
        w: 160,
        h: 54,
        title: "React + Vite SPA",
        subtitle: "Deck · Vault · PaymentFlow",
        detail: "Card discovery deck, authenticated dashboard, payment flow, and JWT AuthContext communicating through Axios.",
        kind: "client",
        stage: 1,
      },
      {
        id: "gw",
        x: 256,
        y: 58,
        w: 176,
        h: 54,
        title: "Express REST Edge",
        subtitle: "JWT · Validator · Rate Limit",
        detail: "Separates public /api/cards/network discovery from JWT-protected vault, optimization, and transaction routes.",
        kind: "gateway",
        stage: 3,
      },
      {
        id: "oauth",
        x: 494,
        y: 58,
        w: 154,
        h: 54,
        title: "Google Auth / Mail",
        subtitle: "OAuth & Nodemailer",
        detail: "Verifies Google OAuth sign-ins via google-auth-library alongside email/bcrypt credentials.",
        kind: "external",
        stage: 6,
      },
      {
        id: "cards",
        x: 48,
        y: 176,
        w: 184,
        h: 52,
        title: "Cards & Offers",
        subtitle: "/cards/network · /optimize",
        detail: "Manages card metadata and ranks best credit-card discounts via POST /api/offers/optimize.",
        kind: "service",
        stage: 4,
      },
      {
        id: "tx",
        x: 252,
        y: 176,
        w: 184,
        h: 52,
        title: "Transactions",
        subtitle: "/transactions · /stats",
        detail: "Logs transaction activity and aggregates spending breakdowns for the dashboard analytics view.",
        kind: "service",
        stage: 4,
      },
      {
        id: "trust",
        x: 456,
        y: 176,
        w: 184,
        h: 52,
        title: "User & Trust Score",
        subtitle: "/profile · /trust-score",
        detail: "Serves user profile settings and calculates trust-score tiers and unlocked perks.",
        kind: "service",
        stage: 4,
      },
      {
        id: "mongo",
        x: 112,
        y: 294,
        w: 214,
        h: 56,
        title: "MongoDB Atlas",
        subtitle: "User · Card · Transaction",
        detail: "Mongoose collections storing user records, non-sensitive card profiles, seeded offers, and transaction logs.",
        kind: "database",
        stage: 5,
      },
      {
        id: "razorpay",
        x: 374,
        y: 294,
        w: 214,
        h: 56,
        title: "Razorpay Gateway",
        subtitle: "Payment Flow Integration",
        detail: "External payment SDK integrated cleanly on the server side for checkout order creation.",
        kind: "external",
        stage: 6,
      },
    ],
    edges: [
      { id: "p1", d: "M 194 85 L 256 85", label: "Axios + JWT", labelX: 225, labelY: 76, stage: 2, accent: true },
      { id: "p2", d: "M 432 85 L 494 85", label: "OAuth Verify", labelX: 463, labelY: 76, stage: 6, dashed: true },
      { id: "p3", d: "M 304 112 L 140 176", stage: 4, accent: true },
      { id: "p4", d: "M 344 112 L 344 176", stage: 4, accent: true },
      { id: "p5", d: "M 384 112 L 548 176", stage: 4, accent: true },
      { id: "p6", d: "M 140 228 L 195 294", stage: 5 },
      { id: "p7", d: "M 344 228 L 245 294", stage: 5, accent: true },
      { id: "p8", d: "M 548 228 L 270 294", stage: 5 },
      { id: "p9", d: "M 360 228 L 481 294", label: "Checkout", labelX: 446, labelY: 256, stage: 6, dashed: true },
    ],
    legend: ["client", "gateway", "service", "database", "external"],
  },

  civicsync: {
    title: "CivicSync citizen reporting and authority triage architecture",
    description:
      "Request flow from Citizen & Admin React TypeScript views with Leaflet maps and Zod validation to Express/Node backend with Multer uploads and MongoDB storage.",
    nodes: [
      {
        id: "citizen",
        x: 36,
        y: 56,
        w: 166,
        h: 52,
        title: "Citizen Portal",
        subtitle: "Zod Forms · Leaflet Pin",
        detail: "Schema-validated React forms allowing residents to drop geographic pins and attach photo evidence.",
        kind: "client",
        stage: 1,
      },
      {
        id: "admin",
        x: 36,
        y: 136,
        w: 166,
        h: 52,
        title: "Admin Dashboard",
        subtitle: "Triage · Recharts KPIs",
        detail: "Authority view filtering open reports and tracking resolution trends via Recharts and TanStack Query.",
        kind: "client",
        stage: 1,
      },
      {
        id: "api",
        x: 266,
        y: 94,
        w: 172,
        h: 56,
        title: "Node.js / Express",
        subtitle: "Auth · Multer Uploads",
        detail: "Authenticates user sessions, processes multipart uploads via Multer, and validates report payloads.",
        kind: "gateway",
        stage: 3,
      },
      {
        id: "mongo",
        x: 496,
        y: 94,
        w: 152,
        h: 56,
        title: "MongoDB",
        subtitle: "Geo-Tagged Issues",
        detail: "Stores civic report metadata, coordinates, uploaded photo references, and resolution status updates.",
        kind: "database",
        stage: 5,
      },
      {
        id: "tiles",
        x: 266,
        y: 226,
        w: 172,
        h: 50,
        title: "Map Tile Service",
        subtitle: "Leaflet Geolocation UI",
        detail: "Open-source Leaflet map layer rendering live reported issue pins across neighborhoods.",
        kind: "external",
        stage: 6,
      },
    ],
    edges: [
      { id: "v1", d: "M 202 82 L 266 112", label: "Multipart POST", labelX: 226, labelY: 85, stage: 2, accent: true },
      { id: "v2", d: "M 202 162 L 266 132", label: "React Query", labelX: 224, labelY: 162, stage: 2, accent: true },
      { id: "v3", d: "M 438 122 L 496 122", label: "Persist", labelX: 467, labelY: 112, stage: 5, accent: true },
      { id: "v4", d: "M 119 108 L 266 251", label: "Map Coords", labelX: 170, labelY: 215, stage: 6, dashed: true },
    ],
    legend: ["client", "gateway", "database", "external"],
  },
};

function getNodeColors(kind: NodeKind, darkSurface: boolean) {
  if (darkSurface) {
    switch (kind) {
      case "service":
        return { fill: "#1B2332", stroke: "#8CA2FF", badge: "#8CA2FF" };
      case "database":
        return { fill: "#182220", stroke: "#5CB88A", badge: "#7ED3A8" };
      case "cache":
        return { fill: "#241E19", stroke: "#E2A35C", badge: "#F0B97A" };
      case "broker":
        return { fill: "#211B29", stroke: "#B794F4", badge: "#CBB0FA" };
      case "external":
        return { fill: "#151A20", stroke: "#697585", badge: "#9AA3AD" };
      default:
        return { fill: "#161C24", stroke: "#38424F", badge: "#CBD3DC" };
    }
  }

  switch (kind) {
    case "service":
      return { fill: "#EEF1FB", stroke: "#2446C8", badge: "#2446C8" };
    case "database":
      return { fill: "#EEF6F1", stroke: "#236B48", badge: "#236B48" };
    case "cache":
      return { fill: "#FBF4EA", stroke: "#A8621A", badge: "#A8621A" };
    case "broker":
      return { fill: "#F4F0FA", stroke: "#6B46A8", badge: "#6B46A8" };
    case "external":
      return { fill: "#F6F6F2", stroke: "#8C939B", badge: "#5C636B" };
    default:
      return { fill: "#FFFFFF", stroke: "#C9CBC5", badge: "#14171A" };
  }
}

interface ArchitectureDiagramProps {
  project: ArchitectureDiagramId;
  variant?: "full" | "cover";
  darkSurface?: boolean;
  className?: string;
}

export function ArchitectureDiagram({
  project,
  variant = "full",
  darkSurface,
  className,
}: ArchitectureDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const prefersReducedMotion = useReducedMotion();
  const { theme, mounted } = useTheme();

  const resolvedDark = darkSurface ?? (mounted && theme === "dark");
  const spec = DIAGRAMS[project];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(spec.nodes[0]?.id ?? "");

  const selectedNode =
    spec.nodes.find((n) => n.id === selectedNodeId) ?? spec.nodes[0]!;

  const shouldAnimate = !prefersReducedMotion;
  const active = prefersReducedMotion || inView;

  const viewBoxHeight =
    project === "nestly" || project === "cinematch"
      ? 426
      : project === "cardproxy"
      ? 372
      : project === "aura"
      ? 332
      : 306;

  const inkPrimary = resolvedDark ? "#ECEEF0" : "#14171A";
  const inkMuted = resolvedDark ? "#9AA3AD" : "#5C636B";
  const edgeMuted = resolvedDark ? "#4A5564" : "#AEB3AC";
  const edgeAccent = resolvedDark ? "#8CA2FF" : "#2446C8";

  const stageDelay = (stage: number) => (stage - 1) * 0.14;

  return (
    <div ref={containerRef} className={cn("w-full", className)}>
      <svg
        viewBox={`0 0 680 ${viewBoxHeight}`}
        role="img"
        aria-labelledby={`arch-title-${project}-${variant}`}
        aria-describedby={`arch-desc-${project}-${variant}`}
        className="h-auto w-full select-none"
      >
        <title id={`arch-title-${project}-${variant}`}>{spec.title}</title>
        <desc id={`arch-desc-${project}-${variant}`}>{spec.description}</desc>

        <defs>
          <pattern
            id={`dot-grid-${project}-${variant}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="1.5"
              cy="1.5"
              r="0.85"
              fill={resolvedDark ? "rgba(236,238,240,0.09)" : "rgba(20,23,26,0.08)"}
            />
          </pattern>
        </defs>

        <rect
          x="0"
          y="0"
          width="680"
          height={viewBoxHeight}
          rx="8"
          fill={`url(#dot-grid-${project}-${variant})`}
        />

        {/* Planned / Validated Infrastructure Boundary */}
        {spec.plannedZone ? (
          <motion.g
            initial={shouldAnimate ? { opacity: 0 } : false}
            animate={active ? { opacity: 1 } : undefined}
            transition={{ duration: 0.45, delay: 0.55, ease: EASE_EDITORIAL }}
          >
            <rect
              x={spec.plannedZone.x}
              y={spec.plannedZone.y}
              width={spec.plannedZone.w}
              height={spec.plannedZone.h}
              rx="8"
              fill={resolvedDark ? "rgba(140,162,255,0.06)" : "rgba(36,70,200,0.035)"}
              stroke={edgeAccent}
              strokeWidth="1"
              strokeDasharray="5 4"
            />
            <text
              x={spec.plannedZone.x + 12}
              y={spec.plannedZone.y + 15}
              fill={edgeAccent}
              fontSize="8.5"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.08em"
            >
              {spec.plannedZone.label}
            </text>
          </motion.g>
        ) : null}

        {/* Directed Edges + Live Request-Flow Pulses */}
        {spec.edges.map((edge, edgeIdx) => (
          <g key={edge.id}>
            <motion.path
              id={`edge-path-${project}-${variant}-${edge.id}`}
              d={edge.d}
              fill="none"
              stroke={edge.accent ? edgeAccent : edgeMuted}
              strokeWidth={edge.accent ? 1.65 : 1.25}
              pathLength={edge.dashed ? undefined : 1}
              strokeDasharray={edge.dashed ? "4 4" : "1"}
              strokeLinecap="round"
              initial={
                shouldAnimate
                  ? edge.dashed
                    ? { opacity: 0 }
                    : { strokeDashoffset: 1, opacity: 0 }
                  : false
              }
              animate={
                active
                  ? edge.dashed
                    ? { opacity: 1 }
                    : { strokeDashoffset: 0, opacity: 1 }
                  : undefined
              }
              transition={{
                duration: 0.62,
                delay: stageDelay(edge.stage),
                ease: EASE_EDITORIAL,
              }}
            />

            {/* Live traveling request pulse on primary accent connections */}
            {edge.accent && shouldAnimate && active ? (
              <circle r="3" fill={edgeAccent} opacity="0.9">
                <animateMotion
                  dur={`${2.6 + (edgeIdx % 3) * 0.55}s`}
                  begin={`${stageDelay(edge.stage) + 0.5}s`}
                  repeatCount="indefinite"
                  path={edge.d}
                />
              </circle>
            ) : null}

            {edge.label && edge.labelX !== undefined && edge.labelY !== undefined ? (
              <motion.text
                x={edge.labelX}
                y={edge.labelY}
                textAnchor="middle"
                fill={inkMuted}
                fontSize="8.5"
                fontFamily="var(--font-mono), monospace"
                initial={shouldAnimate ? { opacity: 0 } : false}
                animate={active ? { opacity: 1 } : undefined}
                transition={{
                  duration: 0.35,
                  delay: stageDelay(edge.stage) + 0.18,
                  ease: EASE_EDITORIAL,
                }}
              >
                {edge.label}
              </motion.text>
            ) : null}
          </g>
        ))}

        {/* Interactive Architectural Nodes */}
        {spec.nodes.map((node) => {
          const colors = getNodeColors(node.kind, resolvedDark);
          const isSelected = variant === "full" && node.id === selectedNode.id;
          return (
            <motion.g
              key={node.id}
              onClick={variant === "full" ? () => setSelectedNodeId(node.id) : undefined}
              onMouseEnter={variant === "full" ? () => setSelectedNodeId(node.id) : undefined}
              className={variant === "full" ? "cursor-pointer" : undefined}
              initial={shouldAnimate ? { opacity: 0, y: 6 } : false}
              animate={active ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: 0.45,
                delay: stageDelay(node.stage),
                ease: EASE_EDITORIAL,
              }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="6"
                fill={colors.fill}
                stroke={isSelected ? edgeAccent : colors.stroke}
                strokeWidth={isSelected ? "2" : "1.25"}
                strokeDasharray={node.planned ? "4 3" : undefined}
              />
              <circle cx={node.x + 12} cy={node.y + 16} r="3" fill={colors.badge} />
              <text
                x={node.x + 21}
                y={node.y + 19.5}
                fill={inkPrimary}
                fontSize="11.5"
                fontWeight="600"
                fontFamily="var(--font-display), system-ui, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 36}
                fill={inkMuted}
                fontSize="9.2"
                fontFamily="var(--font-mono), monospace"
              >
                {node.subtitle}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {/* Interactive Node Detail Strip + Consistent Notation Legend */}
      {variant === "full" ? (
        <div className="mt-4 space-y-3">
          <div
            className={cn(
              "rounded-md border p-3.5 text-xs",
              resolvedDark
                ? "border-hairline-on-dark bg-band-dark text-ink-on-dark"
                : "border-hairline bg-canvas text-ink"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
              <span className="font-semibold text-accent">
                {selectedNode.title} · {KIND_LABELS[selectedNode.kind]}
              </span>
              <span className={resolvedDark ? "text-ink-on-dark-muted" : "text-ink-muted"}>
                {selectedNode.planned ? "Planned / Validated" : "Implemented"} · Click or hover nodes
              </span>
            </div>
            <p
              className={cn(
                "mt-1.5 font-serif text-sm leading-relaxed",
                resolvedDark ? "text-ink-on-dark-muted" : "text-ink-muted"
              )}
            >
              {selectedNode.detail}
            </p>
          </div>

          <div
            className={cn(
              "flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 font-mono text-[11px]",
              resolvedDark
                ? "border-hairline-on-dark text-ink-on-dark-muted"
                : "border-hairline text-ink-muted"
            )}
          >
            {spec.legend.map((kind) => {
              const colors = getNodeColors(kind, resolvedDark);
              return (
                <span key={kind} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: colors.badge }}
                    aria-hidden="true"
                  />
                  <span>{KIND_LABELS[kind]}</span>
                </span>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
