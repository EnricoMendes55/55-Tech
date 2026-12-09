# Publicação

## Visão geral

| Peça                                                       | Papel                                                                                   |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Cloudflare Workers (só arquivos estáticos, plano gratuito) | Serve `dist/` em https://55techsolutions.com/                                           |
| Workers Builds (integração oficial Cloudflare ↔ GitHub)    | A cada push na `main`, verifica, gera o build e publica                                 |
| `wrangler.jsonc`                                           | Configuração do Worker: pasta servida, 404, barra final, sem `workers.dev` nem previews |
| `public/_headers`                                          | Cabeçalhos HTTP: segurança, cache de `/_astro/`, `noindex` em `*.workers.dev`           |
| `public/_redirects`                                        | `/55-Tech/...` no domínio novo → mesmo caminho na raiz (301)                            |
| GitHub Actions (`ci.yml`)                                  | Só verificação, em toda branch e pull request; não publica nada                         |
| Painel da Cloudflare (DNS e regras)                        | Domínio, `www` → raiz (301), HTTP → HTTPS, HSTS                                         |

Não há código de servidor: requisições de arquivos estáticos são gratuitas e ilimitadas no plano
gratuito. Limites do plano gratuito relevantes: 20.000 arquivos por versão e 25 MiB por arquivo
(o site tem cerca de 40 arquivos), 3.000 minutos de build por mês e um build por vez.

## Como publica

Configuração do Workers Builds (painel: Workers & Pages → `55-tech` → Settings → Builds), aba
**Production** (branch `main`):

- Comando de build:
  `npm ci && npm run check && npm run format:check && npm run build && npm run check:links`.
  Um erro de tipo, de formatação ou link quebrado bloqueia a publicação.
- Comando de deploy: `npx wrangler deploy` (usa o Wrangler fixado no `package-lock.json`).
- Aba **Previews Base**: "Builds for Preview branches" desligado. As outras branches são
  verificadas só pelo GitHub Actions (`ci.yml`); para ver uma mudança antes do merge, usar
  `npx wrangler dev` (abaixo).
- Settings → Domains & Routes → Worker URL: "Production" e "Preview" desligados. O site só
  responde em `55techsolutions.com`.

### Previews (desligados)

Os previews de branch foram usados na preparação da Fase 4 e desligados depois da publicação, para
não haver cópias públicas fora do domínio oficial (cada versão publicada também ficava acessível em
`<prefixo>-55-tech.55tech.workers.dev`). Para religar, num pull request: `"preview_urls": true` e
`"previews": {}` no `wrangler.jsonc` (o `wrangler preview`, em beta, exige o bloco mesmo vazio);
no painel, "Builds for Preview branches" ligado, com o mesmo comando de build da produção e o
comando de preview `npx wrangler preview`. O `public/_headers` já manda `X-Robots-Tag: noindex`
em qualquer `*.workers.dev`.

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

### Versões publicadas

| Data       | Versão                               | Commit na `main` | Versão na Cloudflare |
| ---------- | ------------------------------------ | ---------------- | -------------------- |
| 06/12/2026 | Fase 5.1 (oferta para imobiliárias)  | `770b69f`        | —                    |
| 07/12/2026 | Fase 5.2 (evolução visual)           | `c250500`        | `f33eb065`           |
| 07/12/2026 | Fase 5.3 (movimento)                 | `eee4127`        | `80835b7c`           |
| 08/12/2026 | Fase 7 (SEO, Insights 55, analytics) | `564e6bb`        | —                    |

Para voltar à versão anterior à Fase 7 (que usava o Google Tag Manager): rollback no painel para a
versão publicada a partir do `a51fbe5` e, na `main`, `git revert --no-commit a51fbe5..564e6bb`
seguido de um commit.

Para voltar à versão anterior à Fase 5.3 (o site da 5.2): rollback no painel para a versão
publicada a partir do `f342b19` e, na `main`, `git revert --no-commit f342b19..eee4127` seguido
de um commit.

Para voltar à versão anterior à Fase 5.2: rollback no painel para a versão publicada a partir do
`770b69f` e, na `main`, `git revert --no-commit 770b69f..c250500` seguido de um commit (ou um novo commit que
restaure o conteúdo do `770b69f`). Commits só de documentação, como o registro desta tabela,
também disparam um build, que publica o mesmo site.

## Domínio, HTTPS e redirecionamentos (painel da Cloudflare)

- `55techsolutions.com`: Custom Domain do Worker (a Cloudflare cria o registro DNS e o
  certificado).
- `www.55techsolutions.com`: registro com proxy e uma Redirect Rule 301 para
  `https://55techsolutions.com`, preservando caminho e parâmetros.
- Always Use HTTPS: HTTP → HTTPS com 301.
- Speed → Real user monitoring: **Disable**. No plano gratuito, a Cloudflare liga sozinha o RUM
  em domínios novos com proxy e injeta nas páginas o script do Web Analytics
  (`static.cloudflareinsights.com`), sem passar pelo código nem pelo consentimento. Isso aconteceu na ativação do domínio
  e foi desligado. Manter desligado: o script entra só pelo `cloudflareAnalyticsToken`, depois do
  aceite (ver `analytics.md`). Para conferir: o HTML servido não pode conter `cloudflareinsights`.
- HSTS: ligado só depois de validar o HTTPS, sem `includeSubDomains` e sem preload, para não
  limitar subdomínios futuros (por exemplo, o do CRM). Para desligar o HTTPS algum dia, primeiro
  reduzir o `max-age` a 0 e esperar o prazo anterior.
- Caminhos de página sem barra final (`/contato`) recebem 307 para `/contato/`, comportamento
  padrão da Cloudflare para pastas com `index.html`.
- Não criar registros curinga (`*`). Subdomínios e e-mail ficam livres para uso futuro.

## Endereço antigo (GitHub Pages)

O site foi publicado em https://enricomendes55.github.io/55-Tech/ até a Fase 4. O GitHub Pages
não permite redirecionamento 301, então o workflow `legacy-redirects.yml` publica lá só páginas de
encaminhamento, geradas por `tools/build-legacy-redirects.mjs` a partir das páginas do build.

O workflow só roda manualmente (GitHub → Actions → "Encaminhamento do endereço antigo" → "Run
workflow", na `main`): na primeira vez, depois de validar o domínio oficial; depois, só quando uma
página for criada, removida ou renomeada. Até lá, o endereço antigo continua com a última versão
publicada.

| Situação            | JavaScript ligado                                                                       | JavaScript desligado                                                         |
| ------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Página existente    | Mesmo caminho no domínio oficial, com parâmetros (`?servico=`) e âncora (`#formulario`) | `meta refresh` imediato para o mesmo caminho, sem parâmetros e âncora        |
| Caminho inexistente | Mesmo caminho no domínio oficial, que responde com a 404 de lá                          | Fica na 404 do endereço antigo (status 404), com link para o domínio oficial |

- Cada página tem `canonical` para a URL nova e um link visível "Continuar para…".
- O destino é sempre montado sobre `https://55techsolutions.com`: nenhum endereço visitado leva a
  outro domínio.
- O Google trata o `meta refresh` imediato como redirecionamento permanente. O Change of Address
  do Search Console não se aplica (exige propriedade de domínio e 301).
- Manter indefinidamente: custo zero e protege links já compartilhados.
- Voltar a publicar o site completo no endereço antigo (emergência): rodar o mesmo workflow
  preenchendo o campo da tag (por exemplo, `v0.3.0`). Ele gera e publica o site daquela versão,
  com o caminho `/55-Tech/` dela. Para voltar ao encaminhamento, rodar de novo com o campo vazio.

## robots.txt e sitemap

Gerados no build (`src/pages/robots.txt.ts` e `@astrojs/sitemap`), com o domínio de `site` em
`astro.config.mjs`. Na raiz do domínio próprio, o robots.txt passa a ser lido pelos buscadores.
O sitemap é enviado no Google Search Console (propriedade de domínio `55techsolutions.com`,
verificada por um registro TXT que deve ficar no DNS).

## Robôs de IA

Os bloqueios gerais de robôs de IA da Cloudflare ficam desligados (padrão para domínios novos:
"Allow"), e o robots.txt gerenciado não é usado: o robots.txt publicado é o do build. As
proteções contra tráfego malicioso da Cloudflare continuam ativas.

## Depois de publicar páginas novas

1. Datas reais: preencher `publishedAt` dos artigos novos (ver `insights.md`).
2. Search Console: reenviar o sitemap e pedir indexação das páginas principais novas.
3. Bing Webmaster Tools: importar do Search Console ou enviar o mesmo sitemap.
4. Validar o analytics (ver `analytics.md`) e testar uma URL de serviço no teste de dados
   estruturados (https://validator.schema.org/).
5. Acompanhar por mês, no Search Console: páginas indexadas, consultas, cliques e Core Web Vitals.
   A indexação leva dias ou semanas e não há garantia de posição.
6. Depois de criar ou renomear páginas, rodar o workflow do endereço antigo (acima).
