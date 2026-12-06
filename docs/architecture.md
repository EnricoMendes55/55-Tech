# Arquitetura

## Stack

| Peça                                            | Para que serve                                                                          |
| ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| [Astro](https://astro.build) 7                  | Gera HTML estático a partir de componentes `.astro`. Nenhum framework vai ao navegador. |
| TypeScript (modo `strict`)                      | Tipos nos dados, props e scripts; erros aparecem no `npm run check`.                    |
| Tailwind CSS 4 (`@tailwindcss/vite`)            | Estilo por classes utilitárias, com os tokens da marca em `src/styles/global.css`.      |
| `@astrojs/sitemap`                              | Gera `sitemap-index.xml` no build.                                                      |
| Fontsource (Space Grotesk, Manrope, Space Mono) | Fontes servidas pelo próprio site, sem depender do Google Fonts.                        |
| Prettier + plugins Astro e Tailwind             | Formatação automática; o plugin do Tailwind ordena as classes.                          |
| Cloudflare Workers (só arquivos estáticos)      | Hospedagem em https://55techsolutions.com/, publicada a cada push na `main`.            |
| Wrangler (`wrangler.jsonc`)                     | Configuração da hospedagem e servidor local idêntico ao da Cloudflare.                  |
| GitHub Actions                                  | Verificação (check, formatação, build, links) em toda branch (ver `deployment.md`).     |

Sem React: a interatividade (menu do celular, formulário, consentimento) cabe em poucos
`<script>` em TypeScript, que o Astro empacota e otimiza.

## Pastas

```
astro.config.mjs        Endereço do site (site), integrações e Tailwind
wrangler.jsonc          Hospedagem na Cloudflare: pasta servida, 404, barra final, sem workers.dev nem previews
public/                 Copiado como está: favicon.png, og.png (imagem de compartilhamento),
                        og-imobiliarias.jpg (a de /imobiliarias/), _headers (cabeçalhos HTTP) e
                        _redirects (caminhos antigos /55-Tech)
tools/check-links.mjs   Confere os links internos de dist/ (roda no CI depois do build)
tools/og/               Modelo HTML das imagens de compartilhamento (ver maintenance.md)
tools/hero/             Modelo HTML e script da composição de dispositivos do hero (ver maintenance.md)
src/
  content.config.ts     Schemas das coleções de conteúdo (Content Collections)
  content/services/     Um Markdown por serviço; o nome do arquivo é a URL (/servicos/<nome>/)
  assets/               Logos; o Astro otimiza no build (astro:assets)
    real-estate/        Fotos da demonstração de /imobiliarias/ (Unsplash; créditos em maintenance.md)
  styles/global.css     Tailwind, tokens da marca (@theme), utilitários e estilos base
  data/                 Conteúdo estruturado e tipado
    site.ts             Nome, slogan, descrição, contatos, atendimento, atuação, analytics e menu
    contactForm.ts      Textos do formulário de orçamento e da mensagem que ele prepara
    about.ts            Diferenciais (home e /quem-somos/)
    process.ts          Etapas do processo, passos depois do pedido de orçamento e formatos de trabalho
    solutions.ts        Textos da seção Soluções integradas (home e /servicos/)
    guide.ts            Guia "Por onde começar" (#por-onde-comecar): situações e destinos
    team.ts             Equipe de /quem-somos/ (#equipe) e prévia na seção Sobre da home
    hiring.ts           "Como funciona a contratação" (/servicos/#contratacao) e links para ela
    faq.ts              Perguntas frequentes (/contato/#perguntas-frequentes)
    realEstate.ts       Oferta para imobiliárias: textos de /imobiliarias/, da seção da home
                        (#imobiliarias), da demonstração conceitual e a mensagem do WhatsApp
  layouts/
    BaseLayout.astro    <head> (SEO, Open Graph, JSON-LD), Header, Footer e banner
  components/
    layout/             Estrutura: Container, Section, PageHeader, Breadcrumbs, Prose
    ui/                 Peças genéricas: Button, Card, Eyebrow, SectionHeading, HeroBackdrop
    sections/           Uma seção da página inicial por arquivo (Hero, Services, RealEstate, ...)
    real-estate/        Seções de /imobiliarias/ (Hero, Modernization, Showcase, Issues,
                        Solutions, Contact)
      demo/             DemoDesktop e DemoPhone: a demonstração conceitual (site fictício)
    Header, MobileMenu, Footer, ConsentBanner
    ServiceCard, ServiceGrid        Card de serviço; grade dos serviços + Auditoria em destaque
    ProcessSteps, WorkFormats       Etapas do processo; formatos de trabalho
    ContactChannels, ContactForm    Canais de contato; formulário que abre o WhatsApp
    CallToAction                    Bloco final "Vamos conversar" das páginas internas
    StartGuide                      Guia "Por onde começar" (#por-onde-comecar), na home e em /servicos/
    IntegratedSolutions             Seção Soluções integradas (#solucoes-integradas)
    TeamSection                     Seção Equipe de /quem-somos/ (#equipe)
    HiringTerms                     Seção Como funciona a contratação (#contratacao)
    Faq                             Perguntas frequentes com <details>/<summary> (#perguntas-frequentes);
                                    aceita outras perguntas por props (usado em /imobiliarias/)
  scripts/              Rodam no navegador
    analytics.ts        Consentimento e GA4
    quoteMessage.ts     buildQuoteMessage(): texto do pedido de orçamento para o WhatsApp
    needCounter.ts      Contador de caracteres do campo de necessidade (build e navegador)
  utils/
    url.ts              url() prefixa links internos; getCurrentState() calcula o aria-current
    contact.ts          Pedido de orçamento (quoteRequest, getQuoteHref) e contato direto
                        (getDirectContact, getContactAbout, getContactWithMessage) por WhatsApp/Instagram
    pages.ts            getPageName(): nome da página citado na mensagem do WhatsApp
    services.ts         getServices(), getAuditOffer(), getCombinedServices() e servicePath()
  pages/                Cada arquivo vira uma rota
    index.astro         Página inicial: só monta as seções
    servicos/index.astro    /servicos/: serviços, guia, soluções integradas, formatos e contratação
    servicos/[slug].astro   /servicos/<nome>/: uma página por arquivo de content/services
    quem-somos.astro    /quem-somos/
    contato.astro       /contato/
    imobiliarias.astro  /imobiliarias/: oferta especializada para imobiliárias (landing page)
    privacidade.astro   Política de privacidade
    404.astro           Página não encontrada (noindex)
    robots.txt.ts       Gera o robots.txt apontando para o sitemap
```

## Fluxo

`src/content/` e `src/data/` → componentes → páginas (`src/pages/`) → HTML estático em `dist/`.

- **Texto longo com corpo** (páginas de serviço; no futuro, artigos e cases) fica em
  `src/content/`, em Markdown, validado pelos schemas de `src/content.config.ts`. Um campo
  faltando ou errado faz o build falhar com a mensagem do problema.
- **Dados curtos** (menu, contatos, etapas, diferenciais) ficam em `src/data/*.ts`.
- Os componentes leem esses arquivos e desenham; para mudar um texto ou adicionar um item,
  edita-se o arquivo de conteúdo ou de dados.
- A coleção `services` é a única fonte dos serviços: os cards da home, `/servicos/`, as
  páginas de cada serviço e as opções do formulário leem dela. São seis serviços principais
  (`kind: 'service'`, numerados de 01 a 06) e a Auditoria Digital 55 (`kind: 'audit'`).
- O campo `combinesWith` de cada serviço lista outros serviços pelo nome do arquivo e alimenta
  o bloco "Combina com" da página do serviço. Usa `reference('services')`: um nome que não
  existe faz o build falhar.

## Componentes de layout e de interface

| Componente          | Uso                                                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `layout/Container`  | Largura máxima e margens laterais. `width="reading"` para textos longos; `as` troca a tag.                                                                    |
| `layout/Section`    | Seção de página: Container + espaçamento vertical. `id` é a âncora pública; `tone="alt"` dá a faixa de fundo alternada. `class` vai para o Container interno. |
| `layout/PageHeader` | Topo das páginas internas: etiqueta, `<h1>` e descrição opcional.                                                                                             |
| `ui/Card`           | Superfície padrão (fundo midnight, borda stroke, cantos). Padding fica com quem usa. `as="a"` com `href` faz do card inteiro um link.                         |
| `ui/Eyebrow`        | Etiqueta mono ciano acima de títulos.                                                                                                                         |
| `ui/SectionHeading` | Etiqueta + `<h2>` + descrição das seções.                                                                                                                     |
| `ui/Button`         | Link com aparência de botão (`primary`/`secondary`), com `event` para analytics; `size` (`md`/`lg`) e `icon` (+ `iconPosition`) opcionais.                    |
| `ui/Icon`           | Ícone SVG decorativo (`aria-hidden`) pelo nome (`name`); os desenhos ficam em `ui/icons.ts` (Lucide, licença ISC no arquivo).                                 |
| `ui/HeroBackdrop`   | Fundo decorativo dos heróis (brilhos). O pai precisa de `relative` e `overflow-hidden`. `variant`: `home`, `page` (padrão) ou `subtle`.                       |

## Estilos

- **Tokens** no bloco `@theme` de `global.css`: `--color-deep-black`, `--color-midnight`,
  `--color-surface`, `--color-cyan`, `--color-violet`, `--color-pink`, `--color-lavender`,
  `--color-ice`, `--color-muted`, `--color-stroke` (bordas de cards e controles, contraste 3:1)
  e as fontes `--font-display`, `--font-sans`, `--font-mono`.
  Cada token vira classes (`bg-midnight`, `text-cyan`, `border-stroke`, `font-display`...).
- **Fontes:** importadas do Fontsource em `global.css`. O `BaseLayout` pré-carrega o arquivo
  latino de cada uma (`<link rel="preload">`), para que cheguem antes da primeira pintura: sem
  isso, a troca da fonte do sistema pela da marca muda a quebra de linha de títulos e da trilha
  de navegação e desloca a página (CLS). Ao trocar ou acrescentar uma fonte, atualize os imports
  `?url` no `BaseLayout`.
- **Larguras** `--container-content` (80rem desde a Fase 5.2; antes 72rem) e `--container-reading` (48rem), usadas como
  `max-w-content` e `max-w-reading` pelo `Container`.
- **Gradiente da marca** em `--gradient-brand`, usado pelos utilitários
  `bg-brand-gradient`, `text-brand-gradient` e `border-brand-gradient` (decorativo).
  Botões com texto escuro usam `bg-action-gradient` (`--gradient-action`), com o violeta um pouco
  mais claro para o texto ter contraste de 4,5:1 ou mais.
- **Bordas:** `border-stroke` em cards e controles (campos, botões); `border-surface` só em
  divisórias e detalhes decorativos.
- O Tailwind só procura classes em `src/` (`source('..')` no `@import`), então texto da
  documentação não gera CSS.
- **`<style>` local** só para efeitos decorativos que o Tailwind não expressa bem
  (os brilhos dos heróis, em `ui/HeroBackdrop`: `.glow`, `.glow-cyan`, `.glow-pink`,
  `.glow-violet`). A grade em perspectiva saiu na Fase 5.2.
- **Tokens `--color-demo-*`** (`demo-paper`, `demo-card`, `demo-ink`, `demo-muted`,
  `demo-accent`): só para a demonstração conceitual de `/imobiliarias/`, que tem de propósito uma
  identidade fictícia diferente da 55 Tech (e títulos em `font-serif`, a serifa do sistema). Não
  usar no restante do site. A demonstração é medida em `cqw` (porcentagem da largura do próprio
  quadro), para mudar só de escala, como uma imagem.

## Scripts do navegador

- `Header.astro`: abre e fecha o menu do celular (`#menu-button`, `#mobile-menu`, em
  `MobileMenu.astro`); Esc fecha e devolve o foco ao botão. Depois dos primeiros pixels de
  rolagem, marca o cabeçalho com `data-scrolled` (fundo mais opaco e sombra; a altura não muda).
- `ContactForm.astro`: valida o formulário (`#contact-form`, com `novalidate`: a validação é do
  script, para que campos só com espaços contem como vazios e as mensagens sejam as de
  `contactForm.ts`) e abre o WhatsApp com a mensagem pronta (`buildQuoteMessage`). Campos
  opcionais vazios não entram na mensagem; a primeira linha vem do `data-opening` da opção
  escolhida, e a última cita a página (`data-page` do formulário). O campo de necessidade tem
  contador e limite (`needLimit`), sem `maxlength`: um texto acima do limite nunca é cortado; o
  contador mostra o excesso e o envio fica bloqueado até a pessoa ajustar. Para leitores de tela,
  o contador é lido com o campo (`aria-describedby`) e repetido numa região `aria-live` quando a
  pessoa para de digitar. Nada é enviado a servidor algum nem guardado no navegador. O parâmetro `?servico=` (nome do arquivo do serviço,
  ou `solucao-integrada`) deixa o assunto já selecionado; só vale um valor que corresponda
  exatamente a uma opção (`data-slug`), e qualquer outro mantém "Selecione uma opção".
- `ConsentBanner.astro` + `scripts/analytics.ts`: banner de consentimento e carregamento do GA4.

## Decisões

- **Domínio e caminhos.** O site fica na raiz de https://55techsolutions.com/ (`site` em
  `astro.config.mjs`, sem `base`). Canonical, Open Graph, sitemap, robots.txt e JSON-LD derivam
  de `site`; todo link interno passa por `url()`. O endereço antigo (`github.io/55-Tech`) só
  encaminha para o novo (ver `deployment.md`).
- **Estatísticas sem cookies.** O Cloudflare Web Analytics só é carregado com
  `cloudflareAnalyticsToken` preenchido em `site.ts`; a política de privacidade muda junto. A
  injeção automática da Cloudflare (Speed → Real user monitoring) fica desligada no painel.
- **Consentimento.** O GA4 só carrega com `ga4Id` preenchido em `site.ts` **e** aceite do visitante.
  A escolha fica no `localStorage` na chave `consentimento-analytics` (valores `aceito`/`recusado`).
  Essa chave é dado persistido no navegador dos visitantes e não deve ser renomeada.
- **Eventos.** Cliques são medidos por `data-event="event_name"` (delegação em `ConsentBanner.astro`).
  Eventos atuais: `quote_request_click` (botões que levam ao formulário de orçamento),
  `whatsapp_click`, `instagram_click`, `email_click`, `contact_form_submit`,
  `real_estate_nav_click` ("Para imobiliárias" no cabeçalho e no rodapé) e
  `real_estate_home_click` (botão da seção da home).
- **Contato.** A ação principal é "Solicitar orçamento", que leva ao formulário: `#contato` na
  home e `/contato/#formulario` nas demais páginas, com `?servico=` nas páginas de serviço e no
  bloco da Auditoria. "Falar no WhatsApp" é a alternativa direta, com a página de origem na
  mensagem pronta. Na página `/imobiliarias/`, os botões de WhatsApp usam uma mensagem própria
  (ver "Oferta para imobiliárias"). No cabeçalho, o botão mostra o rótulo completo a partir de 768 px,
  "Orçamento" entre 360 px e 767 px (com o ícone a partir de 640 px) (limite em `22.5rem`, para acompanhar o tamanho de letra do
  navegador) e fica só no menu abaixo disso.
- **Navegação.** Itens de `navigation` (`site.ts`) têm `label` e `path`: âncora (`'/#servicos'`)
  ou página (`'/servicos/'`). O item da página aberta recebe `aria-current="page"`. Um item pode
  ter `featured: true` (hoje, "Para imobiliárias"): no cabeçalho vira botão de contorno em
  gradiente, depois dos links e antes de "Solicitar orçamento", que continua o único botão
  preenchido; no menu do celular aparece em destaque, com a largura toda; no rodapé é um link
  comum. `event` define o `data-event` do clique.
- **Oferta para imobiliárias (Fase 5.1).** `/imobiliarias/` é uma oferta especializada, não uma
  mudança de posicionamento. A demonstração conceitual sempre mostra o aviso de
  `demoDisclaimer` (`realEstate.ts`), não tem links, botões nem formulários funcionais e é uma
  imagem só para leitores de tela (`role="img"` com descrição). Os botões de WhatsApp da página
  usam a mensagem `realEstateWhatsAppMessage`; o formulário é o de sempre e cita
  "página: Imobiliárias". A página declara JSON-LD `Service` (público: imobiliárias) e usa a
  imagem de compartilhamento própria (`ogImage` do `BaseLayout`; as demais páginas seguem com
  `og.png`).
- **Link contextual em serviços.** O campo opcional `relatedLink` (`lead`, `label`, `path`) de
  `src/content/services/*.md` acrescenta uma frase com link no fim do texto da página do serviço.
  Hoje só Sites Profissionais o usa, apontando para `/imobiliarias/`.
- **404** tem `noindex` e não declara canonical.
- **Páginas internas** têm trilha de navegação (`Breadcrumbs`, com JSON-LD BreadcrumbList).
  As de serviço também declaram JSON-LD `Service` pelo `structuredData` do `BaseLayout`.
  O `Organization` de todas as páginas declara `areaServed` (país em `coverage`, de `site.ts`).
- **Cards de serviço** são inteiramente clicáveis: o link fica no título e um pseudo-elemento
  cobre o card, mantendo um único link por card para leitores de tela.
- **URLs e âncoras públicas em português** (`/privacidade/`, `#servicos`, `#contato`...),
  porque são lidas por pessoas e buscadores; nomes técnicos em inglês.
- **Letra ampliada (A10, Fase 3).** Os pontos de quebra do Tailwind (`sm`, `md`, `lg`) são
  consultas de mídia em `rem` e só acompanham o tamanho de letra **inicial** do navegador. Quando
  o texto cresce por outro caminho (por exemplo, ampliação só de texto), eles não reagem. Por
  isso, os trechos que se sobrepunham usam também consultas de contêiner (`@container` com
  `@min-[…rem]` e `@max-[…rem]`), que medem a largura disponível em relação à letra real:
  - **cabeçalho:** a navegação completa (links, "Para imobiliárias" e orçamento) exige `lg`
    **e** contêiner ≥ 62rem (desde a Fase 5.1; antes, `md` e 46rem); entre `sm` com contêiner
    ≥ 39rem e esse ponto, "Para imobiliárias" fica na barra, ao lado do orçamento; abaixo, só no
    menu. O rótulo completo do botão de orçamento exige `md` **e** ≥ 46rem (desde a Fase 5.2); o botão some abaixo
    de 22,5rem de tela ou 21rem de contêiner. Se
    mesmo assim faltar espaço, o botão do menu desce para uma segunda linha (`flex-wrap`), sem
    reduzir o logo. Com o menu aberto e a letra grande, o cabeçalho fixo pode passar da altura da
    tela: ele tem altura máxima de uma tela (`max-h-dvh`) e rolagem interna (`overflow-y-auto`),
    para que todos os itens possam ser vistos, tocados e recebam foco visível;
  - **etapas** (`ProcessSteps`): 2 colunas com `sm` e ≥ 34rem; 5 colunas com `lg` e ≥ 58rem;
  - **diagrama de Soluções integradas:** os nomes só quebram no meio da palavra abaixo de 15rem;
  - **hero da home:** duas colunas com `lg` **e** contêiner ≥ 56rem; o H1 diminui para 2rem
    abaixo de 17rem de contêiner (letra muito ampliada no celular); os diferenciais ficam em 3
    colunas com `md` **e** ≥ 46rem.

  Os limites ficam um pouco abaixo dos pontos de quebra, já descontada uma barra de rolagem de
  até 17 px, para que nada mude com a letra normal. O `body` tem `overflow-wrap: break-word`: uma
  palavra que não cabe na largura quebra em vez de ser cortada ou cobrir o texto vizinho. Ao criar
  grades com várias colunas ou cabeçalhos novos, siga o mesmo padrão e confira com a letra do
  navegador em 200% (no Chrome: Configurações › Aparência › Tamanho da fonte › Personalizar).

## Estrutura-alvo (roteiro multipágina)

Planejada para as próximas fases, sujeita a aprovação a cada etapa:

- `src/content/` + `src/content.config.ts` (Content Collections) para blog, cases e páginas de serviço.
- Páginas: `/planos/`, `/cases/` e `/blog/`, quando houver conteúdo real (preços, clientes, artigos).

## Outros idiomas (planejamento, nada implementado)

O domínio `.com` prevê a expansão internacional. Quando houver versões em inglês e espanhol:

- O português continua na raiz (`/`); as traduções ficam em subpastas: `/en/` e `/es/`, no mesmo
  domínio. O Astro tem roteamento por idioma nativo (`i18n`, com `prefixDefaultLocale: false`).
- Cada versão tem `lang` próprio e `og:locale`; `hreflang` (com reciprocidade e `x-default`) só
  entra quando a página traduzida existir. Nada de páginas vazias.
- Sem redirecionamento automático por IP ou idioma do navegador: no máximo um seletor visível.
- Textos já ficam fora dos componentes (`src/data`, `src/content`), o que facilita traduzir.
  Os caminhos em português (`/servicos/`) não mudam; as traduções podem ter caminhos próprios
  (`/en/services/`).
