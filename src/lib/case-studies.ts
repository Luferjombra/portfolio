import { allCaseStudies } from "content-collections";
import { locales, type Locale } from "@/i18n/config";

// Fail the build if a case study exists in one language only.
const slugs = [...new Set(allCaseStudies.map((c) => c.slug))];
for (const slug of slugs) {
  for (const locale of locales) {
    if (!allCaseStudies.some((c) => c.slug === slug && c.locale === locale)) {
      throw new Error(`Case study "${slug}" is missing content/case-studies/${slug}.${locale}.mdx`);
    }
  }
}

export const caseStudySlugs = slugs;

export function caseStudiesFor(locale: Locale) {
  return allCaseStudies
    .filter((c) => c.locale === locale)
    .sort((a, b) => a.stage.localeCompare(b.stage));
}

export function getCaseStudy(locale: Locale, slug: string) {
  return allCaseStudies.find((c) => c.locale === locale && c.slug === slug);
}

export function caseStudyForStage(locale: Locale, stage: string) {
  return allCaseStudies.find((c) => c.locale === locale && c.stage === stage);
}
