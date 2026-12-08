import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localizedAlternates } from "@/lib/metadata";
import { metrics } from "@/lib/metrics";

export async function generateMetadata({ params }: PageProps<"/[locale]/metrics">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return { title: dictionaries[locale].metrics.title, alternates: localizedAlternates(locale, "/metrics") };
}

export default async function Metrics({ params }: PageProps<"/[locale]/metrics">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].metrics;
  return (
    <>
      <h1 className="mt-8 text-3xl font-semibold">{t.title}</h1>
      <p className="mt-3 text-neutral-700 dark:text-neutral-300">{t.lead}</p>
      {metrics.evals.length === 0 ? (
        <p className="mt-8 text-neutral-600 dark:text-neutral-400">{t.empty}</p>
      ) : (
        <>
          <table className="mt-8 w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2">Stage</th>
                <th>Eval</th>
                <th>Metric</th>
                <th className="text-right">Value</th>
                <th className="text-right">Baseline</th>
              </tr>
            </thead>
            <tbody>
              {metrics.evals.map((e) => (
                <tr key={`${e.stage}-${e.name}-${e.metric}`} className="border-b">
                  <td className="py-2 font-mono">{e.stage}</td>
                  <td>{e.name}</td>
                  <td>{e.metric}</td>
                  <td className="text-right">{e.value}{e.unit}</td>
                  <td className="text-right">{e.baseline ?? "—"}{e.baseline !== null ? e.unit : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {metrics.generatedAt && (
            <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
              {t.updated} {new Date(metrics.generatedAt).toLocaleDateString(locale === "pt" ? "pt-BR" : "en")}
              {metrics.commit ? ` · ${metrics.commit.slice(0, 7)}` : ""}
            </p>
          )}
        </>
      )}
    </>
  );
}
