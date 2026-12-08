"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default function NotFound() {
  const params = useParams<{ locale: string }>();
  const locale = isLocale(params.locale) ? params.locale : "pt";
  const t = dictionaries[locale].notFound;
  return (
    <section className="py-16">
      <h1 className="text-3xl font-semibold">{t.title}</h1>
      <Link href={`/${locale}`} className="mt-6 inline-block underline">
        {t.back}
      </Link>
    </section>
  );
}
