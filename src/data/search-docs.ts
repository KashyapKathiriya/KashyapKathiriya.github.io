import type { Doc } from "@/engine/index.ts";
import { jobs } from "./experience.ts";
import { projects } from "./projects.ts";

/** What the home page search shows for a hit. */
export type Entry = { name: string; kind: string; href: string; stack: readonly string[] };

export const entries: Record<string, Entry> = {};
export const docs: Doc[] = [];

for (const p of projects) {
  entries[p.slug] = { name: p.name, kind: "Project", href: `/projects/${p.slug}/`, stack: p.stack };
  docs.push({
    id: p.slug,
    fields: { name: p.name, stack: p.stack, text: [p.summary, ...p.decisions.map((d) => d.text), ...p.flow.map((f) => `${f.name}: ${f.does}`), p.problem] },
  });
}
for (const job of jobs) {
  for (const w of job.work ?? [{ name: job.title, stack: [], points: job.points ?? [] }]) {
    const id = `${job.id}/${w.name}`;
    entries[id] = { name: w.name, kind: job.company.replace(/ LLP$/, ""), href: `/#${job.id}`, stack: w.stack };
    docs.push({ id, fields: { name: w.name, stack: w.stack, text: w.points } });
  }
}
