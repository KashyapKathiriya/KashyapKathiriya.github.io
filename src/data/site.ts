/** Everything about you lives here. Projects are in ./projects.ts, jobs in ./experience.ts. */
export const site = {
  name: "Kashyap Kathiriya",
  role: "Full Stack Developer",
  place: "Surat, Gujarat, India",
  locality: "Surat",
  region: "Gujarat",
  country: "IN",
  /** Search result snippet for the home page. Keep it under 160 characters. */
  description:
    "Kashyap Kathiriya, full stack developer in Surat, India. TypeScript, Next.js, Node.js and PostgreSQL projects, work experience and résumé.",
  headline: "Full stack developer building workflow engines, search and developer tools.",
  intro:
    "I work at Empiric Infotech in Surat with TypeScript, Next.js, Node.js and PostgreSQL. On my own time I build the projects below.",
  /** Shown under the Projects heading. */
  projectsNote: "I build these with Claude Code, in small modules with tests. Projects without a live link are not deployed yet.",
  email: "kashyap16126@gmail.com",
  github: "https://github.com/KashyapKathiriya",
  linkedin: "https://linkedin.com/in/kashyap-kathiriya-dev",
  /** Change this if the site moves to another domain. */
  url: "https://kashyapkathiriya.github.io",
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS"] },
    { group: "Frontend", items: ["React", "Next.js", "React Flow", "Angular", "Tailwind CSS", "Zustand", "TanStack Query"] },
    { group: "Backend", items: ["Node.js", "Express", "BullMQ", "Zod", "REST APIs", "Server-Sent Events", "OAuth 2.0", "JWT"] },
    { group: "Data and AI", items: ["PostgreSQL", "Prisma", "pgvector", "Redis", "MongoDB", "RAG", "MCP", "AI agents"] },
    { group: "Tooling", items: ["Vitest", "Playwright", "Docker Compose", "Git", "pnpm"] },
  ],
} as const;
