import { Cta } from "@/components/sections/cta";
import { ProjectFilters } from "@/components/projects/project-filters";
import type { Locale } from "@/config/company";
import { getDictionary } from "@/lib/i18n";

export const metadata = {
  title: "Our Projects",
  description: "Explore Tavrix LLC sample project showcase entries for platforms, mapping systems, mobile apps, and business software.",
};

export default async function ProjectsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return (
    <>
      <section className="bg-slate-950 px-4 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Portfolio</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{dict.pages.projectsTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            A dedicated showcase for completed, ongoing, and upcoming Tavrix LLC work. Current entries are professional sample records and should be replaced with verified project information.
          </p>
        </div>
      </section>
      <ProjectFilters locale={locale} />
      <Cta locale={locale} title="Ready to add your project to this list?" text="Start with a short conversation about the result you need and the constraints around it." />
    </>
  );
}
