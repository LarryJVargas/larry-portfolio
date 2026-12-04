import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { notFound } from "next/navigation";
import { Footer } from "@/components/shared";
import { Header } from "@/components/header";
import { isLocale, locales, profile, tr } from "@/lib/content";
import "../globals.css";

type Props = { params: Promise<{ locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return {
    title: { default: "Larry Vargas | Development & QA", template: "%s | Larry Vargas" },
    description: tr(locale, profile.about),
  };
}

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} className={`${GeistSans.variable} ${GeistMono.variable}`}><body>
    <div className="shell"><Header locale={locale} /><main id="main" tabIndex={-1}>{children}</main><Footer /></div>
  </body></html>;
}
