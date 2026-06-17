import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Locale } from "@/config/company";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] bg-slate-900">
        <Image src={project.coverImage} alt={`${project.title} visual`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          <Badge>{project.status}</Badge>
          {project.featured ? <Badge>Featured</Badge> : null}
        </div>
        <div>
          <p className="text-sm font-semibold text-cyan-700">{project.category}</p>
          <h3 className="mt-1 text-xl font-semibold text-slate-950">{project.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{project.shortDescription}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
              {tech}
            </span>
          ))}
        </div>
        <Link href={`/${locale}/projects/${project.slug}`} className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-semibold text-slate-950 hover:text-cyan-700">
          View project <ExternalLink aria-hidden="true" size={15} />
        </Link>
      </div>
    </article>
  );
}
