export type Job = {
  company: string;
  title: string;
  period: string;
  place: string;
  points?: string[];
  work?: { name: string; stack: string[]; points: string[] }[];
};

export const jobs: Job[] = [
  {
    company: "Empiric Infotech LLP",
    title: "Full Stack Developer",
    period: "Apr 2026 – Present",
    place: "Surat, Gujarat",
    work: [
      {
        name: "TaskFlow AI",
        stack: ["TypeScript", "Next.js 16", "React Flow", "Express", "BullMQ", "PostgreSQL", "Prisma", "Redis", "MCP"],
        points: [
          "Engineered an async DAG workflow engine with immutable versioning and human review checkpoints within a multi-tenant pnpm monorepo (web, API, worker, Zod contracts, 135-model Prisma/PostgreSQL schema).",
          "Built collection-scoped RAG knowledge bases (pgvector embeddings, OCR ingestion), streaming tool-calling AI agents, and remote Model Context Protocol (MCP) servers with OAuth 2.0 and encrypted credentials.",
          "Implemented visual control-flow nodes: branching, split/merge, loops, and sandboxed execution via BullMQ workers with webhook, cron, Google Workspace, Atlassian, Slack/Teams, and Telegram integrations.",
          "Engineered real-time run observability via Server-Sent Events (SSE), step-level retries, granular RBAC, and automated Vitest/Playwright CI checks for live execution tracing and failure recovery.",
        ],
      },
      {
        name: "RotationCal",
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Serwist (PWA)"],
        points: [
          "Engineered a unified scheduling engine powering 20 tools across 3 categories (shift schedules, shared custody, team rotas) with locale-aware public holiday rules for the US, UK, Australia, and Canada.",
          "Built an offline-first PWA and export layer using Serwist supporting printable A4/Letter annual PDFs, multi-crew .ics/CSV exports, device-local persistence, and shareable URL state.",
        ],
      },
      {
        name: "Internal Developer Toolkit",
        stack: ["React", "Next.js", "Docusaurus"],
        points: [
          "Authored an interactive Docusaurus portal documenting 44 UI components, 17 custom React hooks, and 30 reusable patterns with live sandboxes and npm, Yarn, pnpm, and Bun install guides.",
        ],
      },
    ],
  },
  {
    company: "OptimumBrew Technology LLP",
    title: "Frontend Developer Intern",
    period: "Sep 2025 – Dec 2025",
    place: "Surat, Gujarat",
    points: [
      "Built an authenticated Angular admin panel backed by REST APIs for user record management, implementing responsive Bootstrap layouts across desktop and mobile viewports.",
    ],
  },
];

export const education = {
  school: "Uka Tarsadia University",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2022 – 2026",
  place: "Tarsadi, Gujarat",
};
