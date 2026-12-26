/** Everything about you lives here. Projects are in ./projects.ts. */
export const site = {
  name: "Kashyap Kathiriya",
  shortName: "Kashyap",
  role: "Full Stack Developer",
  headline: "I build web apps and AI workflow automation.",
  intro:
    "Full stack developer in Surat, Gujarat, working with TypeScript, React, Next.js and Node.js.",
  email: "kashyap16126@gmail.com",
  github: "https://github.com/KashyapKathiriya",
  linkedin: "https://linkedin.com/in/kashyap-kathiriya-dev",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  about: [
    "I work across the stack: React and Next.js interfaces, Node.js APIs and background workers, and PostgreSQL and Redis behind them.",
    "Lately that has meant workflow engines, retrieval (RAG) and MCP integrations. On my own time I build tools like TotumForge and put them online.",
  ],
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS"] },
    { group: "Frontend", items: ["React", "Next.js", "React Flow", "Angular", "Zustand", "TanStack Query", "Tailwind CSS", "Serwist (PWA)", "Docusaurus"] },
    { group: "Backend and queues", items: ["Node.js", "Express", "REST APIs", "Zod", "BullMQ", "Background workers", "Server-Sent Events"] },
    { group: "Databases and AI", items: ["PostgreSQL", "Prisma", "pgvector", "MongoDB", "Redis", "LLMs", "AI agents", "RAG", "MCP"] },
    { group: "Integrations and auth", items: ["OAuth 2.0", "JWT", "Webhooks", "Google Workspace", "Atlassian", "Slack and Teams", "Telegram Bot API"] },
    { group: "Testing and tooling", items: ["Vitest", "Playwright", "Docker Compose", "Git", "GitHub", "pnpm"] },
  ],
} as const;
