import { notFound } from "next/navigation";
import { company, type Locale } from "@/config/company";
import en from "@/messages/en";
import ar from "@/messages/ar";

const dictionaries = { en, ar };

export function isLocale(value: string): value is Locale {
  return company.supportedLocales.includes(value as Locale);
}

export function getDictionary(locale: string) {
  if (!isLocale(locale)) notFound();
  return dictionaries[locale];
}

export function localeDirection(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export function localizePath(pathname: string, locale: Locale) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && isLocale(parts[0])) parts[0] = locale;
  else parts.unshift(locale);
  return `/${parts.join("/")}`;
}
