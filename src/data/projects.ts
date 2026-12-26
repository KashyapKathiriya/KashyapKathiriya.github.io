import type { StaticImageData } from "next/image";
import totumHomeDark from "@/images/totumforge/home-dark.webp";
import totumHomeLight from "@/images/totumforge/home-light.webp";
import totumJson from "@/images/totumforge/json-dark.webp";
import totumTools from "@/images/totumforge/tools-dark.webp";

export type Shot = { src: StaticImageData; dark?: StaticImageData; alt: string; caption?: string };

export type Project = {
  /** Used in the address: /projects/<slug> */
  slug: string;
  name: string;
  year: number;
  /** One sentence, shown on the home page. */
  summary: string;
  stack: string[];
  /** Deployed address. Leave out until the site is really live. */
  live?: string;
  /** Public repository. Leave out if it is private. */
  code?: string;
  /** true hides the project everywhere on the site. */
  draft?: boolean;
  cover?: Shot;
  /** Short facts shown as large figures. Only ones you can back up. */
  facts?: { value: string; label: string }[];
  sections: { title: string; body?: string; points?: string[] }[];
  shots?: Shot[];
};

/** To add a site: copy one entry, put its screenshots in src/images/<slug>/. Order here is order on the page. */
const all: Project[] = [
  {
    slug: "totumforge",
    name: "TotumForge",
    year: 2026,
    summary:
      "274 tools for code, text, PDFs and images that run in your browser, without uploading your files.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web Workers", "WebGL"],
    live: "https://totumforge-app.vercel.app",
    code: "https://github.com/KashyapKathiriya/totumforge-app",
    cover: {
      src: totumHomeLight,
      dark: totumHomeDark,
      alt: "TotumForge home page with the JSON formatter running on an example",
    },
    facts: [
      { value: "274", label: "tools" },
      { value: "12", label: "categories" },
      { value: "0", label: "files uploaded" },
    ],
    sections: [
      {
        title: "The problem",
        body: "Small jobs like formatting JSON or merging two PDFs usually send you to a different website each time, and many of them want your file on their server. TotumForge puts those jobs in one place and does the work on your device.",
      },
      {
        title: "What it does",
        points: [
          "Developer, text, data, PDF, image, color, security, file, calculator, media, everyday and AI tools",
          "Pipelines, run history and custom tools to chain and reuse work",
          "Works offline for pages you have already opened",
          "A home page you can rearrange, with light, dark and several looks",
          "Optional AI chat, summarize and translate with a model you connect, only after you agree",
        ],
      },
      {
        title: "How it is built",
        body: "The code is split into layers that ESLint keeps apart. The engine holds the tools, has no React or DOM, and runs in a web worker. A small bridge lists, runs and cancels them. The visual layer draws each tool page from the tool's declaration.",
        points: [
          "A new tool is a folder with its declaration, a run function and samples. It needs no interface code",
          "The samples double as the tests",
          "Security headers stop the pages from sending data to another site",
        ],
      },
    ],
    shots: [
      { src: totumJson, alt: "TotumForge JSON formatter page", caption: "A tool page" },
      { src: totumTools, alt: "TotumForge list of all tools by category", caption: "All tools" },
    ],
  },
  {
    // Built but not deployed. Add `live`, screenshots, then delete `draft`.
    draft: true,
    slug: "hookscope",
    name: "Hookscope",
    year: 2026,
    summary: "Capture, inspect and replay webhooks from a private URL.",
    stack: ["Next.js", "TypeScript", "Postgres", "Vitest"],
    sections: [
      {
        title: "What it does",
        points: [
          "Live request log with header and body inspection",
          "Replay with an edited method, headers or body",
          "GitHub, Stripe and Shopify signature verification",
          "Automatic forwarding with retries and exponential backoff",
        ],
      },
    ],
  },
];

export const projects = all.filter((p) => !p.draft);
