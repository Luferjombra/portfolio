import Link from "next/link";
import { projetos } from "@/content/projetos";
import { ProjetoCard } from "@/components/projeto-card";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionaries[locale].home;
  const destaque = [...projetos].sort((a, b) => rank(a.status) - rank(b.status)).slice(0, 3);

  return (
    <>
      <section className="py-16">
        <p className="text-sm font-medium uppercase tracking-widest text-teal-600">{t.kicker}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{t.title}</h1>
        <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{t.lead}</p>
        <div className="mt-8 flex gap-4">
          <Link href={`/${locale}/projetos`} className="rounded-lg bg-teal-700 px-4 py-2 text-white">
            {t.ctaProjects}
          </Link>
          <Link href={`/${locale}/sobre`} className="rounded-lg border px-4 py-2">
            {t.ctaAbout}
          </Link>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold">{t.featured}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {destaque.map((p) => (
            <ProjetoCard key={p.slug} projeto={p} locale={locale} />
          ))}
        </div>
      </section>
    </>
  );
}

function rank(s: string) {
  return s === "done" ? 0 : s === "doing" ? 1 : 2;
}
