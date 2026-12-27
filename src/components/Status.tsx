import type { Project } from "@/data/projects";

/** Says plainly what a visitor can open. */
export function Status({ project }: { project: Project }) {
  const [label, tone] = project.live ? ["Live", "on"] : project.code ? ["Source on GitHub", ""] : ["Runs locally", ""];
  return <span className={`status-tag ${tone}`}>{label}</span>;
}
