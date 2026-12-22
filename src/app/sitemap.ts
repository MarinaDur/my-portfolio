import type { MetadataRoute } from "next";
import { navLinks, site } from "@/data/site";
import { projects } from "@/data/projects";

/** /sitemap.xml — every page, so search engines find them all. */
export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = projects.flatMap((p) => (p.caseStudy ? [p.caseStudy] : []));
  const paths = [...navLinks.map((link) => link.href), ...caseStudies, "/contact"];

  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    priority: path === "/" ? 1 : 0.8,
  }));
}
