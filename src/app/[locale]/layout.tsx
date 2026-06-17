import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/navigation/header";
import { company, type Locale } from "@/config/company";
import { getDictionary, isLocale, localeDirection } from "@/lib/i18n";
import { SiteJsonLd } from "./seo-jsonld";

export function generateStaticParams() {
  return company.supportedLocales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <div lang={locale} dir={localeDirection(locale as Locale)} className="min-h-screen bg-slate-50 text-slate-950">
      <a href="#main" className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header locale={locale as Locale} dict={dict} />
      <SiteJsonLd />
      <main id="main">{children}</main>
      <Footer locale={locale as Locale} dict={dict} />
    </div>
  );
}
