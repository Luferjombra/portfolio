import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mdx } from "@/components/mdx";
import { locales, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { caseStudySlugs, getCaseStudy } from "@/lib/case-studies";
import { localizedAlternates } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => caseStudySlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getCaseStudy(locale as Locale, slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: localizedAlternates(locale as Locale, `/projects/${slug}`),
    openGraph: { type: "article", title: study.title, description: study.summary, publishedTime: study.publishedAt },
  };
}

export default async function CaseStudy({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  const study = getCaseStudy(locale as Locale, slug);
  if (!study) notFound();
  const t = dictionaries[locale as Locale];

  return (
    <article>
      <p className="mt-8 font-mono text-sm text-neutral-600 dark:text-neutral-400">
        {t.projects.stage} {study.stage}
      </p>
      <h1 className="mt-2 text-3xl font-semibold">{study.title}</h1>
      <p className="mt-3 text-lg text-neutral-700 dark:text-neutral-300">{study.summary}</p>
      {study.tldr.length > 0 && (
        <section aria-label={t.projects.tldr} className="mt-6 grid gap-3 sm:grid-cols-3">
          {study.tldr.map((line) => (
            <p key={line} className="rounded-lg bg-teal-50 p-3 text-sm font-medium text-teal-950 dark:bg-teal-950 dark:text-teal-100">
              {line}
            </p>
          ))}
        </section>
      )}
      <p className="mt-4 flex gap-4 text-sm">
        <a href={study.code} className="text-teal-800 underline dark:text-teal-300">
          {t.projects.code}
        </a>
        {study.video && (
          <a href={study.video} className="text-teal-800 underline dark:text-teal-300">
            {t.projects.video}
          </a>
        )}
      </p>
      <Mdx code={study.body} t={t} />
    </article>
  );
}
