import { z } from "zod";
import raw from "@/data/metrics.json";

/**
 * Contract with Farol's eval CI: it publishes this file (stage 02 onward) and the
 * portfolio only reads it. Numbers on the site are never typed by hand.
 */
export const metricsSchema = z.object({
  generatedAt: z.iso.datetime().nullable(),
  commit: z.string().nullable(),
  evals: z.array(
    z.object({
      stage: z.string(),
      name: z.string(),
      metric: z.string(),
      value: z.number(),
      baseline: z.number().nullable(),
      unit: z.string().default(""),
    }),
  ),
});

export const metrics = metricsSchema.parse(raw);
