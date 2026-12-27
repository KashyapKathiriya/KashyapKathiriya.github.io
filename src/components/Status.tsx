import type { Project } from "@/data/projects";

/** Says plainly what a visitor can open. */
export function Status({ project }: { project: Project }) {
  if (!project.live && !project.code) return null;
  const [label, tone] = project.live ? ["Live", "on"] : ["Source on GitHub", ""];
  return <span className={`status-tag ${tone}`}>{label}</span>;
}
