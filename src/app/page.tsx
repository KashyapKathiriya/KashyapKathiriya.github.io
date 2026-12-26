import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { education, jobs } from "@/data/experience";
import { Shot } from "@/components/Shot";
import { ProjectLinks } from "@/components/ProjectLinks";
import { CopyEmail } from "@/components/CopyEmail";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const host = (url: string) => new URL(url).host;

export default function Home() {
  const live = projects.filter((p) => p.live);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />

      <section className="wrap hero">
        <p className="eyebrow">{site.name}</p>
        <h1>{site.headline}</h1>
        <p className="lead">{site.intro}</p>
        <div className="actions">
          <a className="button primary" href="#work">See my projects</a>
          <a className="button" href={site.github}>GitHub</a>
          <a className="button" href={site.linkedin}>LinkedIn</a>
        </div>
        {live.length > 0 && (
          <ul className="deployed" aria-label="Live sites">
            {live.map((p) => (
              <li key={p.slug}>
                <a href={p.live}>
                  <span className="dot" aria-hidden="true" />
                  {host(p.live!)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="work" className="wrap block" aria-labelledby="work-title">
        <h2 id="work-title">Projects</h2>
        {projects.map((p, i) => (
          <article key={p.slug} className="project">
            <div className="project-head">
              <h3><Link href={`/projects/${p.slug}`}>{p.name}</Link></h3>
              <span className="year">{p.year}</span>
            </div>
            <p className="lead">{p.summary}</p>
            {p.cover && <Shot shot={p.cover} address={p.live && host(p.live)} priority={i === 0} />}
            {p.facts && (
              <dl className="facts">
                {p.facts.map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
            )}
            <ul className="tags" aria-label="Built with">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="actions">
              <ProjectLinks project={p} />
              <Link className="more" href={`/projects/${p.slug}`}>How {p.name} is built <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </section>

      <section id="experience" className="wrap block" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        {jobs.map((job) => (
          <article key={job.company} className="split job">
            <p className="when">{job.period}</p>
            <div>
              <h3>{job.company}</h3>
              <p className="role">{job.title} · {job.place}</p>
              {job.points && <ul className="points">{job.points.map((t) => <li key={t}>{t}</li>)}</ul>}
              {job.work?.map((w) => (
                <div key={w.name} className="work-item">
                  <h4>{w.name}</h4>
                  <ul className="tags" aria-label={`${w.name} was built with`}>{w.stack.map((x) => <li key={x}>{x}</li>)}</ul>
                  <ul className="points">{w.points.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </article>
        ))}
        <article className="split job">
          <p className="when">{education.period}</p>
          <div>
            <h3>{education.school}</h3>
            <p className="role">{education.degree} · {education.place}</p>
          </div>
        </article>
      </section>

      <section id="about" className="wrap block split" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <div>
          {site.about.map((t) => <p key={t}>{t}</p>)}
          <dl className="skills">
            {site.skills.map((s) => (
              <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(", ")}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="wrap block split" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <div>
          <p>Questions about a project, or something you want built? Send me an email.</p>
          <p className="email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <div className="actions">
            <a className="button primary" href={`mailto:${site.email}`}>Write an email</a>
            <CopyEmail email={site.email} />
          </div>
        </div>
      </section>
    </>
  );
}
