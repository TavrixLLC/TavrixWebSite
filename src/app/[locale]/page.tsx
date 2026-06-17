import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { ServicesGrid } from "@/components/services/services-grid";
import { Cta } from "@/components/sections/cta";
import type { Locale } from "@/config/company";
import { projects } from "@/data/projects";
import { getDictionary } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const featured = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Tavrix LLC</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-normal md:text-6xl">{dict.home.headline}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{dict.home.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/${locale}/services`}>{dict.home.primary}</ButtonLink>
              <ButtonLink href={`/${locale}/projects`} variant="secondary">{dict.home.secondary}</ButtonLink>
              <ButtonLink href={`/${locale}/contact`} variant="ghost" className="text-white hover:text-cyan-200">{dict.common.contactUs}</ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-slate-900 shadow-2xl">
            <Image src="/images/technology-platform.png" alt="Abstract software, mapping, and infrastructure visual" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl font-semibold text-slate-950">{dict.home.aboutTitle}</h2>
          <div>
            <p className="text-lg leading-8 text-slate-600">{dict.home.about}</p>
            <ButtonLink href={`/${locale}/about`} variant="ghost" className="mt-4 px-0">{dict.common.learnMore}</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Services" text="Core capabilities for software, platforms, integrations, mapping, cloud, and ongoing support." />
          <div className="mt-10"><ServicesGrid locale={locale} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title={dict.pages.projectsTitle} text="A professional showcase of completed, ongoing, and upcoming work. Sample records are clearly editable placeholders." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => <ProjectCard key={project.id} project={project} locale={locale} />)}
        </div>
        <div className="mt-8 text-center"><ButtonLink href={`/${locale}/projects`}>{dict.common.viewProjects}</ButtonLink></div>
      </section>

      <Cta locale={locale} title={dict.home.ctaTitle} text={dict.home.ctaText} />
    </>
  );
}
