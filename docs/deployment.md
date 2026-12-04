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

Configuração do Workers Builds (painel: Workers & Pages → `55-tech` → Settings → Builds). A seção
tem duas abas, cada uma com o próprio comando de build; os dois precisam ser iguais:

- **Production** (branch `main`):
  - Comando de build:
    `npm ci && npm run check && npm run format:check && npm run build && npm run check:links`.
    Um erro de tipo, de formatação ou link quebrado bloqueia a publicação.
  - Comando de deploy: `npx wrangler deploy` (usa o Wrangler fixado no `package-lock.json`).
- **Previews Base** (as outras branches, com "Builds for Preview branches" ligado):
  - Comando de build: o mesmo da produção.
  - Comando de preview: `npx wrangler preview` (em beta na Cloudflare; exige o bloco
    `"previews": {}` no `wrangler.jsonc`, mesmo vazio).
  - Cada branch gera um preview público em `<branch>-55-tech.55tech.workers.dev`, com
    `X-Robots-Tag: noindex`.
- Os previews dependem de `"preview_urls": true` no `wrangler.jsonc`: com `workers_dev: false`,
  a Cloudflare os desliga se a linha faltar. A mesma opção deixa cada versão acessível em
  `<prefixo da versão>-55-tech.55tech.workers.dev`, também com `noindex`.
- Settings → Domains & Routes → Worker URL: "Production" (`55-tech.55tech.workers.dev`)
  desligado; "Preview" ligado.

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
- Speed → Real user monitoring: **Disable**. No plano gratuito, a Cloudflare liga sozinha o RUM
  em domínios novos com proxy e injeta nas páginas o script do Web Analytics
  (`static.cloudflareinsights.com`), sem passar pelo código. Isso aconteceu na ativação do domínio
  e foi desligado. Manter desligado: o analytics, quando aprovado, entra só pelo
  `cloudflareAnalyticsToken` (Web Analytics → instalação por JS snippet), junto com a política.
  Para conferir: o HTML servido a um navegador não pode conter `cloudflareinsights` com o token
  vazio.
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
