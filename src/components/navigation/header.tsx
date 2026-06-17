"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { company, type Locale } from "@/config/company";
import { navItems } from "@/data/navigation";
import { LanguageSwitcher } from "./language-switcher";

type Dict = typeof import("@/messages/en").default;

export function Header({ locale, dict }: { locale: Locale; dict: Dict }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = navItems.map((item) => ({ ...item, label: dict.nav[item.key] }));

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 border-b transition",
        scrolled ? "border-slate-200 bg-slate-950/95 shadow-lg backdrop-blur" : "border-white/10 bg-slate-950",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary">
        <Link href={`/${locale}`} className="focus-ring rounded-md text-lg font-bold text-white">
          {company.name}
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((item) => {
            const href = item.href(locale);
            const active = pathname === href || (href !== `/${locale}` && pathname.startsWith(href));
            return (
              <Link
                key={item.key}
                href={href}
                className={clsx(
                  "focus-ring rounded-md px-3 py-2 text-sm font-medium transition",
                  active ? "bg-white/10 text-cyan-200" : "text-slate-200 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <LanguageSwitcher />
          <Link href={`/${locale}/contact`} className="focus-ring ms-2 rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300">
            {dict.nav.start}
          </Link>
        </div>
        <button type="button" className="focus-ring inline-flex rounded-md p-2 text-white lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={dict.nav.menu}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-white/10 bg-slate-950 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((item) => (
              <Link key={item.key} href={item.href(locale)} onClick={() => setOpen(false)} className="focus-ring rounded-md px-3 py-3 text-sm font-medium text-slate-100 hover:bg-white/10">
                {item.label}
              </Link>
            ))}
            <div className="px-3 py-2">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
