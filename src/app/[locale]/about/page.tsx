import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { localizedAlternates } from "@/lib/metadata";
import { githubUrl } from "@/lib/site";

// Add LinkedIn, e-mail and the CV (put the file at public/cv.pdf).
const links = [{ label: "GitHub", href: githubUrl }];

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return { title: dictionaries[locale].about.title, alternates: localizedAlternates(locale, "/about") };
}

export default async function About({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale].about;
  return (
    <>
      <h1 className="mt-8 text-3xl font-semibold">{t.title}</h1>
      <p className="mt-3 text-lg text-neutral-700 dark:text-neutral-300">{t.lead}</p>
      <h2 className="mt-10 mb-3 text-xl font-semibold">{t.links}</h2>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="text-teal-800 underline dark:text-teal-300">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
