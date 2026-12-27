export type Job = {
  /** Used for links to the entry. */
  id: string;
  company: string;
  title: string;
  period: string;
  place: string;
  points?: string[];
  work?: { name: string; stack: string[]; points: string[] }[];
};

export const jobs: Job[] = [
  {
    id: "empiric",
    company: "Empiric Infotech LLP",
    title: "Full Stack Developer",
    period: "Apr 2026 – Present",
    place: "Surat, Gujarat",
    work: [
      {
        name: "TaskFlow AI",
        stack: ["TypeScript", "Next.js", "React Flow", "Express", "BullMQ", "PostgreSQL", "Redis", "MCP"],
        points: [
          "Engineered an async workflow engine with versioned graphs, human review steps, branching, loops and step-level retries.",
          "Built retrieval over document collections with pgvector, tool-calling AI agents, and MCP servers with OAuth 2.0.",
          "Added live run tracing over Server-Sent Events, and Vitest and Playwright checks in CI.",
        ],
      },
      {
        name: "RotationCal",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Serwist (PWA)"],
        points: [
          "Engineered one scheduling engine behind 20 shift, custody and team rota tools, with public holidays for four countries.",
          "Built offline use, printable PDFs, calendar and CSV export, and shareable links.",
        ],
      },
      {
        name: "Internal developer toolkit",
        stack: ["React", "Next.js", "Docusaurus"],
        points: ["Wrote an interactive documentation site for 44 UI components, 17 React hooks and 30 patterns, with live sandboxes."],
      },
    ],
  },
  {
    id: "optimumbrew",
    company: "OptimumBrew Technology LLP",
    title: "Frontend Developer Intern",
    period: "Sep 2025 – Dec 2025",
    place: "Surat, Gujarat",
    points: ["Built an authenticated Angular admin panel for managing user records, backed by REST APIs, for desktop and phone."],
  },
];

export const education = {
  school: "Uka Tarsadia University",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2022 – 2026",
  place: "Tarsadi, Gujarat",
};
