# Portfólio de engenharia de IA

Site do portfólio, em português e inglês, que mostra cada etapa do roadmap **Engenharia de IA** como um estudo de caso do [Farol](https://github.com/Luferjombra/farol).

- Next.js 15 (App Router), Tailwind e MDX, publicado na Vercel.
- Rotas `/pt` e `/en`; a raiz redireciona pelo idioma do navegador.
- As demos ao vivo chamam a Farol API pela variável `NEXT_PUBLIC_FAROL_API_URL`.

## Rodando

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Publicando um estudo de caso

1. Em `src/content/projetos.ts`, mude o `status` da etapa e marque `temEstudo: true`.
2. Escreva `src/content/projetos/<slug>.pt.mdx` e `<slug>.en.mdx` seguindo o modelo da etapa 00: problema, arquitetura, decisões, métricas, demo, o que eu faria diferente.
3. Preencha `metrica` com o número medido.

## Deploy

Importe o repositório na Vercel e configure `NEXT_PUBLIC_FAROL_API_URL`.
