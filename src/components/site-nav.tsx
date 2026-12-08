"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function SiteNav({ locale, t }: { locale: Locale; t: Dictionary["nav"] }) {
  const pathname = usePathname();
  const other: Locale = locale === "pt" ? "en" : "pt";
  // Keep the current page when switching language.
  const switchHref = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${other}`);
  const links = [
    { href: `/${locale}/projects`, label: t.projects },
    { href: `/${locale}/metrics`, label: t.metrics },
    { href: `/${locale}/about`, label: t.about },
  ];

  return (
    <nav aria-label={t.label} className="flex items-center gap-5 text-sm">
      {links.map((l) => {
        const current = pathname === l.href || pathname.startsWith(`${l.href}/`);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={current ? "page" : undefined}
            className={current ? "font-semibold underline underline-offset-4" : "hover:underline"}
          >
            {l.label}
          </Link>
        );
      })}
      <Link
        href={switchHref}
        hrefLang={other === "pt" ? "pt-BR" : "en"}
        lang={other === "pt" ? "pt-BR" : "en"}
        aria-label={t.switchTo}
        className="rounded border px-2 py-0.5 uppercase text-neutral-600 dark:text-neutral-300"
      >
        {other}
      </Link>
    </nav>
  );
}
