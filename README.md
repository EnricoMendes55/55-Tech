# 55 Tech — site institucional

> Website of 55 Tech, my software company. Static Astro site in Portuguese, English and Spanish, built with TypeScript and Tailwind CSS and deployed to Cloudflare Workers through GitHub Actions. Designed and built by me, with AI-assisted development under my direction and review.

Site da 55 Tech, feito com [Astro](https://astro.build), TypeScript e Tailwind CSS.
Publicado em https://55techsolutions.com/ pela Cloudflare (Workers com arquivos estáticos).

## Comandos

| Comando                | O que faz                                                            |
| ---------------------- | -------------------------------------------------------------------- |
| `npm install`          | Instala as dependências (só na primeira vez ou após um clone)        |
| `npm run dev`          | Abre o site em http://localhost:4321/ com recarga automática         |
| `npm run check`        | Procura erros de TypeScript e Astro                                  |
| `npm run format`       | Formata os arquivos com o Prettier                                   |
| `npm run format:check` | Confere a formatação sem alterar nada                                |
| `npm run build`        | Gera o site final na pasta `dist/`                                   |
| `npm run check:links`  | Confere os links internos do build                                   |
| `npm run preview`      | Serve a pasta `dist/` para conferir o build                          |
| `npx wrangler dev`     | Serve `dist/` como a Cloudflare (cabeçalhos, 404, redirecionamentos) |

## Documentação

- [`CLAUDE.md`](CLAUDE.md) — padrões do projeto (idioma, componentes, estilo, fluxo de trabalho)
- [`docs/architecture.md`](docs/architecture.md) — stack, pastas, fluxo de dados e decisões
- [`docs/maintenance.md`](docs/maintenance.md) — tarefas comuns e checklist antes de commitar
- [`docs/deployment.md`](docs/deployment.md) — publicação na Cloudflare, domínio, rollback e endereço antigo
