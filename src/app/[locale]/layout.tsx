import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Geist } from "next/font/google";
import "../globals.css";
import { isLocale, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Portfólio · Engenharia de IA", template: "%s · Engenharia de IA" },
  description: "Projetos de engenharia de IA construídos como camadas do Farol, um copiloto de carreira.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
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
  const t = dictionaries[locale];
  const other = locale === "pt" ? "en" : "pt";

  return (
    <html lang={locale === "pt" ? "pt-BR" : "en"}>
      <body className={`${geist.className} antialiased`}>
        <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
          <Link href={`/${locale}`} className="font-semibold">
            Farol<span className="text-teal-600">.</span>
          </Link>
          <nav className="flex gap-5 text-sm">
            <Link href={`/${locale}/projetos`}>{t.nav.projects}</Link>
            <Link href={`/${locale}/metricas`}>{t.nav.metrics}</Link>
            <Link href={`/${locale}/sobre`}>{t.nav.about}</Link>
            <Link href={`/${other}`} className="uppercase text-neutral-500">
              {other}
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-3xl px-6 pb-24">{children}</main>
        <footer className="mx-auto max-w-3xl px-6 pb-10 text-xs text-neutral-500">{t.footer}</footer>
      </body>
    </html>
  );
}
