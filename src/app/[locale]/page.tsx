import Link from "next/link";
import { StageList } from "@/components/stage-list";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { caseStudiesFor } from "@/lib/case-studies";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale];
  const studies = caseStudiesFor(locale);

  return (
    <>
      <section className="py-16">
        <p className="text-sm font-medium uppercase tracking-widest text-teal-800 dark:text-teal-300">{t.home.kicker}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{t.home.title}</h1>
        <p className="mt-5 text-lg leading-8 text-neutral-700 dark:text-neutral-300">{t.home.lead}</p>
        <div className="mt-8 flex gap-4">
          <Link href={`/${locale}/projects`} className="rounded-lg bg-teal-800 px-4 py-2 text-white">
            {t.home.ctaProjects}
          </Link>
          <Link href={`/${locale}/about`} className="rounded-lg border px-4 py-2">
            {t.home.ctaAbout}
          </Link>
        </div>
      </section>
      {studies.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-semibold">{t.home.latest}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {studies.map((s) => (
              <li key={s.slug}>
                <Link href={`/${locale}/projects/${s.slug}`} className="block h-full rounded-xl border border-neutral-200 p-5 hover:border-teal-700 dark:border-neutral-800">
                  <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400">
                    {t.projects.stage} {s.stage}
                  </p>
                  <h3 className="mt-1 font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <h2 className="mb-4 text-xl font-semibold">{t.projects.roadmap}</h2>
        <StageList locale={locale} t={t.projects} />
      </section>
    </>
  );
}
