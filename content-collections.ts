import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { z } from "zod";

/**
 * One MDX file per case study and language: content/case-studies/<slug>.<locale>.mdx
 * The build fails when frontmatter is invalid; src/lib/case-studies.ts fails it when
 * a case study is missing one of the two languages.
 */
const caseStudies = defineCollection({
  name: "caseStudies",
  directory: "content/case-studies",
  include: "*.mdx",
  schema: z.object({
    stage: z.string().regex(/^\d{2}$/),
    title: z.string().min(3),
    summary: z.string().min(10).max(220),
    publishedAt: z.iso.date(),
    // Three numbers at the top of every case study: quality vs a baseline, latency, cost.
    tldr: z.array(z.string()).max(3).default([]),
    code: z.url(),
    video: z.url().optional(),
    demo: z.enum(["jobs"]).optional(),
    content: z.string(),
  }),
  transform: async (doc, context) => {
    const match = doc._meta.fileName.match(/^(.+)\.(pt|en)\.mdx$/);
    if (!match) throw new Error(`${doc._meta.fileName}: name it <slug>.<pt|en>.mdx`);
    const [, slug, locale] = match;
    const body = await compileMDX(context, doc);
    return { ...doc, slug, locale: locale as "pt" | "en", body, text: doc.content };
  },
});

export default defineConfig({ content: [caseStudies] });
