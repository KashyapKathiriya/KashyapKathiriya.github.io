import type { Project } from "@/data/projects";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.live && (
        <a className="button primary" href={project.live}>
          Open {project.name} <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.code && (
        <a className="button" href={project.code} aria-label={`${project.name} source code`}>
          Source code
        </a>
      )}
    </>
  );
}
