import type { Metadata } from "next";
import { education, jobs } from "@/data/experience";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { PrintButton } from "@/components/PrintButton";

const description = `Résumé of ${site.name}, ${site.role.toLowerCase()} in ${site.place}: experience, projects, skills and education.`;

export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "/resume/" },
  openGraph: { type: "profile", siteName: site.name, title: `Résumé · ${site.name}`, description, url: "/resume/", images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: site.headline }] },
};

const bare = (url: string) => url.replace(/^https:\/\//, "");

export default function Resume() {
  return (
    <article className="wrap resume">
      <div className="actions no-print"><PrintButton /></div>
      <h1>{site.name}</h1>
      <p className="role">{site.role} · {site.place}</p>
      <p className="contact">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        {[site.url, site.github, site.linkedin].map((url) => <a key={url} href={url}>{bare(url)}</a>)}
      </p>

      <h2>Experience</h2>
      {jobs.map((job) => (
        <section key={job.id}>
          <h3>{job.title}, {job.company}</h3>
          <p className="role">{job.period} · {job.place}</p>
          {job.points && <ul className="points">{job.points.map((t) => <li key={t}>{t}</li>)}</ul>}
          {job.work?.map((w) => (
            <div key={w.name}>
              <h4>{w.name} <span>{w.stack.join(", ")}</span></h4>
              <ul className="points">{w.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </section>
      ))}

      <h2>Projects</h2>
      <ul className="points">
        {projects.slice(0, 5).map((p) => (
          <li key={p.slug}>
            <a href={`${site.url}/projects/${p.slug}/`}><strong>{p.name}</strong></a>: {p.summary} <span className="role">({p.stack.slice(0, 4).join(", ")})</span>
          </li>
        ))}
      </ul>

      <h2>Skills</h2>
      {site.skills.map((s) => <p key={s.group} className="skill"><strong>{s.group}:</strong> {s.items.join(", ")}</p>)}

      <h2>Education</h2>
      <h3>{education.degree}</h3>
      <p className="role">{education.school}, {education.place} · {education.period}</p>
    </article>
  );
}
