import { ContactForm } from "@/components/forms/contact-form";
import { company, type Locale } from "@/config/company";
import { getDictionary } from "@/lib/i18n";

export const metadata = { title: "Contact Us", description: "Contact Tavrix LLC to discuss a software, platform, mapping, consulting, or support project." };

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return (
    <>
      <section className="bg-slate-950 px-4 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Start a conversation</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{dict.pages.contactTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Share your project goals, service needs, or technical challenge. Do not include passwords, API keys, or other secrets.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Contact information</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div><dt className="font-semibold">Email</dt><dd className="mt-1 text-slate-600">{company.email}</dd></div>
            <div><dt className="font-semibold">Phone</dt><dd className="mt-1 text-slate-600">{company.phone}</dd></div>
            <div><dt className="font-semibold">Address</dt><dd className="mt-1 text-slate-600">{company.address}</dd></div>
            <div><dt className="font-semibold">Working hours</dt><dd className="mt-1 text-slate-600">{company.workingHours}</dd></div>
          </dl>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
