import { education, jobs } from "./experience.ts";
import { site } from "./site.ts";
import type { Project } from "./projects.ts";

/** schema.org descriptions of the site. Everything here repeats what the pages show. */

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

export const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  jobTitle: site.role,
  url: `${site.url}/`,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  address: { "@type": "PostalAddress", addressLocality: site.locality, addressRegion: site.region, addressCountry: site.country },
  worksFor: { "@type": "Organization", name: jobs[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: site.skills.flatMap((s) => [...s.items]),
};

export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": websiteId, url: `${site.url}/`, name: site.name, inLanguage: "en", publisher: { "@id": personId } },
    { "@type": "ProfilePage", url: `${site.url}/`, isPartOf: { "@id": websiteId }, mainEntity: { "@id": personId } },
    person,
  ],
};

export function projectGraph(project: Project) {
  const url = `${site.url}/projects/${project.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": project.code ? "SoftwareSourceCode" : "CreativeWork",
        "@id": `${url}#project`,
        url,
        name: project.name,
        description: project.summary,
        image: `${site.url}/og/${project.slug}.jpg`,
        dateCreated: String(project.year),
        keywords: project.stack.join(", "),
        ...(project.code && { codeRepository: project.code }),
        ...(project.live && { sameAs: [project.live] }),
        author: { "@type": "Person", "@id": personId, name: site.name, url: `${site.url}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: project.name, item: url },
        ],
      },
    ],
  };
}
