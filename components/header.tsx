"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { labels, locales, tr, type Locale } from "@/lib/content";

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const root = `/${locale}`;
  const suffix = pathname.slice(root.length);
  return <>
    <a className="skip" href="#main">{tr(locale, labels.skip)}</a>
    <header className="site-header">
      <Link className="wordmark" href={root} aria-label={`LV. · Larry Vargas · ${tr(locale, labels.home)}`}>LV<span>.</span></Link>
      <nav aria-label={tr(locale, ["Navegación principal", "Main navigation"])}>
        <Link href={root} aria-current={pathname === root ? "page" : undefined}>{tr(locale, labels.home)}</Link>
        <Link href={`${root}/projects`}>{tr(locale, labels.work)}</Link>
        <Link href={`${root}/about`}>{tr(locale, labels.about)}</Link>
        <Link href={`${root}/contact`}>{tr(locale, labels.contact)} <ArrowUpRight size={13} aria-hidden="true" /></Link>
      </nav>
      <div className="languages" aria-label={tr(locale, ["Idioma", "Language"])}>
        {locales.map(value => <Link key={value} href={`/${value}${suffix}`} lang={value} hrefLang={value} aria-current={value === locale ? "true" : undefined} aria-label={value === "es" ? "ES · Español" : "EN · English"}>{value.toUpperCase()}</Link>)}
      </div>
    </header>
  </>;
}
