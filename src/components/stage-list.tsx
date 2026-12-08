import Link from "next/link";
import { caseStudyForStage } from "@/lib/case-studies";
import { stages } from "@/lib/stages";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function StageList({ locale, t }: { locale: Locale; t: Dictionary["projects"] }) {
  return (
    <ol className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
      {stages.map((s) => {
        const study = caseStudyForStage(locale, s.stage);
        const status = study && !s.inProgress ? "published" : s.inProgress ? "inProgress" : "planned";
        return (
          <li key={s.stage} className="flex items-center justify-between gap-4 px-4 py-3">
            <span>
              <span className="mr-3 font-mono text-sm text-neutral-600 dark:text-neutral-400">{s.stage}</span>
              {study ? (
                <Link href={`/${locale}/projects/${study.slug}`} className="underline">
                  {s.title[locale]}
                </Link>
              ) : (
                s.title[locale]
              )}
            </span>
            <span className="shrink-0 text-xs text-neutral-600 dark:text-neutral-400">{t.status[status]}</span>
          </li>
        );
      })}
    </ol>
  );
}
