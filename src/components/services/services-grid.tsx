import { ButtonLink } from "@/components/ui/button";
import type { Locale } from "@/config/company";
import { services } from "@/data/services";

export function ServicesGrid({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <article key={service.slug} id={service.slug} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <Icon aria-hidden="true" className="text-cyan-600" />
            <h3 className="mt-4 text-xl font-semibold text-slate-950">{service.name}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{detailed ? service.detailedDescription : service.shortDescription}</p>
            {detailed ? (
              <div className="mt-5 space-y-4 text-sm text-slate-700">
                <Block title="Capabilities" items={service.capabilities} />
                <Block title="Use cases" items={service.useCases} />
                <Block title="Technologies" items={service.technologies} />
              </div>
            ) : null}
            <ButtonLink href={`/${locale}/contact`} variant="ghost" className="mt-4 px-0">
              Discuss this service
            </ButtonLink>
          </article>
        );
      })}
    </div>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold text-slate-950">{title}</h4>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-md bg-slate-100 px-2 py-1 text-xs">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
