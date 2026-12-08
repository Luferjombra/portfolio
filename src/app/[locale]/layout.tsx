import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { SiteNav } from "@/components/site-nav";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localizedAlternates } from "@/lib/metadata";
import { siteUrl } from "@/lib/site";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dictionaries[locale].meta;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.title, template: `%s · ${t.title}` },
    description: t.description,
    alternates: localizedAlternates(locale),
    openGraph: { type: "website", locale: htmlLang[locale], title: t.title, description: t.description },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return (
    <html lang={htmlLang[locale]} className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">
          {t.nav.skip}
        </a>
        <header className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <Link href={`/${locale}`} className="font-semibold">
            Farol<span className="text-teal-700 dark:text-teal-400">.</span>
          </Link>
          <SiteNav locale={locale} t={t.nav} />
        </header>
        <main id="main" className="mx-auto max-w-3xl px-6 pb-24">
          {children}
        </main>
        <footer className="mx-auto max-w-3xl px-6 pb-10 text-xs text-neutral-600 dark:text-neutral-400">{t.footer}</footer>
      </body>
    </html>
  );
}
