import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { education, jobs } from "@/data/experience";
import { Shot } from "@/components/Shot";
import { Links } from "@/components/Links";
import { Status } from "@/components/Status";
import { Search } from "@/components/Search";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, url: "/", description: site.headline, images: "/og/home.jpg" },
};

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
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
        <div>
          <h1>{site.headline}</h1>
          <p className="lead">{site.intro}</p>
          <div className="actions">
            <a className="button primary" href={`mailto:${site.email}`}>Email me</a>
            <Link className="button" href="/resume/">Résumé</Link>
            <a className="button" href={site.github}>GitHub</a>
            <a className="button" href={site.linkedin}>LinkedIn</a>
          </div>
        </div>
        <Search />
      </section>

      <section id="work" className="wrap block" aria-labelledby="work-title">
        <h2 id="work-title">Projects</h2>
        <p className="section-note">{site.projectsNote}</p>
        {featured.map((p, i) => (
          <article key={p.slug} className={`feature ${i === 0 ? "wide" : ""}`}>
            <Link href={`/projects/${p.slug}/`} className="feature-shot" tabIndex={-1} aria-hidden="true">
              <Shot shot={p.cover} eager={i === 0} caption={false} sizes={i === 0 ? "(max-width: 52rem) calc(100vw - 2.5rem), 41rem" : "(max-width: 52rem) calc(100vw - 2.5rem), 34rem"} />
            </Link>
            <div className="feature-text">
              <Status project={p} />
              <h3><Link href={`/projects/${p.slug}/`}>{p.name}</Link></h3>
              <p className="summary">{p.summary}</p>
              <dl className="facts">
                {p.facts.slice(0, 2).map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
              <Links project={p} details />
            </div>
          </article>
        ))}

        <h3 className="more-title">More projects</h3>
        <ul className="rows">
          {rest.map((p) => (
            <li key={p.slug} className="row">
              <div className="thumb" aria-hidden="true">
                <Shot shot={p.cover} caption={false} sizes="10rem" />
              </div>
              <div className="row-text">
                <h4><Link href={`/projects/${p.slug}/`}>{p.name}</Link></h4>
                <p>{p.summary}</p>
                <p className="row-stack">{p.stack.slice(0, 3).join(" · ")}</p>
              </div>
              <Status project={p} />
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className="wrap block split" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div>
          {jobs.map((job) => (
            <article key={job.id} id={job.id} className="job">
              <h3>{job.company}</h3>
              <p className="role">{job.title} · {job.period} · {job.place}</p>
              {job.points && <ul className="points">{job.points.map((t) => <li key={t}>{t}</li>)}</ul>}
              {job.work?.map((w) => (
                <div key={w.name} className="work-item">
                  <h4>{w.name}</h4>
                  <p className="row-stack">{w.stack.join(" · ")}</p>
                  <ul className="points">{w.points.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </article>
          ))}
          <article className="job">
            <h3>{education.school}</h3>
            <p className="role">{education.degree} · {education.period} · {education.place}</p>
          </article>
        </div>
      </section>

      <section id="skills" className="wrap block split" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <dl className="skills">
          {site.skills.map((s) => (
            <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(", ")}</dd></div>
          ))}
        </dl>
      </section>

      <section id="contact" className="wrap block split" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <div>
          <p>I am glad to talk about a role, a project or something you want built.</p>
          <p className="email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
    </>
  );
}
