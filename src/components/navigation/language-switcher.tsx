"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { company, type Locale } from "@/config/company";
import { localizePath } from "@/lib/i18n";

export function LanguageSwitcher() {
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-1 rounded-md border border-white/15 bg-white/5 p-1">
      <Languages aria-hidden="true" size={16} className="text-cyan-200" />
      {company.supportedLocales.map((locale) => (
        <Link
          key={locale}
          href={localizePath(pathname, locale as Locale)}
          className="focus-ring rounded px-2 py-1 text-xs font-semibold uppercase text-white hover:bg-white/10"
        >
          {locale}
        </Link>
      ))}
    </div>
  );
}
