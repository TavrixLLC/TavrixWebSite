import type { Locale } from "@/config/company";

export const navItems = [
  { key: "home", href: (locale: Locale) => `/${locale}` },
  { key: "about", href: (locale: Locale) => `/${locale}/about` },
  { key: "services", href: (locale: Locale) => `/${locale}/services` },
  { key: "projects", href: (locale: Locale) => `/${locale}/projects` },
  { key: "contact", href: (locale: Locale) => `/${locale}/contact` },
] as const;
