import type { MetadataRoute } from "next";
import { company } from "@/config/company";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/about", "/services", "/projects", "/contact", "/privacy", "/terms"];
  const pages = company.supportedLocales.flatMap((locale) =>
    staticPaths.map((path) => ({ url: `${company.baseUrl}/${locale}${path}`, lastModified: new Date() })),
  );
  const projectPages = company.supportedLocales.flatMap((locale) =>
    projects.map((project) => ({ url: `${company.baseUrl}/${locale}/projects/${project.slug}`, lastModified: new Date() })),
  );
  return [...pages, ...projectPages];
}
