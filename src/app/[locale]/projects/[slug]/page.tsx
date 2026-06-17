import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/project-card";
import { Cta } from "@/components/sections/cta";
import { company, type Locale } from "@/config/company";
import { getProjectBySlug, getRelatedProjects, projects } from "@/data/projects";

export function generateStaticParams() {
  return company.supportedLocales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `${company.baseUrl}/${locale}/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.shortDescription, images: [project.coverImage] },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const related = getRelatedProjects(project);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortDescription,
    creator: { "@type": "Organization", name: company.name, url: company.baseUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-slate-950 px-4 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2">
            <Badge>{project.category}</Badge>
            <Badge>{project.status}</Badge>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold md:text-5xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{project.shortDescription}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/7] overflow-hidden rounded-lg border border-slate-200 bg-slate-900 shadow-sm">
          <Image src={project.coverImage} alt={`${project.title} main visual`} fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Project facts</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <Fact label="Category" value={project.category} />
              <Fact label="Status" value={project.status} />
              <Fact label="Year" value={project.year ?? "Editable"} />
              <Fact label="Client" value={project.confidential ? "Client details are confidential." : project.client ?? "Not provided"} />
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => <span key={tech} className="rounded-md bg-slate-100 px-2 py-1 text-xs">{tech}</span>)}
            </div>
          </aside>
          <div className="space-y-10">
            <ContentBlock title="Overview" items={[project.fullDescription]} />
            <ContentBlock title="Problem or business need" items={project.challenges} />
            <ContentBlock title="Solution provided" items={project.solutions} />
            <ContentBlock title="Main features" items={project.features} />
            <ContentBlock title="Results or expected outcomes" items={project.results} />
            <ContentBlock title="Architecture and implementation" items={[`Built around ${project.technologies.join(", ")} with clear boundaries for future expansion.`]} />
            <div>
              <h2 className="text-2xl font-semibold">Gallery</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {project.gallery.map((image) => (
                  <div key={image} className="relative aspect-video overflow-hidden rounded-lg border border-slate-200">
                    <Image src={image} alt={`${project.title} gallery image`} fill sizes="50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.websiteUrl ? <ButtonLink href={project.websiteUrl}>Public link</ButtonLink> : null}
              {project.repositoryUrl ? <ButtonLink href={project.repositoryUrl} variant="secondary">Repository</ButtonLink> : null}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold">Related projects</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {related.map((item) => <ProjectCard key={item.id} project={item} locale={locale} />)}
        </div>
      </section>
      <Cta locale={locale} title="Discuss a similar project" text="Tell Tavrix LLC what you want to build, modernize, or support." />
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-semibold text-slate-950">{label}</dt>
      <dd className="mt-1 text-slate-600">{value}</dd>
    </div>
  );
}

function ContentBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3 text-slate-700">
        {items.map((item) => <li key={item} className="leading-7">{item}</li>)}
      </ul>
    </section>
  );
}
