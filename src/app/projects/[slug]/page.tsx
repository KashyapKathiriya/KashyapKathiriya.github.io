import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Shot } from "@/components/Shot";
import { Links } from "@/components/Links";
import { Status } from "@/components/Status";
import { JsonLd } from "@/components/JsonLd";
import { projectGraph } from "@/data/seo";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const url = `/projects/${slug}/`;
  const images = [{ url: `/og/${slug}.jpg`, width: 1200, height: 630, alt: project.cover.alt }];
  const title = `${project.name}: ${project.tagline}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: site.name, title, description: project.summary, url, images },
    twitter: { card: "summary_large_image", title, description: project.summary, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const previous = projects.at(index - 1)!;
  const next = projects[(index + 1) % projects.length];
  const sizes = "(max-width: 68rem) calc(100vw - 2.5rem), 66rem";
  return (
    <article className="wrap case">
      <JsonLd data={projectGraph(project)} />
      <p><Link href="/#work" className="more"><span aria-hidden="true">←</span> All projects</Link></p>
      <header className="case-head">
        <Status project={project} />
        <h1>{project.name}</h1>
        <p className="lead">{project.summary}</p>
        <ul className="tags" aria-label="Built with">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <Links project={project} />
      </header>
      <Shot shot={project.cover} eager sizes={sizes} />
      <dl className="facts large">
        {project.facts.map((f) => (
          <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
        ))}
      </dl>
      <section className="split block">
        <h2>The problem</h2>
        <p>{project.problem}</p>
      </section>
      <section className="split block">
        <h2>How it fits together</h2>
        <ol className="flow">
          {project.flow.map((step) => (
            <li key={step.name}><strong>{step.name}</strong><span>{step.does}</span></li>
          ))}
        </ol>
      </section>
      <section className="split block">
        <h2>Hard parts</h2>
        <div className="decisions">
          {project.decisions.map((d) => (
            <div key={d.title}><h3>{d.title}</h3><p>{d.text}</p></div>
          ))}
        </div>
      </section>
      <section className="split block">
        <h2>Limits</h2>
        <p>{project.limits}</p>
      </section>
      {project.more && <Shot shot={project.more} sizes={sizes} />}
      <nav className="pager" aria-label="Other projects">
        <Link href={`/projects/${previous.slug}/`}><span>Previous</span>{previous.name}</Link>
        <Link href={`/projects/${next.slug}/`}><span>Next</span>{next.name}</Link>
      </nav>
    </article>
  );
}
