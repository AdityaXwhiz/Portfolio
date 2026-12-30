import type { CoverPalette } from "@/components/ui/ProjectCoverFrame";

export type ProjectImplementationStatus =
  | "k6 Load-Tested · AWS IaC Validated"
  | "Live Deployment · Docker & Render"
  | "Live Deployment · Full-Stack"
  | "Architecture Showcase · Private Repo";

export type ArchitectureDiagramId =
  | "nestly"
  | "cinematch"
  | "aura"
  | "cardproxy"
  | "civicsync";

export interface TechnicalDecision {
  title: string;
  choice: string;
  problemSolved: string;
  alternatives: string;
  tradeOff: string;
}

export interface DataFlowStep {
  step: string;
  actor: string;
  action: string;
}

export interface ProjectCaseStudy {
  slug: ArchitectureDiagramId;
  number: string;
  name: string;
  tagline: string;
  category: string;
  featuredOnHome: boolean;
  role: string;
  status: ProjectImplementationStatus;
  statusNote: string;
  year: string;
  summary: string;
  overview: string;
  technologies: string[];
  coverPalette: CoverPalette;
  coverKind: "screenshot" | "architecture";
  coverImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  links: {
    github?: string;
    live?: string;
  };
  problemStatement: string;
  requirements: string[];
  implementedScope: string[];
  plannedScope: string[];
  solutionOverview: string;
  architectureSummary: string;
  architectureHasPlannedLayer: boolean;
  architecturePlannedLabel?: string;
  technicalDecisions: TechnicalDecision[];
  dataFlow: DataFlowStep[];
  challengesAndTradeOffs: string[];
  resultsAndLessons: string[];
  futureImprovements: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "nestly",
    number: "01",
    name: "Nestly",
    tagline: "Booking & payments marketplace engineered with measured reliability under k6 load.",
    category: "Distributed Backend / Full-Stack",
    featuredOnHome: true,
    role: "Full-Stack & Backend Systems Engineer",
    status: "k6 Load-Tested · AWS IaC Validated",
    statusNote:
      "16 domain modules, 25 PostgreSQL migrations, 240 server tests, 45 client tests, 19 consistency invariants, k6 load benchmarks, and Prometheus/Grafana chaos alerting are implemented and verified locally; AWS Terraform IaC (ECS Fargate, RDS, ElastiCache, CloudFront/S3) is validated with tflint, checkov, and offline plans without live AWS provisioning.",
    year: "2026",
    summary:
      "A 16-module booking & payments marketplace enforcing 'one order, one payment' across venues and event services — proven under k6 load (658.66 RPS, 90.92 ms p95, zero double-bookings or duplicate charges).",
    overview:
      "Nestly models a production marketplace combining exclusive venue reservations with capacity-limited event services (catering, decoration, photography, music) under a single payment and JWT/RBAC authorization across Customer, Host, Provider, and Admin roles. Every major reliability claim is backed by automated tests, 19 consistency invariants, k6 load tests, and chaos fault injection.",
    technologies: [
      "Node.js",
      "Express.js",
      "React.js",
      "PostgreSQL",
      "Redis",
      "SQS",
      "OpenSearch",
      "Docker",
      "Nginx",
      "k6",
      "Terraform",
      "Prometheus / Grafana",
    ],
    coverPalette: {
      bg: "#ECECE6",
      border: "#D5D6CE",
      ink: "#16191D",
      muted: "#575E66",
      accent: "#2446C8",
    },
    coverKind: "screenshot",
    coverImage: {
      src: "/images/projects/nestly-home.png",
      alt: "Nestly production client build showing venue discovery, search bar, and curated event services",
      caption: "Captured from Nestly's production client build against the seeded catalog.",
    },
    secondaryImage: {
      src: "/images/projects/nestly-builder.png",
      alt: "Nestly Unified Event Booking Builder combining a venue with event services and server-calculated pricing",
      caption: "Unified Event Booking Builder pairing exclusive venues with service add-ons under one payment.",
    },
    links: {
      github: "https://github.com/AdityaXwhiz/Nestly",
    },
    problemStatement:
      "Coordinating bookings across an exclusive venue and multiple capacity-limited vendors exposes severe distributed-systems failure modes: concurrent double-booking races, partial holds left orphaned after payment failure, duplicate charges under retries or webhook replays, and outbox queue bottlenecks under burst traffic.",
    requirements: [
      "Guarantee zero double-bookings across parallel contention holds even when Redis is unavailable.",
      "Ensure payment retries and duplicate HMAC-signed webhooks never produce duplicate charges.",
      "Coordinate multi-resource checkouts and reverse-order rollbacks safely across 4 asynchronous SQS queues + DLQs.",
      "Scale read-heavy catalog browsing across 25,000 seeded listings without trusting stale cache during checkout writes.",
      "Validate multi-tier AWS Terraform IaC and Prometheus/Grafana alerting under chaos fault injection.",
    ],
    implementedScope: [
      "16-domain modular monolith & 25 PostgreSQL migrations with JWT/RBAC across Customer, Host, Provider, and Admin roles.",
      "Verified by 240 server tests, 45 client tests, and 19 automated consistency invariants.",
      "PostgreSQL GiST exclusion constraints + row locks + Idempotency-Key request hashing + raw-body HMAC-SHA256 webhooks.",
      "Orchestrated Saga with transactional outbox feeding 4 SQS queues + DLQs; fixed polling bottleneck lifting throughput 18× (2.50 → 45.10 msg/s, peaking at 124.21) and cutting drain from >76s to 3.05s with zero DLQ messages.",
      "Redis cache-aside (83–91% hit rate) + OpenSearch catalog indexing with PostgreSQL fallback; Nginx replica scaling lifting sustained throughput 368.71 → 658.66 RPS (+78.6%) and halving p95 latency (179.85 → 90.92 ms) on 25,000 seeded listings.",
      "Prometheus & Grafana alerting verified via Docker Compose chaos fault injection profiles.",
    ],
    plannedScope: [
      "Live AWS provisioning: Terraform IaC modules (ECS Fargate, RDS, ElastiCache, CloudFront/S3) are formatted, linted (tflint), security-scanned (checkov), and offline-planned without provisioning live paid AWS infrastructure.",
      "Swapping the deterministic HMAC payment adapter for a live merchant payment gateway.",
    ],
    solutionOverview:
      "Nestly adopts a horizontally scalable Express modular monolith backed by strict PostgreSQL invariants, an explicit Saga orchestrator, and a batched transactional outbox feeding 4 SQS queues. Redis accelerates browse reads and soft coordination while PostgreSQL remains the sole authoritative write boundary.",
    architectureSummary:
      "Traffic enters through Nginx (or the validated CloudFront/S3 AWS blueprint) into stateless Express API replicas. Checkout writes enforce PostgreSQL exclusion constraints, row locks, and transactional outbox rows inside a single commit, while advisory-locked batched publishers fan out to 4 SQS queues, OpenSearch indexers, and Prometheus/Grafana telemetry.",
    architectureHasPlannedLayer: true,
    architecturePlannedLabel: "Dashed cloud edge represents validated Terraform AWS IaC (ECS Fargate, RDS, ElastiCache, CloudFront/S3 — offline-planned)",
    technicalDecisions: [
      {
        title: "Database-Enforced Double-Booking & Duplicate-Payment Safety",
        choice: "PostgreSQL btree_gist exclusion constraints, row-level locks, scoped Idempotency-Key request hashing, and HMAC-signed webhooks.",
        problemSolved:
          "Eliminates overlapping exclusive venue reservations and duplicate payment captures under high concurrency.",
        alternatives:
          "Redis-only distributed locks or application-level check-then-insert queries.",
        tradeOff:
          "Adds modest GiST index write cost, in exchange for 20/20 clean winners across 1,000 parallel contention holds and 20 exact charges across 200 concurrent payment retries.",
      },
      {
        title: "Batched Transactional Outbox Across 4 SQS Queues + DLQs",
        choice: "Persist outbox events inside business SQL commits, then batch-publish via advisory locks to 4 SQS queues with idempotent consumers and DLQs.",
        problemSolved:
          "Eliminated dual-write event loss and fixed an initial single-row polling bottleneck that caused >76s queue drain.",
        alternatives:
          "Direct queue publishing right after SQL commit without an outbox table.",
        tradeOff:
          "Adds slight async propagation delay while lifting throughput 18× (2.50 → 45.10 msg/s, peak 124.21) and cutting drain to 3.05s with zero DLQ messages.",
      },
      {
        title: "Redis Cache-Aside + OpenSearch with PostgreSQL Fallback",
        choice: "Cache hot browse queries in Redis (83–91% hit rate) and index 25,000 listings in OpenSearch while bypassing cache on checkout.",
        problemSolved:
          "Slashed p95 read latency from 179.85 ms to 90.92 ms and lifted sustained throughput +78.6% (368.71 → 658.66 RPS) behind Nginx replicas.",
        alternatives:
          "Direct uncached PostgreSQL full-text queries on every browse request.",
        tradeOff:
          "Introduces eventual consistency on search indexing, mitigated by external_gte versioning and automatic PostgreSQL fallback.",
      },
    ],
    dataFlow: [
      {
        step: "01",
        actor: "React Client",
        action: "Submits unified venue + service checkout payload with a scoped Idempotency-Key.",
      },
      {
        step: "02",
        actor: "Nginx & Express Replicas",
        action: "Load-balances /api/* across stateless replicas, enforces JWT/RBAC role guards, and validates Idempotency-Key SHA-256 hash.",
      },
      {
        step: "03",
        actor: "Saga & PostgreSQL",
        action: "Acquires venue hold under GiST exclusion constraint and atomically reserves service capacity while committing transactional outbox rows.",
      },
      {
        step: "04",
        actor: "Payment & HMAC Webhooks",
        action: "Executes idempotent payment capture; verified HMAC-SHA256 webhooks confirm settlement or trigger reverse-order Saga compensation.",
      },
      {
        step: "05",
        actor: "4 SQS Queues & OpenSearch",
        action: "Batched outbox publisher dispatches to 4 SQS queues + DLQs, syncing OpenSearch listings while Prometheus/Grafana monitor SLO alerts.",
      },
    ],
    challengesAndTradeOffs: [
      "Diagnosing and fixing the outbox polling bottleneck required switching from single-row polling to advisory-locked batch publishing, lifting throughput 18× and slashing queue drain from >76s to 3.05s.",
      "Handling cancellation-vs-payment races required row-locked SELECT ... FOR UPDATE checks and SQL over-refund triggers so concurrent cancellations never over-refund.",
      "Validating chaos fault injection profiles (Redis outage, webhook replays, worker crashes) proved the system degrades safely instead of silently losing state.",
    ],
    resultsAndLessons: [
      "Under k6 load: 20/20 clean winners across 1,000 parallel contention holds (980 expected conflicts, zero 5xx) and 20 exact charges across 200 concurrent payment retries.",
      "Scaled behind Nginx on 25,000 seeded listings: sustained throughput rose 368.71 → 658.66 RPS (+78.6%) and p95 latency halved (179.85 → 90.92 ms) with 83–91% Redis cache hit rate.",
      "Verified 240 server tests, 45 client tests, 19 consistency invariants, and Prometheus/Grafana alerts via chaos fault injection.",
    ],
    futureImprovements: [
      "Deploy the validated Terraform AWS modules (ECS Fargate, RDS, ElastiCache, CloudFront/S3) to a live staging account under budget guards.",
      "Add OpenTelemetry end-to-end distributed tracing spanning Express APIs, outbox publishers, and SQS consumers.",
      "Connect a live merchant payment sandbox alongside the HMAC-verified test adapter.",
    ],
  },
  {
    slug: "aura",
    number: "02",
    name: "AURA",
    tagline: "AI fitness & nutrition companion combining Gemini Flash, multimodal calorie tracking, and Google Fit API.",
    category: "AI Application / Full-Stack",
    featuredOnHome: true,
    role: "Full-Stack Developer",
    status: "Live Deployment · Docker & Render",
    statusNote:
      "Stateless Node.js/Express REST APIs with JWT auth, Gemini Flash multimodal meal & workout generation, and Google Fit API integration — containerized with Docker and deployed live on Render.",
    year: "2026",
    summary:
      "An AI-powered fitness & nutrition app generating personalized meal and workout plans from user goals, combining image-based calorie tracking, Google Fit API insights, and Dockerized stateless REST APIs.",
    overview:
      "AURA transforms user fitness objectives, meal photos, and Google Fit activity metrics into actionable daily nutrition and training plans. Its backend isolates Gemini Flash prompt engineering and multimodal image inference behind stateless JWT-authenticated Node.js REST APIs containerized with Docker for horizontal scaling.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini Flash",
      "Google Fit API",
      "JWT Auth",
      "Docker",
      "Render",
    ],
    coverPalette: {
      bg: "#E8EDE9",
      border: "#CED8D0",
      ink: "#15211B",
      muted: "#4C6055",
      accent: "#1F6E4A",
    },
    coverKind: "architecture",
    links: {
      github: "https://github.com/AdityaXwhiz/AURA",
      live: "https://aura-zbb4.onrender.com",
    },
    problemStatement:
      "Generic workout spreadsheets ignore personal dietary constraints and real activity metrics, while manually looking up meal calories causes quick drop-off. Calling multimodal LLM APIs directly from browser clients leaks provider keys and produces brittle unstructured UI states.",
    requirements: [
      "Generate tailored meal and workout plans from structured user goals and synced Google Fit activity data.",
      "Support multimodal image-based calorie tracking via Gemini Flash while keeping all API credentials strictly server-side.",
      "Design stateless REST APIs with JWT authentication so backend containers can scale horizontally.",
      "Containerize cleanly with Docker and deploy reliably on Render.",
    ],
    implementedScope: [
      "Personalized meal and workout plan generation driven by Gemini Flash and structured prompt engineering.",
      "Multimodal image-based calorie tracking and smart daily diet logging.",
      "Google Fit API integration feeding real user activity signals into AI-driven health insights.",
      "Stateless Express REST APIs protected by bcrypt + JWT authentication, Helmet headers, compression, and rate limiting.",
      "Dockerized container setup deployed live on Render.",
    ],
    plannedScope: [
      "Asynchronous job queue for heavy batch nutrition analysis and scheduled weekly plan refreshes.",
      "Redis caching for recurring food/macro lookups to lower Gemini token spend and latency.",
    ],
    solutionOverview:
      "AURA keeps the React frontend completely decoupled from external AI and health credentials. Authenticated Express routes gather the user's MongoDB profile and synced Google Fit metrics, invoke Gemini Flash for structured text or image calorie analysis, and persist normalized plans and daily progress logs.",
    architectureSummary:
      "The React SPA communicates over HTTPS with Dockerized stateless Express REST APIs protected by JWT middleware and rate limits. Domain controllers combine MongoDB user records with Google Fit API activity metrics and Gemini Flash multimodal inference.",
    architectureHasPlannedLayer: false,
    technicalDecisions: [
      {
        title: "Stateless JWT APIs Packaged in Docker",
        choice: "Zero in-memory session state on Express instances, using signed JWTs and MongoDB persistence inside a Docker container.",
        problemSolved:
          "Allows horizontal replica scaling and reproducible local-to-Render runtime parity.",
        alternatives:
          "Sticky server-memory sessions deployed directly on host VMs.",
        tradeOff:
          "Requires short token lifetimes or revocation checks for immediate logout invalidation.",
      },
      {
        title: "Server-Side Gemini Flash + Multimodal Prompt Layer",
        choice: "Centralized prompt templates and image-based calorie estimation wrapped behind authenticated, rate-limited Express services.",
        problemSolved:
          "Protects Gemini API keys, standardizes JSON outputs for React UI rendering, and prevents unthrottled AI spend.",
        alternatives:
          "Browser-direct LLM requests or static non-personalized fitness templates.",
        tradeOff:
          "Upstream LLM response times require crisp loading states and defensive response parsing.",
      },
      {
        title: "Google Fit API Context Enrichment",
        choice: "Feed real activity data from Google Fit alongside onboarding goals into AI recommendation prompts.",
        problemSolved:
          "Grounds meal and workout insights in actual user movement rather than static one-time questionnaires.",
        alternatives:
          "Manual self-reported step and workout entry only.",
        tradeOff:
          "Requires graceful fallback when a user hasn't connected Google Fit permissions yet.",
      },
    ],
    dataFlow: [
      {
        step: "01",
        actor: "Onboarding & Google Fit",
        action: "User authenticates via JWT, sets fitness/diet goals, and optionally syncs activity data through Google Fit API.",
      },
      {
        step: "02",
        actor: "Stateless Express API",
        action: "Validates JWT and rate limits, then loads persisted profile and activity context from MongoDB.",
      },
      {
        step: "03",
        actor: "Gemini Flash Service",
        action: "Generates tailored meal/workout plans or estimates calories from uploaded meal images via multimodal prompts.",
      },
      {
        step: "04",
        actor: "MongoDB Persistence",
        action: "Saves structured plans, logged calories, and progress history per user.",
      },
      {
        step: "05",
        actor: "React Dashboard",
        action: "Displays daily macro targets, workout splits, and AI insights cleanly across desktop and mobile.",
      },
    ],
    challengesAndTradeOffs: [
      "Normalizing multimodal Gemini Flash responses into reliable UI structures required disciplined prompt engineering and server-side validation.",
      "Keeping the backend stateless inside Docker simplifies Render deployments while requiring careful token and CORS management.",
    ],
    resultsAndLessons: [
      "Shipped a live Dockerized AI health application integrating Gemini Flash multimodal inputs and Google Fit API data.",
      "Reinforced designing AI providers as isolated external dependencies with rate limits, prompt contracts, and clean fallback states.",
    ],
    futureImprovements: [
      "Add Zod schema validation with automatic retry prompts on malformed LLM payloads.",
      "Cache common nutrition queries in Redis to reduce inference latency.",
      "Move heavy image calorie processing onto an async queue.",
    ],
  },
  {
    slug: "cardproxy",
    number: "03",
    name: "CardProxy (SwipeBridge)",
    tagline: "Fintech credit-card offer discovery and optimization platform with JWT auth, card vault, and analytics.",
    category: "Backend Engineering / FinTech",
    featuredOnHome: true,
    role: "Full-Stack & Backend Developer",
    status: "Live Deployment · Full-Stack",
    statusNote:
      "Verified directly from the SwipeBridge repository (CardProxy REST API & React + Vite frontend) deployed live on Render.",
    year: "2026",
    summary:
      "A full-stack fintech platform enabling users to discover curated credit card offers, manage card profiles, rank optimal discounts via backend APIs, and track transaction analytics and trust scores.",
    overview:
      "Published under the SwipeBridge repository with the CardProxy backend ('Every card's discount. Zero cards.'), this project models a card-offer network and optimization API. The backend partitions Auth, Cards, Offers, Transactions, and User Trust Score behind JWT/Google OAuth middleware, input validation, rate limiting, and Razorpay SDK integration.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "React.js",
      "JWT & Google OAuth",
      "Razorpay SDK",
      "express-validator",
      "Helmet",
    ],
    coverPalette: {
      bg: "#161922",
      border: "#2A3040",
      ink: "#EEF0F6",
      muted: "#9BA3B5",
      accent: "#8CA2FF",
    },
    coverKind: "architecture",
    links: {
      github: "https://github.com/AdityaXwhiz/SwipeBridge",
      live: "https://swipebridge.onrender.com",
    },
    problemStatement:
      "Credit card discounts and reward tiers are fragmented across issuers and merchants, making it hard to identify which card yields the best savings at checkout. Structuring this cleanly demands separating public offer discovery from authenticated card management, transaction stats, and trust-score calculations.",
    requirements: [
      "Support secure onboarding via email/password (bcrypt + JWT) and Google Auth.",
      "Expose clean, modular REST endpoints across Auth, Cards, Offers, Transactions, and Trust Score domains.",
      "Separate public network browsing (/api/cards/network) from protected user card and transaction routes.",
      "Validate request inputs defensively and enforce rate limits across auth and payment routes.",
    ],
    implementedScope: [
      "React + Vite SPA featuring LandingPage, AuthPage, Dashboard, PaymentFlow, AddCard, and JWT AuthContext.",
      "Express REST API (`cardproxy-backend`) with modular controllers, routes, and Mongoose models for User, Card, and Transaction.",
      "15+ REST routes including /api/cards/network, /api/offers/optimize, /api/transactions/stats, and /api/user/trust-score.",
      "Security middleware (Helmet, express-rate-limit, express-validator, bcryptjs, JWT, Google Auth) + Razorpay SDK integration.",
    ],
    plannedScope: [
      "PCI-scoped vault tokenization if handling live sensitive card credentials beyond offer metadata.",
      "Double-entry ledger & idempotency keys for production multi-party settlement flows.",
    ],
    solutionOverview:
      "The backend separates domain responsibilities cleanly into controllers, Mongoose models, and route-level JWT middleware. POST /api/offers/optimize ranks curated offers on the server while /api/transactions/stats aggregates spending visibility.",
    architectureSummary:
      "The React + Vite client queries the Express REST API through a centralized Axios client bound to JWT AuthContext. Public discovery endpoints serve curated network cards while JWT guards protect user cards, offer optimization, transaction stats, Razorpay checkout flows, and trust scores backed by MongoDB.",
    architectureHasPlannedLayer: false,
    technicalDecisions: [
      {
        title: "Domain-Partitioned Express MVC Structure",
        choice: "Dedicated routes, controllers, and models for Auth, Cards, Offers, Transactions, and User domains.",
        problemSolved:
          "Keeps fintech logic readable, testable, and consistently guarded with JWT and express-validator middleware.",
        alternatives:
          "Single-file route definitions without domain separation.",
        tradeOff:
          "Requires shared error and validation middleware across modules to avoid duplicated checks.",
      },
      {
        title: "Explicit Public vs. Protected Route Boundary",
        choice: "Keep /api/cards/network public while enforcing JWT ownership guards on card vault, optimization, and transaction routes.",
        problemSolved:
          "Lets visitors browse offers immediately without exposing private account or spending endpoints.",
        alternatives:
          "Gating all read endpoints behind mandatory registration.",
        tradeOff:
          "Requires strict per-record ownership validation on every protected mutation.",
      },
    ],
    dataFlow: [
      {
        step: "01",
        actor: "React Client",
        action: "Authenticates via /api/auth/login or Google OAuth and persists session state in AuthContext.",
      },
      {
        step: "02",
        actor: "Express Edge Middleware",
        action: "Verifies JWT signature on protected routes and runs express-rate-limit + express-validator.",
      },
      {
        step: "03",
        actor: "Cards & Offers Controllers",
        action: "Manages card metadata in MongoDB and computes optimal discounts via POST /api/offers/optimize.",
      },
      {
        step: "04",
        actor: "Transactions & Razorpay",
        action: "Handles payment flow integration, stores transaction history, and serves /api/transactions/stats & /api/user/trust-score.",
      },
    ],
    challengesAndTradeOffs: [
      "Designing financial APIs reinforced never storing raw sensitive card secrets and strictly separating public offer catalogs from private account mutations.",
      "Keeping offer ranking authoritative on the server ensures consistent recommendations across clients.",
    ],
    resultsAndLessons: [
      "Shipped a live full-stack fintech platform with 15+ modular REST endpoints, seeded offer data, and hosted deployment.",
      "Deepened practical command of JWT/OAuth flows, Express middleware ordering, and Mongoose modeling.",
    ],
    futureImprovements: [
      "Add automated integration tests covering ownership isolation and idempotent transaction creation.",
      "Introduce Redis caching on public /api/cards/network catalog lookups.",
    ],
  },
  {
    slug: "cinematch",
    number: "04",
    name: "CineMatch",
    tagline: "Content-based movie discovery engine powered by TF-IDF vectorization and cosine similarity.",
    category: "Applied ML / Full-Stack",
    featuredOnHome: true,
    role: "ML Pipeline & Full-Stack Developer",
    status: "Architecture Showcase · Private Repo",
    statusNote:
      "Documents the content-based TF-IDF + cosine similarity recommendation workflow and web API architecture; collaborative filtering and hybrid ranking are explicitly separated as planned extensions.",
    year: "2025",
    summary:
      "A movie recommendation workflow combining metadata feature engineering, TF-IDF vectorization, cosine similarity retrieval, and a decoupled REST API separating web queries from Python ML scoring.",
    overview:
      "CineMatch explores moving a classical information-retrieval model out of a notebook into a clean full-stack architecture. Offline feature pipelines build sparse weighted TF-IDF vectors so runtime requests execute fast dot-product similarity lookups without blocking the web tier.",
    technologies: [
      "Python",
      "TF-IDF",
      "Cosine Similarity",
      "REST API",
      "React.js",
      "TypeScript",
    ],
    coverPalette: {
      bg: "#151B24",
      border: "#283242",
      ink: "#EEF2F7",
      muted: "#9BA7B8",
      accent: "#8CA2FF",
    },
    coverKind: "architecture",
    links: {},
    problemStatement:
      "Raw movie metadata mixes genres, synopses, cast, and keywords unevenly. Naive string matching over-weights common filler terms, while recomputing similarity matrices per HTTP request wastes CPU.",
    requirements: [
      "Normalize heterogeneous movie metadata into a clean weighted textual soup.",
      "Rank top-K nearest titles via TF-IDF weighting and L2-normalized cosine similarity.",
      "Decouple Python scoring behind a clean JSON HTTP boundary.",
    ],
    implementedScope: [
      "Offline text normalization, stop-word filtering, and composite metadata soup pipeline.",
      "Sparse TF-IDF vectorization and cosine similarity top-K retrieval.",
      "Web client <-> API query boundary with empty/unknown title error handling.",
    ],
    plannedScope: [
      "Collaborative filtering (user-item interaction matrix) once persistent user ratings are stored.",
      "Redis hot-title query cache and hybrid content + collaborative re-ranking.",
    ],
    solutionOverview:
      "Splitting offline TF-IDF matrix construction from online vector lookup keeps runtime queries deterministic, explainable, and fast on modest CPU resources.",
    architectureSummary:
      "The web client sends a seed title to the Application API, which maps canonical movie IDs and queries the Python cosine similarity ranker backed by precomputed sparse TF-IDF matrices. Dashed layers show planned collaborative filtering and Redis caching.",
    architectureHasPlannedLayer: true,
    architecturePlannedLabel: "Dashed collaborative filtering & cache layer represents planned hybrid extensions",
    technicalDecisions: [
      {
        title: "TF-IDF + Cosine Similarity Baseline",
        choice: "Sparse TF-IDF term weighting paired with cosine similarity before heavier neural embeddings.",
        problemSolved:
          "Delivers fast, explainable cold-start item recommendations with minimal memory footprint.",
        alternatives:
          "Dense transformer embeddings or collaborative filtering alone.",
        tradeOff:
          "Relies on lexical overlap rather than deep semantic paraphrasing, making it ideal as a fast first-stage retriever.",
      },
      {
        title: "Offline Matrix Build, Online Retrieval Split",
        choice: "Precompute and serialize sparse vectors offline; load read-only at service startup.",
        problemSolved:
          "Prevents expensive text cleaning and vectorization from blocking live API requests.",
        alternatives:
          "Fitting vectorizers dynamically per request.",
        tradeOff:
          "Requires periodic offline rebuilds when new movies are ingested.",
      },
    ],
    dataFlow: [
      {
        step: "01",
        actor: "Offline ETL Pipeline",
        action: "Cleans movie metadata, builds weighted feature tags, and fits the sparse TF-IDF matrix.",
      },
      {
        step: "02",
        actor: "Web Client & API",
        action: "Validates seed title lookup and maps to canonical dataset index.",
      },
      {
        step: "03",
        actor: "Python ML Service",
        action: "Computes cosine similarity scores, excludes the seed title, and returns ranked top-K JSON matches.",
      },
    ],
    challengesAndTradeOffs: [
      "Pure content-based filtering solves item cold-start cleanly but needs user rating data to capture personal taste nuances.",
      "Field weighting requires careful balancing so verbose synopses do not drown out directors or genres.",
    ],
    resultsAndLessons: [
      "Demonstrated responsive, explainable movie recommendations by separating offline vectorization from online lookup.",
      "Clarified where content-based retrieval ends and collaborative/hybrid ranking begins.",
    ],
    futureImprovements: [
      "Publish a clean public repository with reproducible scripts and benchmark notebooks.",
      "Layer collaborative filtering and Redis query caching on top of the TF-IDF retriever.",
    ],
  },
  {
    slug: "civicsync",
    number: "05",
    name: "CivicSync",
    tagline: "Civic issue reporting platform connecting residents and local authorities through map-based tracking.",
    category: "Full-Stack / GovTech",
    featuredOnHome: false,
    role: "Full-Stack Developer",
    status: "Live Deployment · Full-Stack",
    statusNote:
      "Deployed TypeScript + React + Leaflet + Recharts + Node/MongoDB civic reporting and administrative dashboard live on Render.",
    year: "2025",
    summary:
      "A civic engagement platform allowing residents to report geo-located local infrastructure issues with media uploads while authorities triage and track resolution progress.",
    overview:
      "CivicSync bridges citizens reporting neighborhood issues with coordinates and photos and municipal administrators triaging reports on an analytics dashboard built with TypeScript, React, Leaflet, Recharts, Zod, and MongoDB.",
    technologies: [
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "Leaflet",
      "Recharts",
      "Zod",
      "Node.js",
      "MongoDB",
    ],
    coverPalette: {
      bg: "#EFECE6",
      border: "#D8D3C8",
      ink: "#1A1815",
      muted: "#5E584F",
      accent: "#2446C8",
    },
    coverKind: "architecture",
    links: {
      github: "https://github.com/AdityaXwhiz/CivicSync",
      live: "https://civicsync-km4w.onrender.com",
    },
    problemStatement:
      "Local civic complaints often lack geographic precision and transparent tracking, leaving residents uninformed and administrators without structured triage queues.",
    requirements: [
      "Support schema-validated issue reporting with map coordinates and photo evidence.",
      "Provide separate citizen reporting and administrative triage/analytics workflows.",
    ],
    implementedScope: [
      "TypeScript + React + Tailwind frontend with React Hook Form, Zod validation, and TanStack Query.",
      "Interactive Leaflet geospatial map and Recharts administrative resolution charts.",
      "Node.js + MongoDB backend with bcrypt auth and Multer file uploads deployed live on Render.",
    ],
    plannedScope: [
      "Presigned S3 object storage for uploaded issue photos and automated resolution email updates.",
    ],
    solutionOverview:
      "Pairs strict client Zod schemas and Leaflet geospatial UI with a Node/MongoDB API supporting photo ingestion and admin resolution workflows.",
    architectureSummary:
      "Citizen and Admin React views communicate with the Node.js backend via TanStack Query, using Multer for media uploads and MongoDB for geo-tagged civic issue records.",
    architectureHasPlannedLayer: false,
    technicalDecisions: [
      {
        title: "TypeScript + Zod Form Validation",
        choice: "React Hook Form paired with Zod schemas on all citizen and auth forms.",
        problemSolved:
          "Rejects incomplete coordinates, categories, and payloads before hitting upload routes.",
        alternatives:
          "Untyped ad-hoc form state checks.",
        tradeOff:
          "Modest schema boilerplate in exchange for strong runtime + compile-time type safety.",
      },
    ],
    dataFlow: [
      {
        step: "01",
        actor: "Citizen Client",
        action: "Validates issue via Zod, pins location on Leaflet, and attaches evidence photo.",
      },
      {
        step: "02",
        actor: "Node API & MongoDB",
        action: "Authenticates request, parses multipart upload, and persists geo-tagged report.",
      },
      {
        step: "03",
        actor: "Admin Dashboard",
        action: "Visualizes issue trends in Recharts and updates resolution states.",
      },
    ],
    challengesAndTradeOffs: [
      "Managing server-local uploads highlighted why presigned S3 object storage (later built in Nestly) is critical for stateless scaling.",
    ],
    resultsAndLessons: [
      "Shipped a live civic tech platform combining geospatial UI, data visualization, and full-stack TypeScript.",
    ],
    futureImprovements: [
      "Migrate image storage to presigned S3 URLs and add MongoDB 2dsphere geospatial indexing.",
    ],
  },
];

export const HOME_FEATURED_PROJECTS = PROJECTS.filter((p) => p.featuredOnHome);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectCaseStudy {
  const index = PROJECTS.findIndex((p) => p.slug === currentSlug);
  const nextIndex = index >= 0 ? (index + 1) % PROJECTS.length : 0;
  return PROJECTS[nextIndex] ?? PROJECTS[0]!;
}
