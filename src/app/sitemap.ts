import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/resume/", ...projects.map((p) => `/projects/${p.slug}/`)].map((path) => ({ url: `${site.url}${path}` }));
}
