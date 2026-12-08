import type { Locale } from "@/i18n/config";

export type Status = "done" | "doing" | "planned";

export type Projeto = {
  slug: string;
  etapa: string;
  status: Status;
  titulo: Record<Locale, string>;
  resumo: Record<Locale, string>;
  /** Preencha com o número medido quando a etapa terminar. */
  metrica?: Record<Locale, string>;
  /** Locais com estudo de caso escrito em src/content/projetos/<slug>.<locale>.mdx */
  temEstudo: boolean;
};

const REPO = "https://github.com/Luferjombra/farol";
export const repoUrl = REPO;

export const projetos: Projeto[] = [
  {
    slug: "00-backend",
    etapa: "00",
    status: "doing",
    titulo: { pt: "API de ingestão de vagas", en: "Job ingestion API" },
    resumo: {
      pt: "FastAPI, Postgres e worker assíncrono que coletam vagas de fontes públicas sem duplicar.",
      en: "FastAPI, Postgres and an async worker that collect jobs from public sources without duplicates.",
    },
    temEstudo: true,
  },
  {
    slug: "01-fundamentos-llm",
    etapa: "01",
    status: "planned",
    titulo: { pt: "Laboratório de tokens e decodificação", en: "Tokens and decoding lab" },
    resumo: {
      pt: "Um mini GPT treinado do zero e uma página que mostra tokenização, custo e amostragem.",
      en: "A tiny GPT trained from scratch and a page showing tokenization, cost and sampling.",
    },
    temEstudo: false,
  },
  {
    slug: "02-prompt-contexto",
    etapa: "02",
    status: "planned",
    titulo: { pt: "Extrator estruturado de vagas", en: "Structured job extractor" },
    resumo: {
      pt: "Texto livre de vaga vira JSON validado, com saída estruturada e decodificação restrita.",
      en: "Free-text job posts become validated JSON with structured outputs and constrained decoding.",
    },
    temEstudo: false,
  },
  {
    slug: "03-representacoes",
    etapa: "03",
    status: "planned",
    titulo: { pt: "Busca semântica e match com currículo", en: "Semantic search and CV matching" },
    resumo: {
      pt: "Embeddings em pgvector e busca híbrida para achar vagas pelo significado.",
      en: "Embeddings in pgvector and hybrid search to find jobs by meaning.",
    },
    temEstudo: false,
  },
  {
    slug: "04-rag",
    etapa: "04",
    status: "planned",
    titulo: { pt: "RAG sobre vagas e empresas", en: "RAG over jobs and companies" },
    resumo: {
      pt: "Chat com citações, rerank, reescrita de consulta e um experimento de GraphRAG.",
      en: "Cited chat with reranking, query rewriting and a GraphRAG experiment.",
    },
    temEstudo: false,
  },
  {
    slug: "05-agentes",
    etapa: "05",
    status: "planned",
    titulo: { pt: "Agente de candidatura", en: "Application agent" },
    resumo: {
      pt: "Agente com ferramentas, memória, aprovação humana, servidor MCP e A2A.",
      en: "Agent with tools, memory, human approval, an MCP server and A2A.",
    },
    temEstudo: false,
  },
  {
    slug: "06-avaliacao",
    etapa: "06",
    status: "planned",
    titulo: { pt: "Harness de evals com portão no CI", en: "Eval harness with a CI gate" },
    resumo: {
      pt: "Datasets, métricas, LLM como juiz e tracing; PR que piora métricas é barrado.",
      en: "Datasets, metrics, LLM-as-judge and tracing; PRs that regress are blocked.",
    },
    temEstudo: false,
  },
  {
    slug: "07-seguranca",
    etapa: "07",
    status: "planned",
    titulo: { pt: "Vaga maliciosa e red teaming", en: "Malicious job posts and red teaming" },
    resumo: {
      pt: "Guardrails, remoção de dados pessoais e defesa contra prompt injection indireta.",
      en: "Guardrails, PII removal and defenses against indirect prompt injection.",
    },
    temEstudo: false,
  },
  {
    slug: "08-llmops",
    etapa: "08",
    status: "planned",
    titulo: { pt: "Gateway de modelos e vLLM", en: "Model gateway and vLLM" },
    resumo: {
      pt: "Roteamento por custo, cache semântico e um modelo aberto servido com vLLM.",
      en: "Cost-based routing, semantic cache and an open model served with vLLM.",
    },
    temEstudo: false,
  },
  {
    slug: "09-adaptacao",
    etapa: "09",
    status: "planned",
    titulo: { pt: "Fine-tuning QLoRA do extrator", en: "QLoRA fine-tuning of the extractor" },
    resumo: {
      pt: "Modelo pequeno destilado de um grande, comparado em qualidade e custo.",
      en: "A small model distilled from a large one, compared on quality and cost.",
    },
    temEstudo: false,
  },
  {
    slug: "10-avancado",
    etapa: "10",
    status: "planned",
    titulo: { pt: "Farol completo", en: "Farol, end to end" },
    resumo: {
      pt: "Leitura multimodal de currículos, grafo de habilidades e o produto integrado.",
      en: "Multimodal CV reading, a skills graph and the integrated product.",
    },
    temEstudo: false,
  },
];

export function getProjeto(slug: string) {
  return projetos.find((p) => p.slug === slug);
}
