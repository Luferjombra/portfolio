import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

const links = [
  { label: "GitHub", href: "https://github.com/Luferjombra" },
  // Adicione LinkedIn, e-mail e o CV em PDF (coloque o arquivo em public/cv.pdf)
];

export default async function Sobre({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dictionaries[locale].about;
  return (
    <>
      <h1 className="mt-8 text-3xl font-semibold">{t.title}</h1>
      <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">{t.lead}</p>
      <h2 className="mt-10 mb-3 text-xl font-semibold">{t.links}</h2>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="text-teal-700 underline dark:text-teal-400">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
