# Insights 55 (artigos)

## Onde fica

| O quê              | Onde                                                                        |
| ------------------ | --------------------------------------------------------------------------- |
| Texto em português | `src/content/insights/<nome>.md` (o nome do arquivo vira a URL)             |
| Inglês e espanhol  | `src/content/insights/en/` e `es/`, com o **mesmo nome de arquivo**         |
| Endereços          | `articleSlugs`, em `src/i18n/routes.ts`                                     |
| Textos da listagem | `insightsPage`, em `src/data/pages.ts` (e traduções em `src/i18n/`)         |
| Campos válidos     | coleção `insights`, em `src/content.config.ts`                              |
| Páginas            | `src/views/InsightsView.astro`, `ArticleView.astro`; `components/insights/` |

Endereços: `/insights/`, `/en/insights/` e `/es/insights/`. Sem CMS, busca, filtro ou paginação.

## Criar um artigo

1. Copiar um arquivo de `src/content/insights/`, renomear (português, sem acentos) e escrever.
2. Criar a versão em `en/` e `es/` com o mesmo nome.
3. Registrar os dois endereços em `articleSlugs`. Sem isso o build falha.
4. `npm run build && npm run check:links` e revisar nos três idiomas.

Campos principais do cabeçalho: `order` (posição na listagem), `title`, `seoTitle` (até 70),
`seoDescription` (até 180), `summary`, `category`, `icon`, `prices` (serviços cujos preços iniciais
aparecem ao fim), `showPlans`, `faq` e `next` (próximos passos, caminhos em português).

Valores nunca são escritos no texto: vêm de `src/data/pricing.ts` e seguem a moeda escolhida.

## Datas e autoria

- `publishedAt: 2026-12-01` (AAAA-MM-DD): preencher com a data **real** em que o artigo for ao ar,
  nos três idiomas. Sem o campo, nenhuma data aparece.
- `updatedAt`: só quando o texto for revisado de verdade.
- Autoria: "Equipe 55 Tech".

## Regras de conteúdo

- Revisão humana antes de publicar. Inglês e espanhol ainda não passaram por revisão de nativo.
- Não inventar clientes, números, estudos ou resultados; não prometer posição no Google ou vendas.
- Não renomear um artigo já publicado: a URL muda e os links quebram.
