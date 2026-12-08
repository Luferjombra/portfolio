"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Job = { id: number; title: string; company: string; location: string | null; url: string };
type State = { status: "loading" } | { status: "error" } | { status: "ok"; jobs: Job[]; sample: boolean };

function safeUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
}

/** Calls the portfolio's own /api/jobs route, which proxies Farol with a timeout and a fallback. */
export function JobsDemo({ t }: { t: Dictionary["demo"] }) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    fetch("/api/jobs?limit=5", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { jobs: Job[]; sample: boolean }) => setState({ status: "ok", ...data }))
      .catch(() => setState({ status: "error" }))
      .finally(() => clearTimeout(timer));
    return () => controller.abort();
  }, []);

  const box = "my-4 rounded-lg border border-neutral-200 p-4 text-sm dark:border-neutral-800";
  return (
    <div className={box} aria-live="polite" data-testid="jobs-demo">
      {state.status === "loading" && <p>{t.loading}</p>}
      {state.status === "error" && <p>{t.error}</p>}
      {state.status === "ok" && (
        <>
          {state.sample && <p className="mb-2 text-neutral-600 dark:text-neutral-400">{t.sample}</p>}
          <ul className="space-y-2">
            {state.jobs.map((job) => {
              const href = safeUrl(job.url);
              return (
                <li key={job.id}>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="font-medium underline">
                      {job.title}
                    </a>
                  ) : (
                    <span className="font-medium">{job.title}</span>
                  )}{" "}
                  · {job.company}
                  {job.location ? ` · ${job.location}` : ""}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
