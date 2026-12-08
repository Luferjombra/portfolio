import type { Metadata } from "next";
import { htmlLang, locales, type Locale } from "@/i18n/config";

/** Canonical URL plus hreflang alternates for a path that exists in every locale. */
export function localizedAlternates(locale: Locale, path = ""): Metadata["alternates"] {
  return {
    canonical: `/${locale}${path}`,
    languages: Object.fromEntries([
      ...locales.map((l) => [htmlLang[l], `/${l}${path}`]),
      ["x-default", `/pt${path}`],
    ]),
  };
}
