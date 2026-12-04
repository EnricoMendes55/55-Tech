# Publicação

## Visão geral

| Peça                                                       | Papel                                                                                  |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Cloudflare Workers (só arquivos estáticos, plano gratuito) | Serve `dist/` em https://55techsolutions.com/                                          |
| Workers Builds (integração oficial Cloudflare ↔ GitHub)    | A cada push na `main`, verifica, gera o build e publica                                |
| `wrangler.jsonc`                                           | Configuração do Worker: pasta servida, 404, barra final, sem `workers.dev` de produção |
| `public/_headers`                                          | Cabeçalhos HTTP: segurança, cache de `/_astro/`, `noindex` em `*.workers.dev`          |
| `public/_redirects`                                        | `/55-Tech/...` no domínio novo → mesmo caminho na raiz (301)                           |
| GitHub Actions (`ci.yml`)                                  | Só verificação, em toda branch e pull request; não publica nada                        |
| Painel da Cloudflare (DNS e regras)                        | Domínio, `www` → raiz (301), HTTP → HTTPS, HSTS                                        |

Não há código de servidor: requisições de arquivos estáticos são gratuitas e ilimitadas no plano
gratuito. Limites do plano gratuito relevantes: 20.000 arquivos por versão e 25 MiB por arquivo
(o site tem cerca de 40 arquivos), 3.000 minutos de build por mês e um build por vez.

## Como publica

Configuração do Workers Builds (painel: Workers & Pages → `55-tech` → Settings → Build):

- Branch de produção: `main`.
- Comando de build:
  `npm ci && npm run check && npm run format:check && npm run build && npm run check:links`.
  Um erro de tipo, de formatação ou link quebrado bloqueia a publicação.
- Comando de deploy: `npx wrangler deploy` (usa o Wrangler fixado no `package-lock.json`).
- Builds de outras branches: geram um preview público em
  `<branch>-55-tech.<subdomínio>.workers.dev`, com `X-Robots-Tag: noindex`.

O nome do Worker no painel precisa ser igual ao `name` do `wrangler.jsonc` (`55-tech`).

## Acompanhar e conferir

- Status de cada build: painel da Cloudflare → Workers & Pages → `55-tech` → Deployments (e o
  aviso no commit do GitHub).
- Antes de publicar, para ver o site como a Cloudflare vai servir:
  `npm run build && npx wrangler dev` → http://localhost:8787/ (cabeçalhos, 404, redirecionamentos).

## Se falhar

| Passo          | Causa comum                                                    | O que fazer                                      |
| -------------- | -------------------------------------------------------------- | ------------------------------------------------ |
| `npm ci`       | `package-lock.json` desatualizado                              | Rodar `npm install` localmente e commitar o lock |
| `check`        | Erro de tipo ou import quebrado                                | Rodar `npm run check` localmente e corrigir      |
| `format:check` | Arquivo não formatado                                          | Rodar `npm run format` e commitar                |
| `build`        | Erro em componente, página ou campo inválido em `src/content/` | Rodar `npm run build` e ler a mensagem           |
| `check:links`  | Link ou âncora que não existe                                  | Rodar `npm run build` e `npm run check:links`    |
| deploy         | Nome do Worker diferente do `wrangler.jsonc`                   | Conferir os dois nomes                           |

Enquanto um build falha, o site continua com a última versão publicada.

## Voltar a uma versão anterior (rollback)

Painel → Workers & Pages → `55-tech` → Deployments → na versão desejada, menu ⋯ → Rollback.
É imediato e vale para as 100 versões mais recentes. Depois, corrija o problema na `main` com um
novo commit (de preferência `git revert`), para que o próximo push não publique o erro de novo.

## Domínio, HTTPS e redirecionamentos (painel da Cloudflare)

- `55techsolutions.com`: Custom Domain do Worker (a Cloudflare cria o registro DNS e o
  certificado).
- `www.55techsolutions.com`: registro com proxy e uma Redirect Rule 301 para
  `https://55techsolutions.com`, preservando caminho e parâmetros.
- Always Use HTTPS: HTTP → HTTPS com 301.
- HSTS: ligado só depois de validar o HTTPS, sem `includeSubDomains` e sem preload, para não
  limitar subdomínios futuros (por exemplo, o do CRM). Para desligar o HTTPS algum dia, primeiro
  reduzir o `max-age` a 0 e esperar o prazo anterior.
- Caminhos de página sem barra final (`/contato`) recebem 307 para `/contato/`, comportamento
  padrão da Cloudflare para pastas com `index.html`.
- Não criar registros curinga (`*`). Subdomínios e e-mail ficam livres para uso futuro.

## Endereço antigo (GitHub Pages)

O site foi publicado em https://enricomendes55.github.io/55-Tech/ até a Fase 4. O GitHub Pages
não permite redirecionamento 301; a estratégia de encaminhamento para o domínio novo está
descrita na seção "Encaminhamento do endereço antigo" (quando ativada). Até lá, o GitHub Pages
mantém a última publicação, sem novos deploys.

## robots.txt e sitemap

Gerados no build (`src/pages/robots.txt.ts` e `@astrojs/sitemap`), com o domínio de `site` em
`astro.config.mjs`. Na raiz do domínio próprio, o robots.txt passa a ser lido pelos buscadores.
O sitemap é enviado no Google Search Console (propriedade de domínio `55techsolutions.com`,
verificada por um registro TXT que deve ficar no DNS).

## Robôs de IA

Os bloqueios gerais de robôs de IA da Cloudflare ficam desligados (padrão para domínios novos:
"Allow"), e o robots.txt gerenciado não é usado: o robots.txt publicado é o do build. As
proteções contra tráfego malicioso da Cloudflare continuam ativas.
