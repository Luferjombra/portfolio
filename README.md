# AI Engineering portfolio

Bilingual (Portuguese and English) portfolio that tells each stage of the *AI Engineering* roadmap as a case study of [Farol](https://github.com/Luferjombra/farol), an AI career copilot built one layer at a time.

- **Next.js 16** (App Router), Tailwind 4, deployed on Vercel.
- **Content Collections**: one MDX file per case study and language, validated with Zod at build time. The build fails if a case study lacks one of the two languages.
- **i18n without a library**: `/pt` and `/en` routes, `proxy.ts` picks the language from `Accept-Language`, hreflang alternates, sitemap and localized 404.
- **Live demos** go through `/api/jobs`, a server route that calls the Farol API with a timeout, a 5-minute cache and a recorded fallback.
- **Metrics** come from `src/data/metrics.json`, published by Farol's eval CI. No number is typed by hand.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Quality

```bash
npm run lint && npm run typecheck && npm run build
npm run test:e2e   # Playwright: every page in both languages, axe accessibility, links, demo fallback
```

## Publish a case study

1. Write `content/case-studies/<slug>.pt.mdx` and `<slug>.en.mdx` with the frontmatter of stage 00: `stage`, `title`, `summary`, `publishedAt`, `tldr` (three numbers: quality vs a baseline, latency, cost), `code` (link to the stage's tag or PR), optional `video` and `demo`.
2. Body template: problem, architecture, decisions and trade-offs, metrics, demo, what I would do differently.
3. Mark the stage as done in `src/lib/stages.ts` (remove `inProgress`).

## Deploy

Import the repository in Vercel and set `NEXT_PUBLIC_SITE_URL`, `FAROL_API_URL` and `FAROL_API_KEY`.

## License

MIT
