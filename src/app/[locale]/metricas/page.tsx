import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default async function Metricas({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionaries[locale].metrics;
  return (
    <>
      <h1 className="mt-8 text-3xl font-semibold">{t.title}</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">{t.lead}</p>
    </>
  );
}
