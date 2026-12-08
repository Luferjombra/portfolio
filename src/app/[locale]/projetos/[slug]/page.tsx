import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjeto, projetos, repoUrl } from "@/content/projetos";
import { locales, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

type Params = Promise<{ locale: Locale; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => projetos.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const projeto = getProjeto(slug);
  return projeto ? { title: projeto.titulo[locale], description: projeto.resumo[locale] } : {};
}

export default async function EstudoDeCaso({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const projeto = getProjeto(slug);
  if (!projeto) notFound();
  const t = dictionaries[locale].projects;

  let Conteudo: React.ComponentType | null = null;
  if (projeto.temEstudo) {
    Conteudo = (await import(`@/content/projetos/${slug}.${locale}.mdx`)).default;
  }

  return (
    <article>
      <p className="mt-8 font-mono text-sm text-neutral-500">
        {t.stage} {projeto.etapa} · {t.status[projeto.status]}
      </p>
      <h1 className="mt-2 text-3xl font-semibold">{projeto.titulo[locale]}</h1>
      <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">{projeto.resumo[locale]}</p>
      <a href={repoUrl} className="mt-4 inline-block text-sm text-teal-700 underline dark:text-teal-400">
        {t.repo}
      </a>
      {Conteudo ? <Conteudo /> : <p className="mt-10 text-neutral-500">{t.soon}</p>}
    </article>
  );
}
