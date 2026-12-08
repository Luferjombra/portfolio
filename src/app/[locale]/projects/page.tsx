import type { Metadata } from "next";
import { StageList } from "@/components/stage-list";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localizedAlternates } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return { title: dictionaries[locale].projects.title, alternates: localizedAlternates(locale, "/projects") };
}

export default async function Projects({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].projects;
  return (
    <>
      <h1 className="mt-8 text-3xl font-semibold">{t.title}</h1>
      <p className="mt-3 mb-8 text-neutral-700 dark:text-neutral-300">{t.lead}</p>
      <h2 className="mb-4 text-xl font-semibold">{t.roadmap}</h2>
      <StageList locale={locale} t={t} />
    </>
  );
}
