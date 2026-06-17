import { Cta } from "@/components/sections/cta";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/config/company";
import { getDictionary } from "@/lib/i18n";

const values = ["Reliability", "Clarity", "Security", "Scalability", "Practical innovation", "Long-term partnership"];
const industries = ["Technology products", "Business operations", "Field services", "Location-aware services", "Customer platforms", "Internal systems"];

export const metadata = { title: "About Us", description: "Learn about Tavrix LLC, its mission, values, and approach to technology delivery." };

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return (
    <>
      <section className="bg-slate-950 px-4 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Company</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{dict.pages.aboutTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Tavrix LLC is a modern technology company focused on software platforms, geospatial systems, infrastructure, and technical consulting for organizations that need dependable digital foundations.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
        {["Mission", "Vision", "Approach"].map((title, index) => (
          <article key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {index === 0 && "Build practical, secure, and scalable technology that helps businesses operate with more clarity and confidence."}
              {index === 1 && "Become a trusted technology partner for organizations that need long-term digital systems, not short-lived demos."}
              {index === 2 && "Start with business needs, define reliable architecture, design usable interfaces, test thoroughly, and support the system after launch."}
            </p>
          </article>
        ))}
      </section>
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Values and expertise" text="The first version avoids unverified claims about dates, team size, offices, awards, or partnerships." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {values.map((value) => <div key={value} className="rounded-lg border border-slate-200 p-5 font-semibold">{value}</div>)}
          </div>
          <h2 className="mt-14 text-2xl font-semibold">Industries Tavrix can support</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {industries.map((industry) => <span key={industry} className="rounded-md bg-slate-100 px-3 py-2 text-sm">{industry}</span>)}
          </div>
        </div>
      </section>
      <Cta locale={locale} title="Discuss a technology challenge" text="Share your goals and Tavrix LLC can help define a clear, maintainable implementation path." />
    </>
  );
}
