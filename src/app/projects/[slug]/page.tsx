import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Shot } from "@/components/Shot";
import { ProjectLinks } from "@/components/ProjectLinks";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await find(params);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await find(params);
  if (!project) notFound();
  return (
    <article className="wrap case">
      <p><Link href="/#work" className="more"><span aria-hidden="true">←</span> All projects</Link></p>
      <h1>{project.name}</h1>
      <p className="lead">{project.summary}</p>
      <div className="actions"><ProjectLinks project={project} /></div>
      {project.cover && <Shot shot={project.cover} address={project.live && new URL(project.live).host} priority />}
      {project.sections.map((s) => (
        <section key={s.title} className="split block">
          <h2>{s.title}</h2>
          <div>
            {s.body && <p>{s.body}</p>}
            {s.points && <ul className="points">{s.points.map((t) => <li key={t}>{t}</li>)}</ul>}
          </div>
        </section>
      ))}
      <section className="split block">
        <h2>Built with</h2>
        <ul className="tags">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
      {project.shots?.map((shot) => <Shot key={shot.alt} shot={shot} />)}
    </article>
  );
}
