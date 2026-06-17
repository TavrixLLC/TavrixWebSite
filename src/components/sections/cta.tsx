import { ButtonLink } from "@/components/ui/button";
import type { Locale } from "@/config/company";

export function Cta({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  return (
    <section className="bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold">{title}</h2>
          <p className="mt-3 max-w-2xl text-slate-300">{text}</p>
        </div>
        <ButtonLink href={`/${locale}/contact`}>Contact Us</ButtonLink>
      </div>
    </section>
  );
}
