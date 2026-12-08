import type { Locale } from "./config";

const pt = {
  meta: {
    title: "Engenharia de IA · Portfólio",
    description:
      "Projetos de engenharia de IA construídos como camadas do Farol, um copiloto de carreira com IA.",
  },
  nav: { label: "Navegação principal", projects: "Projetos", metrics: "Métricas", about: "Sobre", skip: "Pular para o conteúdo", switchTo: "Read in English" },
  home: {
    kicker: "Engenharia de IA",
    title: "Eu construo sistemas de IA que vão para produção.",
    lead: "Este portfólio acompanha o Farol, um copiloto de carreira com IA que construo etapa por etapa: de uma API de ingestão de vagas até agentes, avaliação, segurança e operação.",
    ctaProjects: "Ver os projetos",
    ctaAbout: "Sobre mim",
    latest: "Estudos de caso",
  },
  projects: {
    title: "Projetos",
    lead: "Cada etapa do roadmap vira uma camada do mesmo produto. Os estudos de caso aparecem conforme as etapas terminam.",
    roadmap: "Roadmap do Farol",
    stage: "Etapa",
    status: { published: "Publicado", inProgress: "Em andamento", planned: "Planejado" },
    code: "Ver o código desta etapa",
    video: "Ver o vídeo",
    tldr: "Em números",
  },
  metrics: {
    title: "Métricas",
    lead: "Resultados atuais dos evals do Farol, gerados pelo CI a cada mudança.",
    empty: "O painel entra no ar quando os evals começarem, na etapa 02.",
    updated: "Atualizado em",
  },
  about: {
    title: "Sobre",
    lead: "Engenheiro de software focado em engenharia de IA: backend, LLMs, RAG, agentes e operação em produção.",
    links: "Contato e links",
  },
  notFound: { title: "Página não encontrada", back: "Voltar ao início" },
  demo: {
    loading: "Carregando vagas…",
    error: "A demo não respondeu agora. Tente de novo em instantes.",
    sample: "Mostrando uma amostra gravada enquanto a API ao vivo não responde.",
  },
  footer: "Feito com Next.js e FastAPI. Código aberto no GitHub.",
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: "AI Engineering · Portfolio",
    description: "AI engineering projects built as layers of Farol, an AI career copilot.",
  },
  nav: { label: "Main navigation", projects: "Projects", metrics: "Metrics", about: "About", skip: "Skip to content", switchTo: "Ler em português" },
  home: {
    kicker: "AI Engineering",
    title: "I build AI systems that ship to production.",
    lead: "This portfolio follows Farol, an AI career copilot I build stage by stage: from a job-ingestion API to agents, evaluation, security and operations.",
    ctaProjects: "See the projects",
    ctaAbout: "About me",
    latest: "Case studies",
  },
  projects: {
    title: "Projects",
    lead: "Each roadmap stage becomes a layer of the same product. Case studies appear as stages are completed.",
    roadmap: "Farol roadmap",
    stage: "Stage",
    status: { published: "Published", inProgress: "In progress", planned: "Planned" },
    code: "See the code for this stage",
    video: "Watch the video",
    tldr: "In numbers",
  },
  metrics: {
    title: "Metrics",
    lead: "Current Farol eval results, produced by CI on every change.",
    empty: "The dashboard goes live when evals start, in stage 02.",
    updated: "Updated on",
  },
  about: {
    title: "About",
    lead: "Software engineer focused on AI engineering: backend, LLMs, RAG, agents and production operations.",
    links: "Contact and links",
  },
  notFound: { title: "Page not found", back: "Back to home" },
  demo: {
    loading: "Loading jobs…",
    error: "The demo did not respond right now. Try again shortly.",
    sample: "Showing a recorded sample while the live API does not respond.",
  },
  footer: "Built with Next.js and FastAPI. Open source on GitHub.",
};

export const dictionaries: Record<Locale, Dictionary> = { pt, en };
