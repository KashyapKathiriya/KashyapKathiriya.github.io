import Link from "next/link";
import type { Project } from "@/data/projects";

export function Links({ project, details }: { project: Project; details?: boolean }) {
  return (
    <div className="actions">
      {project.live && (
        <a className="button primary" href={project.live}>
          Open {project.name} <span aria-hidden="true">↗</span>
        </a>
      )}
      {details && (
        <Link className="button" href={`/projects/${project.slug}/`} aria-label={`How it works: ${project.name}`}>
          How it works
        </Link>
      )}
      {project.code && (
        <a className="button" href={project.code} aria-label={`${project.name} source code`}>
          Source code
        </a>
      )}
    </div>
  );
}
