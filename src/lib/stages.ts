import type { Locale } from "@/i18n/config";

/** The roadmap, in the order the stages are built. Case studies live in content/case-studies. */
export type Stage = { stage: string; title: Record<Locale, string>; inProgress?: boolean };

export const stages: Stage[] = [
  { stage: "00", title: { pt: "API de ingestão de vagas", en: "Job ingestion API" }, inProgress: true },
  { stage: "01", title: { pt: "Laboratório de tokens e decodificação", en: "Tokens and decoding lab" } },
  { stage: "02", title: { pt: "Extrator estruturado e golden set", en: "Structured extractor and golden set" } },
  { stage: "03", title: { pt: "Busca híbrida e match com CV (Farol v0)", en: "Hybrid search and CV matching (Farol v0)" } },
  { stage: "04", title: { pt: "RAG sobre vagas e empresas", en: "RAG over jobs and companies" } },
  { stage: "06", title: { pt: "Harness de evals com portão no CI", en: "Eval harness with a CI gate" } },
  { stage: "05", title: { pt: "Agente de candidatura e servidor MCP", en: "Application agent and MCP server" } },
  { stage: "07", title: { pt: "Modelo de ameaças, guardrails e red team", en: "Threat model, guardrails and red team" } },
  { stage: "08", title: { pt: "Gateway de modelos, custo e vLLM", en: "Model gateway, cost and vLLM" } },
  { stage: "09", title: { pt: "Fine-tuning QLoRA do extrator", en: "QLoRA fine-tuning of the extractor" } },
  { stage: "10", title: { pt: "Farol integrado", en: "Farol, end to end" } },
];
