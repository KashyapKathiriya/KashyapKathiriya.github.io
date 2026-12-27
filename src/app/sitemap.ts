import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/resume/` },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}/`, images: [`${site.url}/shots/${p.cover.file}-light-2080.webp`] })),
  ];
}
