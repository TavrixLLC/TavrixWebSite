import { Cta } from "@/components/sections/cta";
import { ServicesGrid } from "@/components/services/services-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/config/company";
import { getDictionary } from "@/lib/i18n";

export const metadata = { title: "Services", description: "Tavrix LLC services for software, platforms, APIs, cloud, mapping, UI/UX, consulting, and support." };

export default async function ServicesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return (
    <>
      <section className="bg-slate-950 px-4 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Capabilities</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{dict.pages.servicesTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">A practical service catalog for designing, building, deploying, integrating, and supporting modern digital systems.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading title="What Tavrix LLC can build" text="Service content is generated from a typed central data file for easy expansion." />
        <div className="mt-10"><ServicesGrid locale={locale} detailed /></div>
      </section>
      <Cta locale={locale} title="Need a technical partner?" text="Use the contact form to describe your project, platform, or support need." />
    </>
  );
}
