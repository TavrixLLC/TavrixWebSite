import Link from "next/link";
import { company, type Locale } from "@/config/company";
import { navItems } from "@/data/navigation";
import { services } from "@/data/services";

type Dict = typeof import("@/messages/en").default;

export function Footer({ locale, dict }: { locale: Locale; dict: Dict }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <p className="text-lg font-bold text-white">{company.name}</p>
          <p className="mt-3 text-sm leading-6 text-slate-400">Software, platforms, mapping systems, infrastructure, and technology consulting.</p>
          <p className="mt-4 text-sm text-slate-300">{company.email}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Quick links</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link className="hover:text-cyan-200" href={item.href(locale)}>
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Services</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link className="hover:text-cyan-200" href={`/${locale}/services#${service.slug}`}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="hover:text-cyan-200" href={`/${locale}/privacy`}>
                {dict.pages.privacyTitle}
              </Link>
            </li>
            <li>
              <Link className="hover:text-cyan-200" href={`/${locale}/terms`}>
                {dict.pages.termsTitle}
              </Link>
            </li>
            <li>Social links: placeholders pending official URLs.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-slate-400">
        © {year} {company.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
