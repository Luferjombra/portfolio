import type { Locale } from "./config";

const pt = {
  nav: { home: "Início", projects: "Projetos", metrics: "Métricas", about: "Sobre" },
  home: {
    kicker: "Engenharia de IA",
    title: "Eu construo sistemas de IA que vão para produção.",
    lead: "Este portfólio acompanha o Farol, um copiloto de carreira com IA que construí etapa por etapa: de uma API de ingestão de vagas até agentes, avaliação, segurança, serving e fine-tuning.",
    ctaProjects: "Ver os projetos",
    ctaAbout: "Sobre mim",
    featured: "Projetos em destaque",
  },
  projects: {
    title: "Projetos",
    lead: "Onze projetos, um por etapa do roadmap, todos camadas do mesmo produto.",
    stage: "Etapa",
    status: { done: "Concluído", doing: "Em andamento", planned: "Planejado" },
    soon: "Este estudo de caso será publicado quando a etapa for concluída.",
    repo: "Ver o código",
    metric: "Métrica principal",
  },
  metrics: {
    title: "Métricas",
    lead: "Resultados atuais dos evals do Farol, atualizados pelo CI a cada mudança. Este painel entra no ar com a etapa 06.",
  },
  about: {
    title: "Sobre",
    lead: "Engenheiro de software focado em engenharia de IA: backend, LLMs, RAG, agentes e operação em produção.",
    links: "Contato e links",
  },
  footer: "Feito com Next.js e FastAPI. Código aberto no GitHub.",
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  nav: { home: "Home", projects: "Projects", metrics: "Metrics", about: "About" },
  home: {
    kicker: "AI Engineering",
    title: "I build AI systems that ship to production.",
    lead: "This portfolio follows Farol, an AI career copilot I built layer by layer: from a job-ingestion API to agents, evaluation, security, serving and fine-tuning.",
    ctaProjects: "See the projects",
    ctaAbout: "About me",
    featured: "Featured projects",
  },
  projects: {
    title: "Projects",
    lead: "Eleven projects, one per roadmap stage, all layers of the same product.",
    stage: "Stage",
    status: { done: "Done", doing: "In progress", planned: "Planned" },
    soon: "This case study will be published when the stage is complete.",
    repo: "See the code",
    metric: "Key metric",
  },
  metrics: {
    title: "Metrics",
    lead: "Current eval results for Farol, updated by CI on every change. This dashboard goes live with stage 06.",
  },
  about: {
    title: "About",
    lead: "Software engineer focused on AI engineering: backend, LLMs, RAG, agents and production operations.",
    links: "Contact and links",
  },
  footer: "Built with Next.js and FastAPI. Open source on GitHub.",
};

export const dictionaries: Record<Locale, Dictionary> = { pt, en };
