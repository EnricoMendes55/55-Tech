# Manutenção

## Primeira vez

```bash
npm install
npm run dev
```

O site abre em http://localhost:4321/ e recarrega a cada alteração.

## Tarefas comuns

**Mudar um texto** — o português continua em `src/data/` e `src/content/services/`. Depois de
mudar, atualize a mesma chave em `src/i18n/en/` e `src/i18n/es/` (e o Markdown em
`src/content/services/en/` e `es/`). Texto novo sem tradução faz o build falhar; texto alterado
não avisa, então revise os três.

**Preços** — `src/data/pricing.ts`, o único lugar com valores. São três tabelas: `oneOffPrices`
(projeto avulso), `monthlyPrices` (mensalidade por serviço; a Auditoria não tem) e `planPrices`
(planos 55 Essential, Growth e Prime: nome, mensalidade, cor, qual é o recomendado e o limite
de pequenos ajustes por mês). Cada uma
tem um valor por moeda (real, dólar e euro), sem conversão automática. Todos aparecem como "a
partir de". Um serviço novo precisa dos três valores nas duas primeiras tabelas.

**Planos mensais** — textos em `src/data/plans.ts` (e a mesma chave em `src/i18n/en/plans.ts` e
`es/plans.ts`): perfil de cada plano e três listas, `setup` (criado uma vez, na implantação),
`recurring` (todo mês) e `extras` (compostos à parte, fora do valor inicial). A home mostra os três
primeiros de `setup` e os quatro primeiros de `recurring`. O texto dos pequenos ajustes é montado
a partir de `pricing.ts` (`src/utils/plans.ts`). Também ficam ali a comparação, conteúdo de `/planos/`, perguntas e os avisos exibidos junto dos preços
(`commercial`). Não prometer uso ilimitado, resultado, desconto ou funcionalidade complexa como
incluída no valor inicial; condições contratuais (prazo, cancelamento, reajuste) ficam no
contrato.

**Página ou serviço novo** — além da página em português, registre o caminho traduzido em
`src/i18n/routes.ts` e crie os arquivos em `src/pages/en/` e `src/pages/es/`.

**Contatos e analytics** — `src/data/site.ts`.

- `whatsapp`: só dígitos, com DDI e DDD (oficial: `5548996232174`). Vazio: os botões de contato
  direto levam ao Instagram, o formulário não aparece e "Solicitar orçamento" leva à página
  `/contato/`.
- `email`: vazio = não aparece no site.
- `availability`: dias de atendimento e área de atuação, exibidos com os canais de contato.
- `coverage` (exportação separada no mesmo arquivo): `label` aparece no rodapé ("Atendimento 100%
  online no Brasil e no exterior.").
- `institution`: descrição oficial da empresa, usada nos dados estruturados.
- `linkedin`: endereço da página da empresa (só o final da URL).
- `ga4Id` e `cloudflareAnalyticsToken`: vazios, a ferramenta fica desligada; sem nenhum dos dois não
  há banner. Ligar ou trocar só com aprovação, junto com a política de privacidade (`analytics.md`).

**Títulos e descrições (SEO)** — páginas fixas em `src/data/pages.ts` (planos em `plans.ts`,
imobiliárias em `realEstate.ts`); serviços e artigos nos campos `seoTitle` e `seoDescription` do
Markdown. Sempre únicos e nos três idiomas.

**Artigos (Insights 55)** — ver `insights.md`.

**Formulário de orçamento** — rótulos, opções de prazo, orientações, nota, mensagens de erro e o
formato da mensagem do WhatsApp em `src/data/contactForm.ts`. O limite do campo de necessidade
(`needLimit`, 2.000 caracteres) e os textos do contador também ficam lá. As opções de serviço vêm de
`src/content/services/`. Os passos de "O que acontece em seguida" (`/contato/`) ficam em
`afterRequestSteps`, em `src/data/process.ts`.

**Botões de orçamento e contato** — rótulos e mensagens prontas em `src/utils/contact.ts`. Para
um novo botão de orçamento, use `getQuoteHref(idDoServiço)` e `quoteRequest.event`. Os nomes das
páginas citados na mensagem do WhatsApp ficam em `src/utils/pages.ts`.

**Editar um serviço ou a Auditoria Digital 55** — `src/content/services/<nome>.md`.
O cabeçalho entre `---` tem os campos curtos (título, resumo do card, objetivo, descrição para
buscadores de até 160 caracteres, `icon`, o ícone do serviço (um nome de
`src/components/ui/icons.ts`; outro nome faz o build falhar) e `combinesWith`, a lista de serviços
do bloco "Combina com", pelo nome do arquivo sem `.md`); abaixo dele vem o texto da página, em Markdown
(`## Título`, listas com `-`, `**negrito**`). Use aspas nos textos do cabeçalho. A mudança aparece
na home, em `/servicos/`, na página do serviço e no formulário.

**Adicionar um serviço** — copie um arquivo de `src/content/services/`, renomeie (o nome vira a
URL, em português e sem acentos: `novo-servico.md` → `/servicos/novo-servico/`) e ajuste
`order` e `number`. A grade mostra três cards por linha no computador: com um número de
serviços que não seja múltiplo de três, a última linha fica incompleta. Depois de publicada, não renomeie o arquivo: a URL muda e links quebram.

**Por onde começar (home e Serviços)** — `src/data/guide.ts`: etiqueta, título, descrição, as
situações e o fecho da seção `#por-onde-comecar`, e o link para ela no fim da seção Serviços. Cada situação leva
a um serviço (`target: { service: 'nome-do-arquivo' }`, o nome do arquivo em
`src/content/services` sem `.md`) ou à seção Soluções integradas da própria página
(`target: { section: 'solucoes-integradas' }`). O nome exibido no destino vem do título do
serviço; um nome de arquivo que não existe interrompe o build com erro. O guia orienta, não
é um questionário: cada situação é só um link.

**Etapas do processo e formatos de trabalho** — `src/data/process.ts`.

**Diferenciais (home e Quem somos)** — `src/data/about.ts`.

**Soluções integradas (home e Serviços)** — `src/data/solutions.ts`. A seção tem a âncora
`#solucoes-integradas`, usada pelo link "Como funciona" das páginas de serviço e pelo guia.
O link "Solicitar orçamento de uma solução integrada →" (`quoteLinkLabel`) abre o formulário com
"Mais de um serviço (solução integrada)" selecionado (`?servico=solucao-integrada`).

**Contratação (Serviços)** — `src/data/hiring.ts`: etiqueta, título, descrição e os cartões da
seção `#contratacao` de `/servicos/`. Só condições gerais: validade de proposta, percentuais,
prazos internos e regras de contrato ficam na proposta e no contrato.

**Perguntas frequentes (Contato)** — `src/data/faq.ts`: cada item tem `question` e `answer`. A
seção `#perguntas-frequentes` de `/contato/` usa `<details>`/`<summary>` nativos: abre e fecha
sem JavaScript e pelo teclado. Não há dados estruturados de FAQ. As perguntas de cada serviço ficam
no campo `faq` do Markdown.

**Equipe (Quem somos e home)** — `src/data/team.ts`. Só informações fornecidas e autorizadas
pela empresa. A foto fica em `src/assets/team/<nome>.jpg` (quadrada, rosto centralizado, cerca de
780 px, sem dados de localização) e é ligada pelo campo `photo`; sem ela, o card mostra as
iniciais (`initials`). A mesma
lista alimenta a seção `#equipe` de `/quem-somos/` (nome, cargo e descrição) e a prévia da seção
Sobre da home (só nome e cargo, com o link "Conheça a equipe →", em `teamPreview`). Os nomes da
equipe citados nas etapas de `/contato/` ficam em `src/data/process.ts`: ao mudar um nome ou
cargo, confira os dois arquivos.

Para esconder alguém sem apagar os dados, use `visible` no cadastro. O Sócio de Negócios está fora
do site: `showBusinessPartner = true`, em `team.ts`, traz de volta o card, a prévia da Home e a
frase sobre a negociação em `/contato/`.

**Itens do menu** — `navigation` em `src/data/site.ts`. Cada item tem `label` e `path`:
âncora da página inicial (`'/#servicos'`) ou página (`'/servicos/'`). O caminho é URL pública;
mudar quebra links já compartilhados. Header e rodapé leem a mesma lista. `featured: true` (no
máximo um item; hoje "Para imobiliárias") mostra o item como botão de destaque no cabeçalho.
Um item novo ocupa espaço: confira o cabeçalho em 1024 px, 768 px, 640 px, 375 px e 320 px e com
a letra ampliada (ver `architecture.md`, Letra ampliada).

**Oferta para imobiliárias (`/imobiliarias/` e seção `#imobiliarias` da home)** — todos os textos
em `src/data/realEstate.ts`: SEO, hero, modernização, demonstração, situações, soluções, processo,
perguntas frequentes, contato e a mensagem pronta do WhatsApp (`realEstateWhatsAppMessage`).
Escopo: sites e landing pages. Os imóveis vêm sempre do sistema que a imobiliária já usa (site
atual integrado, criador de sites do próprio sistema ou site novo conectado a ele); o site não tem
cadastro próprio de imóveis e a oferta não inclui sistema de gestão. Regras: nada de resultado
garantido, preço, prazo ou funcionalidade (a conexão com o sistema, por exemplo) como incluída sem
análise; as quatro condições para começar o desenvolvimento
(proposta aceita, contrato, entrada e materiais) não mudam; a demonstração é conceitual e o aviso
`demoDisclaimer` tem de continuar visível. Os textos fictícios da demonstração ficam em
`demoContent`.

**Fotos da demonstração** — `src/assets/real-estate/`, otimizadas pelo `astro:assets` (WebP em
várias larguras). Todas do Unsplash, "Uso gratuito sob a Licença da Unsplash"
(https://unsplash.com/license), baixadas em 06/12/2026:

| Arquivo                | Foto                                           | Autor                 | Página                                  |
| ---------------------- | ---------------------------------------------- | --------------------- | --------------------------------------- |
| `exterior-dusk.jpg`    | Casa moderna com grandes janelas ao entardecer | Michael Brown         | https://unsplash.com/photos/cUoXTLVFQ9M |
| `exterior-pool.jpg`    | Casa branca com piscina                        | Ярослав Алексеенко    | https://unsplash.com/photos/_TPTXZd9mOo |
| `exterior-terrace.jpg` | Casa térrea com piscina e vegetação            | Frames For Your Heart | https://unsplash.com/photos/2d4lAQAlbDA |
| `interior-view.jpg`    | Sala com janelas amplas                        | Caroline Badran       | https://unsplash.com/photos/aDtv0uDomA0 |
| `interior-living.jpg`  | Sala de estar clara                            | Minh Pham             | https://unsplash.com/photos/OtXADkUh3-I |

A licença dispensa crédito, mas o registro fica aqui. Para trocar uma foto, substitua o arquivo
mantendo o nome (largura de 1.000 px basta; 1.600 px para `exterior-dusk.jpg`), use só imagens
com licença comprovada ou próprias, nunca fotos de imóveis reais de terceiros sem autorização, e
atualize esta tabela.

**Imagem de compartilhamento** — `public/og.png` (todas as páginas) e
`public/og-imobiliarias.jpg` (`/imobiliarias/`, 1200 × 630 px, menos de 300 KB para a prévia do
WhatsApp). Outra página pode ter a sua com `ogImage="/arquivo.jpg"` no `BaseLayout`. A de
imobiliárias é gerada pelo modelo `tools/og/og-imobiliarias.html` com o Chrome instalado, sem
dependência (no Git Bash, na pasta do projeto):

```bash
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --screenshot="$(pwd -W)/og.png" "file:///$(pwd -W)/tools/og/og-imobiliarias.html"
```

Depois, converta para JPEG (qualidade ~84) e salve como `public/og-imobiliarias.jpg`. As redes
sociais guardam a prévia em cache: uma troca pode levar dias para aparecer.

**Composição de dispositivos do hero** — `src/assets/hero/hero-devices.png` (notebook, tablet e
celular com telas fictícias, legenda "Demonstração conceitual…" em `src/data/home.ts`) é gerada
pelo modelo `tools/hero/hero-mockup.html`, sem dependência, com o Chrome instalado (no Git Bash,
na pasta do projeto, depois do `npm install`, porque o modelo usa as fontes de `node_modules`):

```bash
node tools/hero/render.mjs
```

O comando gera as três versões (`hero-devices.png`, `-en.png` e `-es.png`). Os textos em inglês
e espanhol das telas ficam em `tools/hero/texts.mjs`; ao mudar um texto no modelo, mude a chave
correspondente lá (o script para com erro se não encontrar).

O script abre o modelo no Chrome sem janela, espera as fontes, recorta o palco (`#stage`) com
fundo transparente em 2× e grava o PNG (1700 × 1224 px). Para outro Chrome, use a variável
`CHROME_PATH`. O `astro:assets` converte o PNG em AVIF (com WebP de reserva) em cinco larguras;
o navegador baixa só uma, de 13 KB a 60 KB. Ao mudar textos das telas, mantenha empresas e
números fictícios e atualize o `alt` em `home.ts`.

**Ícones** — `src/components/ui/icons.ts` guarda o desenho (o conteúdo interno do `<svg>`) de
cada ícone, copiado de https://lucide.dev (licença ISC, aviso no topo do arquivo). Para
acrescentar um, copie os elementos internos do SVG da Lucide para uma nova chave e use
`<Icon name="nome" />`. Ícones são decorativos: o texto ao lado dá o significado.

**Área de conversão e rodapé** — textos da área "Vamos conversar sobre o seu projeto?" e dos itens
de confiança ("Análise da sua necessidade", "Proposta personalizada", "Sem compromisso") em
`src/data/conversion.ts`; colunas do rodapé em `src/components/layout/FooterColumns.astro` (os
serviços vêm de `src/content/services/`, os contatos de `site.ts`). Quais páginas mostram o
formulário compacto no rodapé é decidido pelas props `footerForm` e `joinFooter` do `BaseLayout`
(ver `architecture.md`, Decisões › Formulário no rodapé). Nunca ligue `footerForm` numa página que
já tem formulário: a página ficaria com dois.

**Ordem das seções da página inicial** — `src/pages/index.astro`.

**Criar uma página** — `src/pages/nome.astro` usando o `BaseLayout` com `title` e
`description` (modelo: `privacidade.astro`). Fica em `/nome/`.
Links para ela: `url('/nome/')`. Estrutura sugerida:

```astro
<BaseLayout title="Título" description="Descrição única da página." footerForm>
  <PageHero
    breadcrumbs={[{ label: 'Nome da página' }]}
    eyebrow="Etiqueta"
    title="Título da página"
    description="Frase de apoio."
  />
  <Section id="ancora" tone="alt">
    <SectionHeading eyebrow="Etiqueta" title="Título da seção" />
    ...
  </Section>
</BaseLayout>
```

Use `PageHero`, `Section`, `SectionHeading`, `Container`, `Card`, `IconBadge` e `Eyebrow` em vez de
repetir as classes de largura, espaçamento e borda. `footerForm` só se a página não tiver
formulário próprio.

**Link contextual numa página de serviço** — campo opcional `relatedLink` no cabeçalho do
Markdown (`lead`, `label` e `path`, caminho interno começando por `/`), exibido no fim do texto.
Exemplo em `sites-profissionais.md`.

**Medir um clique** — adicione `data-event="event_name"` (snake_case, inglês) ao link ou botão.
O evento só é enviado se o GA4 estiver ativo e o visitante tiver aceitado. Acrescente o nome à
tabela de `analytics.md`.

**Trocar as logos** — há duas, em `src/assets/brand/`, cópias sem edição dos arquivos oficiais
(PNG com fundo transparente). Substitua mantendo os nomes.

| Arquivo               | Original          | Onde aparece                                         |
| --------------------- | ----------------- | ---------------------------------------------------- |
| `logo-horizontal.png` | `Logo top 2.png`  | Cabeçalho, abertura da marca, imagem de imobiliárias |
| `logo-vertical.png`   | `Logo footer.png` | Rodapé e topo de Quem somos                          |

O favicon (`public/favicon.png`) e a imagem de compartilhamento (`public/og.png`) são arquivos à
parte.

**Movimento (Fase 5.3)** — "slide & fade" em cascata: cada elemento entra pelo lado ou de baixo,
com opacidade, e para exatamente no lugar; nada em loop. Visão geral em `architecture.md`
("Movimento").

- **Desligar:** em `src/scripts/motion/config.ts`, `enabled: false` desliga as entradas na
  rolagem. A abertura sai removendo `<BrandIntroScript />` e `<BrandIntro />` do `BaseLayout`.
  As entradas do topo são CSS: remover os atributos `data-enter` do componente.
- **Ajustar:** tempos, curva, distâncias e cascata em `src/styles/motion.css` (`:root`, com
  valores menores para o celular logo abaixo); os mesmos valores para as entradas na rolagem em
  `config.ts`. Mantenha os deslocamentos curtos (texto 24–40 px, imagem 32–48 px, de baixo
  12–20 px) e a duração entre 400 e 650 ms.
- **Animar uma seção nova:** só atributos no componente, sem script novo.
  - `data-reveal="left|right|up"`: o elemento entra ao chegar na tela.
  - `data-reveal-group="up"`: os filhos entram em sequência conforme chegam à tela; para
    escolher os itens, `data-reveal-items=":scope > ul > li"`.
  - `data-reveal-order="2"`: espera mais dois passos da cascata (para entrar por último).
  - Não coloque o atributo em um elemento fixo ao rolar (`sticky`): use um filho dele.
  - Componentes que recebem a entrada por prop: `ContactForm` (`reveal="right"`), `Button` e
    `Prose` (`data-reveal`).
  - `data-enter="left|right|up"` (ordem em `[--enter-i:N]`) e `data-enter-stagger="up"`
    (filhos em sequência, a partir de `[--stagger-start:N]`): entradas no carregamento, só para
    o que aparece no topo da página. No `PageHero`, o elemento do slot `aside` leva
    `data-enter="right"` no componente que o fornece.
  - Anime só `transform` e `opacity`, uma animação por elemento. Nada de desfoque animado,
    máscaras, parallax ou animações contínuas.
- **Regras:** o conteúdo é visível por padrão (o script só esconde o que está abaixo da tela);
  formulários nunca se movem depois de aparecer; Privacidade e 404 usam `motion="minimal"`.
- **Rever a abertura localmente:** `npm run dev` e abrir http://localhost:4321/?intro=1
  (`?intro=0` pula). Esse controle só existe no ambiente local e não vai para o build. No site
  publicado, ela aparece de novo numa aba nova.

## Padrões de nomes

| O quê                               | Idioma / formato   | Exemplo                       |
| ----------------------------------- | ------------------ | ----------------------------- |
| Componentes                         | inglês, PascalCase | `ServiceCard.astro`           |
| Arquivos de dados e utilitários     | inglês, camelCase  | `services.ts`, `contact.ts`   |
| Props, funções, variáveis, tipos    | inglês             | `eyebrow`, `getWhatsAppUrl()` |
| Classes CSS próprias, ids, `data-*` | inglês, kebab-case | `#contact-form`, `.glow-cyan` |
| Eventos de analytics                | inglês, snake_case | `whatsapp_click`              |
| URLs e âncoras públicas             | português          | `/privacidade/`, `#contato`   |
| Textos, comentários, docs, commits  | português          | "Adiciona página de cases"    |

Chaves já gravadas no navegador dos visitantes (ex.: `consentimento-analytics`) não são renomeadas.
O aceite dos cookies tem versão (`consentimento-analytics-versao`; ver `analytics.md`).

## Antes de commitar

```bash
npm run format
```

```bash
npm run check
```

```bash
npm run build
```

```bash
npm run check:links
```

- `format` reescreve os arquivos no padrão do Prettier (`format:check` só confere; é o que o CI roda).
- `check` precisa terminar com 0 erros, 0 avisos.
- `check:links` confere, depois do build, se todo link interno e toda âncora existem, e se todo
  `?servico=` corresponde a uma opção do formulário de destino.
- Conferir no `npm run dev` em 375 px e 1280 px e navegar por teclado no que mudou.
- Em mudanças de cabeçalho, grades ou títulos grandes, conferir também com a letra do navegador
  ampliada (150% e 200%): nada pode ficar cortado ou sobreposto. O padrão está em
  `architecture.md` (Decisões › Letra ampliada).

## Git

Trabalhe numa branch (`feat/...`, `fix/...`, `chore/...`) criada da `main` atualizada.
Push na `main` publica o site, então ela só recebe trabalho revisado.
