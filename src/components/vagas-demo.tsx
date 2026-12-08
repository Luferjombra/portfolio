"use client";

import { useEffect, useState } from "react";

type Vaga = { id: number; titulo: string; empresa: string; local: string | null; url: string };

const API = process.env.NEXT_PUBLIC_FAROL_API_URL;

const textos = {
  pt: { loading: "Carregando vagas da Farol API…", off: "A demo ao vivo fica disponível quando a Farol API estiver publicada.", error: "A API não respondeu agora. Tente de novo em instantes." },
  en: { loading: "Loading jobs from the Farol API…", off: "The live demo becomes available once the Farol API is deployed.", error: "The API did not respond right now. Try again shortly." },
};

export function VagasDemo({ locale = "pt" }: { locale?: "pt" | "en" }) {
  const t = textos[locale];
  const [vagas, setVagas] = useState<Vaga[] | null>(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    if (!API) return;
    fetch(`${API}/vagas?limite=5`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setVagas)
      .catch(() => setErro(true));
  }, []);

  const box = "my-4 rounded-lg border border-neutral-200 p-4 text-sm dark:border-neutral-800";
  if (!API) return <div className={box}>{t.off}</div>;
  if (erro) return <div className={box}>{t.error}</div>;
  if (!vagas) return <div className={box}>{t.loading}</div>;
  return (
    <ul className={`${box} space-y-2`}>
      {vagas.map((v) => (
        <li key={v.id}>
          <a href={v.url} target="_blank" rel="noreferrer" className="font-medium underline">
            {v.titulo}
          </a>{" "}
          · {v.empresa}
          {v.local ? ` · ${v.local}` : ""}
        </li>
      ))}
    </ul>
  );
}
