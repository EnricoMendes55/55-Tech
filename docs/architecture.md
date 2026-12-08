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

Sem React: a interatividade (menu do celular, formulário, consentimento, movimento) cabe em
poucos `<script>` em TypeScript, que o Astro empacota e otimiza.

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
    brand/              Logo completa oficial (abertura da marca), cópia sem edição do original
    real-estate/        Fotos da demonstração de /imobiliarias/ (Unsplash; créditos em maintenance.md)
  styles/global.css     Tailwind, tokens da marca (@theme), utilitários e estilos base
  styles/motion.css     Movimento: tokens de tempo e distância, entradas do topo e abertura da marca
  i18n/                 Idiomas, endereços traduzidos e traduções (en/, es/)
  views/                Corpo de cada página, comum aos três idiomas
  data/                 Conteúdo estruturado e tipado (em português, a base das traduções)
    site.ts             Nome, slogan, descrição, contatos, atendimento, atuação, analytics e menu
    contactForm.ts      Textos do formulário de orçamento e da mensagem que ele prepara
    about.ts            Diferenciais (home e /quem-somos/)
    conversion.ts       Área de conversão do rodapé e itens de confiança (rodapé, Contato da home
                        e /contato/)
    process.ts          Etapas do processo, passos depois do pedido de orçamento e formatos de trabalho
    solutions.ts        Textos da seção Soluções integradas (home e /servicos/)
    guide.ts            Guia "Por onde começar" (#por-onde-comecar): situações e destinos
    team.ts             Equipe de /quem-somos/ (#equipe) e prévia na seção Sobre da home
    hiring.ts           "Como funciona a contratação" (/servicos/#contratacao) e links para ela
    faq.ts              Perguntas frequentes (/contato/#perguntas-frequentes)
    realEstate.ts       Oferta para imobiliárias: textos de /imobiliarias/, da seção da home
                        (#imobiliarias), da demonstração conceitual e a mensagem do WhatsApp
    pages.ts            Títulos, descrições e textos das páginas (SEO nos três idiomas)
    pricing.ts          Todos os valores: projeto avulso, mensalidade por serviço e planos
    plans.ts            Planos mensais (home e /planos/) e avisos exibidos junto dos preços
  layouts/
    BaseLayout.astro    <head> (SEO, Open Graph, JSON-LD), Header, Footer e banner
  components/
    layout/             Estrutura: Container, Section, PageHero, Breadcrumbs, Prose, as partes do
                        rodapé (FooterCta, FooterColumns), BrandIntro e BrandIntroScript (abertura da marca) e
                        MotionScript (carrega a camada de movimento)
    ui/                 Peças genéricas: Button, Card, Eyebrow, SectionHeading, Icon, IconBadge,
                        HeroBackdrop, CampaignBackdrop
    sections/           Uma seção da página inicial por arquivo (Hero, Services, RealEstate, ...)
    real-estate/        Seções de /imobiliarias/ (Hero, Modernization, Showcase, Issues,
                        Solutions, Contact)
      demo/             DemoDesktop e DemoPhone: a demonstração conceitual (site fictício)
    plans/              PlanCard, PlanList, PlanGrid, PlanComparison e InfoCards (home e /planos/)
    Price, PriceNotes               Assinatura em destaque + projeto avulso; avisos dos valores
    Header, MobileMenu, Footer, ConsentBanner
    ServiceCard, ServiceGrid        Card de serviço; grade dos serviços + Auditoria em destaque
    ProcessSteps, WorkFormats       Etapas do processo; formatos de trabalho
    ContactChannels, ContactForm    Canais de contato; formulário que abre o WhatsApp (completo ou
                                    compacto, prop `compact`)
    TrustList                       Itens de confiança com ícone (Análise, Proposta, Sem compromisso)
    Differentiators, TeamAvatar     Diferenciais 2×2 com ícones; avatar de iniciais da equipe
    ServiceIconMosaic, ServiceEmblem  Elementos visuais do topo de /servicos/ e de cada serviço
    StartGuide                      Guia "Por onde começar" (#por-onde-comecar), na home e em /servicos/
    IntegratedSolutions             Seção Soluções integradas (#solucoes-integradas)
    TeamSection                     Seção Equipe de /quem-somos/ (#equipe)
    HiringTerms                     Seção Como funciona a contratação (#contratacao)
    Faq                             Perguntas frequentes com <details>/<summary> (#perguntas-frequentes);
                                    aceita outras perguntas por props (usado em /imobiliarias/)
  scripts/              Rodam no navegador
    analytics.ts        Consentimento, GA4, Cloudflare Web Analytics e eventos
    quoteMessage.ts     buildQuoteMessage(): texto do pedido de orçamento para o WhatsApp
    needCounter.ts      Contador de caracteres do campo de necessidade (build e navegador)
    motion/             Camada de movimento (Fase 5.3): config.ts (chaves e valores), index.ts
                        (inicia e trata falhas) e reveal.ts (entradas na rolagem)
  utils/
    url.ts              url() prefixa links internos; getCurrentState() calcula o aria-current
    contact.ts          Pedido de orçamento (quoteRequest, getQuoteHref) e contato direto
                        (getDirectContact, getContactAbout, getContactWithMessage) por WhatsApp/Instagram
    pages.ts            getPageName(): nome da página citado na mensagem do WhatsApp
    articles.ts         Artigos do Insights 55 (listagem, endereços, tempo de leitura)
    structuredData.ts   Nós Schema.org (empresa, site, página, ofertas)
    services.ts         getServices(), getAuditOffer(), getCombinedServices() e servicePath()
  pages/                Cada arquivo vira uma rota
    index.astro         Página inicial: só monta as seções
    servicos/index.astro    /servicos/: serviços, guia, soluções integradas, formatos e contratação
    servicos/[slug].astro   /servicos/<nome>/: uma página por arquivo de content/services
    quem-somos.astro    /quem-somos/
    contato.astro       /contato/
    imobiliarias.astro  /imobiliarias/: oferta especializada para imobiliárias (landing page)
    planos.astro        /planos/: tecnologia por assinatura (planos, comparação e perguntas)
    insights/           /insights/ e /insights/<artigo>/ (ver insights.md)
    privacidade.astro   Política de privacidade
    404.astro           Página não encontrada (noindex)
    robots.txt.ts       Gera o robots.txt apontando para o sitemap
    en/, es/            As mesmas páginas em inglês e espanhol
```

## Fluxo

`src/content/` e `src/data/` → componentes → páginas (`src/pages/`) → HTML estático em `dist/`.

- **Texto longo com corpo** (páginas de serviço e artigos; no futuro, cases) fica em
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

| Componente            | Uso                                                                                                                                                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `layout/Container`    | Largura máxima e margens laterais. `width="reading"` para textos longos; `as` troca a tag.                                                                                                                                                                                |
| `layout/Section`      | Seção de página: Container + espaçamento vertical. `id` é a âncora pública. `tone`: `default`, `alt` (faixa alternada), `spotlight` (foco de luz violeta) ou `band` (faixa com bordas). `spacing`: `compact`, `default` ou `loose`. `class` vai para o Container interno. |
| `layout/PageHero`     | Topo das páginas internas: trilha (`breadcrumbs`, opcional), etiqueta, `<h1>` (com `titleHighlight` em gradiente), descrição, `icon`; o slot padrão recebe as ações e o slot `aside` um elemento à direita. `variant="simple"` (Privacidade) tira o fundo com brilho.     |
| `ui/Card`             | Superfície padrão (`surface-card`, borda stroke, cantos). Padding fica com quem usa. `as="a"` com `href` faz do card inteiro um link; `interactive` faz o card subir e acender ao passar o mouse (sem animação com `prefers-reduced-motion`).                             |
| `ui/IconBadge`        | Ícone dentro de um selo arredondado. `size` (`sm`, `md`, `lg`, `xl`), `tone` (`outline`, borda em gradiente; `solid`, preenchido). Decorativo (`aria-hidden`).                                                                                                            |
| `ui/CampaignBackdrop` | Fundo das áreas de campanha para imobiliárias: violeta profundo, foto da casa ao entardecer dissolvida e linhas de luz. Pai com `relative isolate overflow-hidden bg-deep-violet`; `priority` quando aparece no topo.                                                     |
| `ui/Eyebrow`          | Etiqueta mono ciano acima de títulos.                                                                                                                                                                                                                                     |
| `ui/SectionHeading`   | Etiqueta + `<h2>` + descrição das seções. `layout="split"` põe a descrição ao lado do título no computador; `size` (`md`, `lg`); `headingTag` troca o nível do título.                                                                                                    |
| `ui/Button`           | Link com aparência de botão (`primary`/`secondary`), com `event` para analytics; `size` (`md`/`lg`) e `icon` (+ `iconPosition`) opcionais.                                                                                                                                |
| `ui/Icon`             | Ícone SVG decorativo (`aria-hidden`) pelo nome (`name`); os desenhos ficam em `ui/icons.ts` (Lucide, licença ISC no arquivo).                                                                                                                                             |
| `ui/HeroBackdrop`     | Fundo decorativo dos heróis (brilhos). O pai precisa de `relative` e `overflow-hidden`. `variant`: `home`, `page` (padrão) ou `subtle`.                                                                                                                                   |

## Estilos

- **Tokens** no bloco `@theme` de `global.css`: `--color-deep-black`, `--color-midnight`,
  `--color-surface`, `--color-cyan`, `--color-violet`, `--color-pink`, `--color-lavender`,
  `--color-ice`, `--color-muted`, `--color-stroke` (bordas de cards e controles, contraste 3:1),
  `--color-deep-violet` (fundo das áreas de campanha para imobiliárias, Fase 5.2) e as fontes `--font-display`, `--font-sans`, `--font-mono`.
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
- **Superfícies (Fase 5.2):** `surface-card` (degradê discreto dos cards) e `bg-spotlight`
  (fundo com foco de luz das seções `tone="spotlight"` e da área de conversão do rodapé).
  `border-brand-gradient` usa `--fill` como fundo interno (padrão: midnight).
- **Margens laterais** (`Container`): 20 px no celular, 32 px a partir de 640 px e 48 px a partir
  de 1024 px, para a largura de 80rem não encostar nas bordas.
- **Ícones:** `ui/icons.ts` reúne os desenhos (Lucide, ISC). O tipo `IconName` vem das chaves
  desse arquivo; o schema dos serviços aceita só esses nomes no campo `icon`.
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
  As opções estão em dois grupos, planos (`?servico=plano-essential`, `plano-growth`,
  `plano-prime`) e serviços. No formulário completo há um campo opcional "Como pretende
  contratar?" (avulso, mensal ou não sei), que some quando um plano é escolhido.
- `ConsentBanner.astro` + `scripts/analytics.ts`: consentimento, GA4, Cloudflare e eventos
  (ver `analytics.md`).
- `layout/BrandIntroScript.astro`: script em linha no `<head>` que decide se mostra a abertura
  da marca (`layout/BrandIntro.astro`, só a marcação) e a encerra por interação; ver "Movimento".
- `layout/MotionScript.astro` + `scripts/motion/`: entradas na rolagem; ver "Movimento".

## Decisões

- **Formulário no rodapé (Fase 5.2).** Cada página tem no máximo um formulário (`#contact-form`).
  A regra é explícita, por props do `BaseLayout`, nunca por detecção:
  - `footerForm`: o rodapé abre com a área de conversão (`FooterCta`) e o formulário compacto
    (nome, serviço de interesse e "O que você precisa?"). Usado em `/servicos/`, nas páginas de
    serviço e da Auditoria e em `/quem-somos/`, que não têm formulário próprio;
  - `joinFooter`: a página termina com a própria seção de contato (Home), que se emenda no rodapé;
  - sem nenhuma das duas: rodapé institucional só (`/contato/` e `/imobiliarias/`, que já têm o
    formulário completo, Privacidade e 404).
    O formulário compacto usa o mesmo script e a mesma mensagem do completo; os campos que ele não
    tem simplesmente não entram na mensagem.

- **Domínio e caminhos.** O site fica na raiz de https://55techsolutions.com/ (`site` em
  `astro.config.mjs`, sem `base`). Canonical, Open Graph, sitemap, robots.txt e JSON-LD derivam
  de `site`; todo link interno passa por `url()`. O endereço antigo (`github.io/55-Tech`) só
  encaminha para o novo (ver `deployment.md`).
- **Analytics com consentimento.** GA4 (direto, sem Google Tag Manager) e Cloudflare Web Analytics
  só carregam com o identificador preenchido em `site.ts`, aceite do visitante e no domínio oficial.
  Eventos por `data-event="event_name"`, sem dados pessoais. Detalhes em `analytics.md`.
- **SEO e dados estruturados.** Cada página passa `title` e `description` próprios ao `BaseLayout`
  (nos três idiomas), que monta canonical, `hreflang`, Open Graph e **um único** JSON-LD `@graph`:
  `OnlineBusiness` (`/#organization`, o mesmo em todos os idiomas), `WebSite`, a `WebPage` (ou
  `AboutPage`, `ContactPage`, `CollectionPage`) e o que a página acrescentar: `Service` com preços
  iniciais (`minPrice`), `OfferCatalog`, `BlogPosting`, `ItemList` e `BreadcrumbList`. Os nós ficam
  em `src/utils/structuredData.ts`. Não usar `Product`, `Review` ou `AggregateRating`, nem
  cidade, endereço ou dados societários não confirmados. Dados estruturados não garantem destaque
  no Google.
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
  "página: Imobiliárias". A página declara um `Service` no JSON-LD (público: imobiliárias) e usa a
  imagem de compartilhamento própria (`ogImage` do `BaseLayout`; as demais páginas seguem com
  `og.png`).
- **Link contextual em serviços.** O campo opcional `relatedLink` (`lead`, `label`, `path`) de
  `src/content/services/*.md` acrescenta uma frase com link no fim do texto da página do serviço.
  Hoje só Sites Profissionais o usa, apontando para `/imobiliarias/`.
- **404** tem `noindex` e não declara canonical.
- **Páginas internas** têm trilha de navegação (`Breadcrumbs`, com JSON-LD BreadcrumbList).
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
  - **etapas** (`ProcessSteps`): linha do tempo vertical; com `layout="stepper"` (padrão), etapas
    lado a lado com `lg` e ≥ 58rem; `layout="timeline"` é sempre vertical (/contato/);
  - **títulos de seção** com `layout="split"` e colunas de páginas internas: ≥ 56rem;
  - **diagrama de Soluções integradas:** os nomes só quebram no meio da palavra abaixo de 15rem;
  - **hero da home:** duas colunas com `lg` **e** contêiner ≥ 56rem; o H1 diminui para 2rem
    abaixo de 17rem de contêiner (letra muito ampliada no celular); os diferenciais ficam em 3
    colunas com `md` **e** ≥ 46rem.

  Os limites ficam um pouco abaixo dos pontos de quebra, já descontada uma barra de rolagem de
  até 17 px, para que nada mude com a letra normal. O `body` tem `overflow-wrap: anywhere` (desde a Fase 5.2;
  antes `break-word`): uma palavra que não cabe na largura quebra em vez de ser cortada, cobrir o
  texto vizinho ou alargar cards e colunas a ponto de criar rolagem lateral. Ao criar
  grades com várias colunas ou cabeçalhos novos, siga o mesmo padrão e confira com a letra do
  navegador em 200% (no Chrome: Configurações › Aparência › Tamanho da fonte › Personalizar).

## Evolução visual (Fase 5.2, publicada em 07/12/2026)

Novo sistema visual (ícones, selos, superfícies, tons de seção), hero com a composição de
dispositivos, campanha para imobiliárias, rodapé com área de conversão e formulário compacto e
`PageHero` nas páginas internas. Textos comerciais, URLs, âncoras e metadados não mudaram.

**Limitações aceitas na aprovação:**

- O maior elemento do topo passou a ser uma imagem (o mockup na Home e a foto de campanha em
  `/imobiliarias/`): o LCP no celular subiu (produção: cerca de 1,4 s; Lighthouse 98–100).
- No celular, a demonstração da seção de imobiliárias da Home fica pequena (ilustrativa, com o
  aviso legível).
- Em 1024 px, os botões do hero ficam um embaixo do outro.
- No celular, as colunas do rodapé ficam empilhadas e o rodapé é longo.
- CSS comprimido cerca de 3,4 KB maior e HTML da Home cerca de 7 KB maior que antes.

**Melhorias futuras possíveis (sem compromisso, cada uma com aprovação):**

- Colunas "Soluções" e "Institucional" lado a lado no rodapé do celular.
- Composição própria da seção de imobiliárias para o celular.
- Pendências anteriores à fase: HSTS e estatísticas de acesso (ver `deployment.md`).

## Movimento (Fase 5.3, publicada em 07/12/2026)

Linguagem "slide & fade" em cascata: cada elemento começa transparente e um pouco deslocado (pelo
lado ou de baixo) e desliza até a posição original enquanto ganha opacidade, com a curva
`cubic-bezier(0.22, 1, 0.36, 1)`. Só `transform` e `opacity`; nada fica em loop. Menos efeitos,
bem executados: sem máscaras, desfoque animado, parallax ou rolagem suave por script.
Ajustes e manutenção em `maintenance.md` ("Movimento").

**Peças**

| Peça                               | O que faz                                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| `layout/BrandIntro.astro`          | Abertura da marca: logo oficial completa sobre o deep black, só na 1ª página da sessão           |
| `layout/BrandIntroScript.astro`    | Script mínimo no `<head>`: decide se mostra a abertura, liga a logo e encerra por interação      |
| `styles/motion.css`                | Tokens (tempos, curvas, distâncias), entradas do topo (`data-enter`) e a coreografia da abertura |
| `scripts/motion/` (`MotionScript`) | Entradas na rolagem (`data-reveal`, `data-reveal-group`)                                         |

**Decisões**

- **Sem bibliotecas:** CSS, Web Animations API e IntersectionObserver fazem as entradas no
  compositor do navegador. Nenhuma dependência nova. Se um efeito futuro exigir o GSAP, ele
  entra por trás dos mesmos atributos `data-*`, sem mudar os componentes.
- **Rolagem nativa (revisão do Bloco A):** o Lenis e o parallax foram removidos. Medido no
  Chrome, o Lenis atrasava a resposta da roda em cerca de 350 ms e passava a rolagem para a
  thread principal (3 a 4 vezes mais trabalho por quadro); o parallax recalculava estilos a cada
  quadro. Com a rolagem nativa, ela é feita pelo compositor e continua fluida com a página ocupada.
- **Conteúdo visível por padrão:** o HTML e o CSS mostram tudo; o script esconde só o que está
  abaixo da tela ao iniciar. Se falhar, nada fica invisível (erros revelam tudo de uma vez). Um
  elemento que recebe foco pelo teclado aparece na hora.
- **Abertura sem espera:** dura no máximo cerca de 1,1 s, não espera carregamento nem mostra
  porcentagem. Só aparece com JavaScript, sem movimento reduzido nem economia de dados, sem
  âncora no endereço e fora do voltar/avançar; é pulada se a logo não estiver pronta em 200 ms.
  Qualquer tecla, clique, toque ou roda encerra. A saída é uma animação CSS com uma trava de
  1,1 s: mesmo que o script pare, a camada some sozinha e o topo é liberado (animação
  `intro-release` no `<html>` + consulta `@container style`). A logo sai antes de o topo entrar:
  as duas coisas nunca aparecem juntas. A decisão fica no `<head>` (um script no meio do `<body>`
  fazia o navegador pintar a página aos pedaços). A logo só é baixada nas visitas com abertura.
- **Compositor:** cada elemento animado tem uma única animação, só de `transform` e `opacity`
  (nada de `visibility` ou variáveis nas mesmas animações), para o navegador rodá-las fora da
  thread principal. Preenchimento `backwards`: ao terminar, o elemento volta exatamente ao CSS
  original (sem camada ou `transform` residual).
- **Logo:** sempre o arquivo oficial (`assets/brand/logo-horizontal.png`, fundo transparente),
  como uma única imagem. AVIF de 1.152 px, qualidade 80, com o PNG original para navegadores sem
  AVIF. Os efeitos (opacidade, escala de 0,96 a 1 e a linha de luz abaixo) são externos e
  temporários.
- **Entradas na rolagem (Bloco B):** em duas colunas, o texto vem da esquerda e o elemento
  visual da direita; grades e listas sobem. O que chega à tela junto entra em cascata (até 4
  passos). Só é escondido o que está totalmente abaixo da tela ao iniciar; a seção de um link com
  âncora e o fim da página que nunca chegaria ao ponto de entrada ficam sempre visíveis. Focar um
  campo termina a entrada na hora. `main` e `footer` usam `overflow-x: clip` para os
  deslocamentos laterais não criarem rolagem.
- **Topo das páginas internas:** a mesma cascata do hero da Home (`PageHero` e o topo de
  `/imobiliarias/`). Quando a abertura da marca aparece numa página interna, o `PageHero` já fica
  pronto por baixo dela, para o título não esperar para ser desenhado.
- **Custo conhecido:** onde o título ou a imagem principal começam transparentes, o LCP medido
  pelo Chrome só os registra ao fim da animação (cerca de 0,7 a 0,8 s numa navegação sem
  abertura). Se isso passar a importar, a saída é o título só deslizar, sem fade.
- **Sem transições entre páginas** (View Transitions): competiriam com a entrada do topo.
- **Celular:** deslocamentos menores (20–24 px pelos lados, 12 px de baixo) e cascata de 60 ms.
- **Movimento reduzido:** sem abertura nem entradas, inclusive se a preferência mudar durante a
  visita.
- **Privacidade e 404:** `motion="minimal"` no `BaseLayout`, sem abertura e sem script.

## Estrutura-alvo (roteiro multipágina)

Planejada para as próximas fases, sujeita a aprovação a cada etapa:

- `src/content/` + `src/content.config.ts` (Content Collections) para cases.
- Página `/cases/`, quando houver conteúdo real de clientes.

## Idiomas e moedas (Fase 6)

O site existe em português (raiz), inglês (`/en/`) e espanhol (`/es/`), sempre no mesmo domínio.

- **Textos.** O português de `src/data/` é a base. `src/i18n/en/` e `src/i18n/es/` têm só as
  traduções, aplicadas por `translate()` (`src/i18n/translate.ts`): um texto sem tradução faz o
  build falhar, então não há página com idioma misturado. Ícones, âncoras, caminhos, eventos e
  contatos vêm sempre da base. Os serviços têm um Markdown por idioma
  (`src/content/services/`, `.../en/` e `.../es/`, com o mesmo nome de arquivo).
- **Leitura.** Componentes usam `useContent(Astro.url)`, que devolve o idioma e os textos.
- **Endereços.** `src/i18n/routes.ts` traduz os caminhos (`/servicos/` → `/en/services/`,
  `/es/servicios/`); as âncoras (`#contato`) são as mesmas nos três. Links internos usam
  `link(caminhoEmPortugues, locale)`.
- **Páginas.** O corpo de cada página está em `src/views/`; os arquivos de `src/pages/`,
  `src/pages/en/` e `src/pages/es/` só escolhem a rota.
- **SEO.** `lang`, `og:locale`, canonical próprio e `hreflang` recíproco com `x-default`. Sem
  redirecionamento por IP ou idioma do navegador.
- **404.** A integração `localized404` (`astro.config.mjs`) grava `dist/en/404.html` e
  `dist/es/404.html`; a Cloudflare serve o `404.html` mais próximo.
- **Preços.** `src/data/pricing.ts`, sem conversão por câmbio (planos e assinaturas incluídos;
  não há pagamento nem cobrança no site). O HTML traz as três moedas e o CSS
  mostra a de `<html data-currency>`. Padrão: real em português, dólar em inglês e espanhol. A
  escolha do visitante fica no `localStorage` (`currency-choice`), aplicada por um script inline
  antes da pintura.
- **Seletor.** `PreferencesButton` (engrenagem) abre `PreferencesDialog` (um `<dialog>` nativo,
  com as bandeiras de `src/assets/flags/` nos idiomas). O botão fica no
  cabeçalho a partir de 768 px e no menu abaixo disso. Sem JavaScript, o botão e o seletor de
  moeda somem; os links de idioma continuam no rodapé.
