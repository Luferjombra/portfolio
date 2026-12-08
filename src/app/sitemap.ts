import type { MetadataRoute } from "next";
import { htmlLang, locales } from "@/i18n/config";
import { caseStudySlugs } from "@/lib/case-studies";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", "/metrics", "/about", ...caseStudySlugs.map((s) => `/projects/${s}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${siteUrl}/${l}${path}`])),
      },
    })),
  );
}
