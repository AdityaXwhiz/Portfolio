export interface HeroArchitectureNode {
  id: "client" | "api" | "services" | "database";
  step: string;
  label: string;
  sublabel: string;
  summary: string;
  details: string[];
}

export const HERO_ARCHITECTURE_NODES: HeroArchitectureNode[] = [
  {
    id: "client",
    step: "01",
    label: "Client",
    sublabel: "React / Next.js",
    summary:
      "Responsive React, Next.js, and Tailwind interfaces built with typed API contracts, predictable error handling, and clean state transitions.",
    details: [
      "React 18 SPA & Next.js App Router with Tailwind CSS",
      "Client Idempotency-Key generation & strict payload validation",
      "Verified across 45 client tests in Nestly",
    ],
  },
  {
    id: "api",
    step: "02",
    label: "API Gateway",
    sublabel: "Nginx / Express.js",
    summary:
      "Stateless Node.js/Express replicas behind Nginx enforcing JWT/RBAC authorization, rate limits, and idempotent payment boundaries.",
    details: [
      "JWT/RBAC across Customer, Host, Provider, and Admin roles",
      "Nginx load balancing lifting throughput 368.71 → 658.66 RPS (+78.6%)",
      "HMAC-SHA256 webhook verification & Idempotency-Key request hashing",
    ],
  },
  {
    id: "services",
    step: "03",
    label: "Services",
    sublabel: "Saga · SQS · Gemini",
    summary:
      "Orchestrated Saga workflows, transactional outbox queue publishers, and multimodal Gemini Flash LLM services load-tested under k6.",
    details: [
      "16 domain modules with 240 server tests & 19 consistency invariants",
      "4 SQS queues + DLQs lifting outbox throughput 18× (45.10 msg/s)",
      "Gemini Flash & Google Fit API integrations in AURA",
    ],
  },
  {
    id: "database",
    step: "04",
    label: "Data Layer",
    sublabel: "PostgreSQL · Redis · OpenSearch",
    summary:
      "Authoritative PostgreSQL exclusion constraints and row locks paired with Redis cache-aside, OpenSearch indexing, and MongoDB/MySQL.",
    details: [
      "PostgreSQL GiST exclusion constraints: 20/20 clean winners across 1,000 holds",
      "Redis cache-aside (83–91% hit rate) halving p95 latency to 90.92 ms",
      "OpenSearch catalog indexing with automatic PostgreSQL fallback",
    ],
  },
];

export const MARQUEE_TECHNOLOGIES = [
  "Java",
  "TypeScript",
  "JavaScript",
  "Python",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Redis",
  "MongoDB",
  "MySQL",
  "OpenSearch",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "AWS (EC2 · S3 · SQS · IAM)",
  "Docker",
  "Nginx",
  "Terraform",
  "GitHub Actions",
  "k6",
  "Gemini Flash",
] as const;

export type SkillGroupId = "core" | "working" | "exploring";

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  group: SkillGroupId;
  usage: string;
  projectRef?: string;
}

export const SKILL_GROUPS: Array<{
  id: SkillGroupId;
  label: string;
  subtitle: string;
}> = [
  {
    id: "core",
    label: "Core skills",
    subtitle: "Backend, database, and full-stack tools proven across tested systems.",
  },
  {
    id: "working",
    label: "Cloud, DevOps & AI",
    subtitle: "Infrastructure, load testing, CI/CD, and multimodal LLM tools from real builds.",
  },
  {
    id: "exploring",
    label: "Deepening",
    subtitle: "Distributed reliability, chaos testing, and production AWS architecture.",
  },
];

export const SKILLS: SkillItem[] = [
  // Core skills
  {
    id: "nodejs",
    name: "Node.js & Express.js",
    category: "Backend",
    group: "core",
    usage:
      "Architected Nestly's 16-module stateless modular monolith (240 server tests) and horizontally scalable REST APIs with JWT/RBAC in AURA and CardProxy.",
    projectRef: "Nestly · AURA · CardProxy",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Relational DB",
    group: "core",
    usage:
      "25 migrations enforcing GiST exclusion constraints, row-level locks, SQL over-refund triggers, and transactional outbox commits — verified by 19 consistency invariants.",
    projectRef: "Nestly",
  },
  {
    id: "redis",
    name: "Redis",
    category: "Cache & Locks",
    group: "core",
    usage:
      "Cache-aside layer delivering 83–91% hit rate on 25,000 seeded listings, short-TTL auth revocation cache, distributed locks, and Upstash sliding-window rate limiting.",
    projectRef: "Nestly · Portfolio API",
  },
  {
    id: "java",
    name: "Java",
    category: "Language & DSA",
    group: "core",
    usage:
      "Primary language for algorithmic problem solving: 170+ problems solved on LeetCode in Java with a 1,450 contest rating.",
    projectRef: "LeetCode · B.Tech CSE",
  },
  {
    id: "typescript",
    name: "TypeScript & JS",
    category: "Languages",
    group: "core",
    usage:
      "Strict static typing for full-stack Next.js and React platforms, schema validation, and modular Node.js services.",
    projectRef: "Portfolio · CivicSync · Nestly",
  },
  {
    id: "react",
    name: "React.js & Tailwind",
    category: "Frontend",
    group: "core",
    usage:
      "Responsive interfaces including Nestly's booking builder (45 client tests), AURA's fitness dashboard, and this Next.js App Router portfolio.",
    projectRef: "Nestly · AURA · Portfolio",
  },
  {
    id: "mongodb",
    name: "MongoDB & MySQL",
    category: "Databases",
    group: "core",
    usage:
      "MongoDB document storage for AURA's user nutrition/workout logs and CardProxy's card/offer catalogs, alongside relational SQL modeling in MySQL and PostgreSQL.",
    projectRef: "AURA · CardProxy · Coursework",
  },
  {
    id: "python",
    name: "Python",
    category: "Language & ML",
    group: "core",
    usage:
      "Text preprocessing, TF-IDF vectorization, cosine similarity ranking in CineMatch, and backend scripting.",
    projectRef: "CineMatch",
  },

  // Cloud, DevOps & AI
  {
    id: "aws",
    name: "AWS (SAA & CCP)",
    category: "Cloud Platform",
    group: "working",
    usage:
      "Certified AWS Solutions Architect – Associate & AWS Cloud Practitioner; hands-on with EC2, S3, IAM, CloudWatch, SQS, ECS Fargate, RDS, ElastiCache, and CloudFront.",
    projectRef: "2× AWS Certified · Nestly IaC",
  },
  {
    id: "docker-nginx",
    name: "Docker & Nginx",
    category: "Containers & Edge",
    group: "working",
    usage:
      "Containerized AURA on Render and scaled Nestly API replicas behind Nginx, raising sustained throughput 368.71 → 658.66 RPS (+78.6%) and halving p95 latency to 90.92 ms.",
    projectRef: "Nestly · AURA",
  },
  {
    id: "k6",
    name: "k6 Load Testing",
    category: "Reliability Testing",
    group: "working",
    usage:
      "Stress-tested Nestly across 1,000 parallel contention holds (20/20 clean winners, 0 5xx), 200 concurrent payment retries (20 exact charges), and 25,000-listing mixed traffic.",
    projectRef: "Nestly",
  },
  {
    id: "gemini",
    name: "Gemini Flash & Multimodal AI",
    category: "AI / LLM",
    group: "working",
    usage:
      "Integrated Gemini Flash, structured prompt engineering, image-based calorie inputs, and Google Fit API metrics to generate personalized fitness & meal plans in AURA.",
    projectRef: "AURA",
  },
  {
    id: "terraform",
    name: "Terraform IaC",
    category: "Infrastructure",
    group: "working",
    usage:
      "Authored modular AWS IaC (ECS Fargate, RDS, ElastiCache, CloudFront/S3) validated with tflint, checkov security scans, mock tests, and offline plans.",
    projectRef: "Nestly (Validated IaC)",
  },
  {
    id: "opensearch",
    name: "OpenSearch",
    category: "Search Indexing",
    group: "working",
    usage:
      "Eventual full-text catalog indexing on 25,000 seeded listings synced via outbox with external_gte versioning and seamless PostgreSQL fallback.",
    projectRef: "Nestly",
  },
  {
    id: "github-actions",
    name: "GitHub Actions & Git",
    category: "CI/CD",
    group: "working",
    usage:
      "Automated verification workflows, migration hygiene, container builds, and Render deployments across full-stack repositories.",
    projectRef: "Nestly · AURA · Portfolio",
  },

  // Deepening
  {
    id: "saga-outbox",
    name: "Saga & Transactional Outbox",
    category: "Distributed Systems",
    group: "exploring",
    usage:
      "Orchestrated reverse-order Saga compensation with 4 SQS queues + DLQs; eliminated an outbox polling bottleneck to lift throughput 18× (2.50 → 45.10 msg/s) and cut drain >76s → 3.05s.",
    projectRef: "Nestly",
  },
  {
    id: "chaos-observability",
    name: "Prometheus, Grafana & Chaos",
    category: "Observability",
    group: "exploring",
    usage:
      "Verified Prometheus/Grafana alerting rules against real fault-injection chaos profiles (Redis drop, queue saturation, duplicate webhooks).",
    projectRef: "Nestly",
  },
  {
    id: "rbac-idempotency",
    name: "Concurrency & Idempotency",
    category: "System Design",
    group: "exploring",
    usage:
      "Designing strict database invariants, Idempotency-Key request hashing, HMAC webhook guards, and JWT/RBAC multi-role authorization models.",
    projectRef: "Nestly · CardProxy",
  },
];

export const WORKFLOW_STEPS = [
  { step: "01", label: "Understand", detail: "Define invariants & edge cases" },
  { step: "02", label: "Design", detail: "Model schemas & boundaries" },
  { step: "03", label: "Build", detail: "Ship modular typed slices" },
  { step: "04", label: "Load Test", detail: "Prove races with k6 & tests" },
  { step: "05", label: "Containerize", detail: "Docker, Nginx & AWS IaC" },
  { step: "06", label: "Observe", detail: "Alerting, chaos & tuning" },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "opportunities",
    question: "What kind of opportunities are you looking for?",
    answer:
      "I am actively looking for backend engineering, full-stack, and software engineering internships where I can contribute to production APIs, relational/cache data layers, cloud services, and resilient user-facing web applications.",
  },
  {
    id: "technologies",
    question: "What technologies do you primarily work with?",
    answer:
      "My core stack includes Java, TypeScript/JavaScript, Python, Node.js, Express.js, PostgreSQL, Redis, MongoDB, MySQL, OpenSearch, React.js, Next.js, Tailwind CSS, Docker, Nginx, AWS (EC2, S3, IAM, CloudWatch, SQS), Terraform, k6, and Gemini Flash LLM APIs.",
  },
  {
    id: "credentials",
    question: "What academic & cloud credentials do you hold?",
    answer:
      "I am pursuing a B.Tech in Computer Science at Bennett University (Aug 2024 – May 2028) with a 9.04/10 CGPA, hold both AWS Certified Solutions Architect – Associate and AWS Certified Cloud Practitioner certifications, and have solved 170+ LeetCode problems in Java (1,450 contest rating).",
  },
  {
    id: "location-mode",
    question: "Are you open to remote or on-site internships?",
    answer:
      "Yes — I am open to remote, hybrid, and on-site internships. I am currently based in Greater Noida (Delhi NCR), India, and can relocate or align around university breaks.",
  },
  {
    id: "source-code",
    question: "Where can I inspect your code, tests, and benchmarks?",
    answer:
      "All public repositories — including Nestly's 240 server tests, 19 invariants, k6 load reports, and validated Terraform modules, plus AURA, SwipeBridge (CardProxy), and CivicSync — are live on github.com/AdityaXwhiz and linked directly from each case study.",
  },
];
