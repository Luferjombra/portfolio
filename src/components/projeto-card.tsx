import Link from "next/link";
import type { Projeto } from "@/content/projetos";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

const cores = {
  done: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
  doing: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  planned: "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400",
};

export function ProjetoCard({ projeto, locale }: { projeto: Projeto; locale: Locale }) {
  const t = dictionaries[locale].projects;
  return (
    <Link
      href={`/${locale}/projetos/${projeto.slug}`}
      className="block rounded-xl border border-neutral-200 p-5 transition hover:border-teal-500 dark:border-neutral-800"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono text-neutral-500">
          {t.stage} {projeto.etapa}
        </span>
        <span className={`rounded-full px-2 py-0.5 ${cores[projeto.status]}`}>{t.status[projeto.status]}</span>
      </div>
      <h3 className="mt-2 font-semibold">{projeto.titulo[locale]}</h3>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{projeto.resumo[locale]}</p>
      {projeto.metrica && (
        <p className="mt-3 text-sm">
          <span className="text-neutral-500">{t.metric}: </span>
          {projeto.metrica[locale]}
        </p>
      )}
    </Link>
  );
}
