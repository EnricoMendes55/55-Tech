// Oferta especializada para imobiliárias: textos da página /imobiliarias/ e da seção da Home
// (#imobiliarias). É uma oferta a mais da 55 Tech, não uma mudança de posicionamento.
// Regras dos textos: nada de resultado garantido, preço, prazo ou funcionalidade incluída sem
// análise; a demonstração é conceitual e precisa continuar identificada como tal.
// Escopo: sites e landing pages. Os imóveis vêm sempre do sistema que a imobiliária já usa; o site
// não tem cadastro próprio de imóveis e a 55 Tech não oferece sistema de gestão nesta oferta.
import type { IconName } from '../components/ui/icons';

export interface RealEstateItem {
  title: string;
  description: string;
  /** Ícone (nome de src/components/ui/icons.ts). */
  icon?: IconName;
}

export interface RealEstateSolution extends RealEstateItem {
  /** Serviço relacionado (nome do arquivo em src/content/services, sem `.md`), com link. */
  service?: string;
}

/** Caminho público da página (URL em português, não renomear sem redirecionamento). */
export const realEstatePath = '/imobiliarias/';

export const realEstateSeo = {
  title: 'Sites para Imobiliárias: Criação e Modernização',
  description:
    'Criação e modernização de sites para imobiliárias. Valorize seus imóveis, fortaleça sua marca e facilite o contato com potenciais clientes.',
  /** Imagem de compartilhamento própria (public/), 1200 × 630 px. */
  ogImage: '/og-imobiliarias.jpg',
  /** Dados estruturados `Service`. */
  serviceName: 'Sites para imobiliárias',
  serviceType: 'Criação e modernização de sites para imobiliárias',
  audience: 'Imobiliárias',
};

/** Mensagem pronta do WhatsApp nos botões da página (identifica a origem do contato). */
export const realEstateWhatsAppMessage =
  'Olá! Conheci as soluções da 55 Tech para imobiliárias e gostaria de conversar sobre a modernização ou criação de um site.';

/** Aviso obrigatório em toda demonstração visual. */
export const demoDisclaimer =
  'Demonstração conceitual. Não representa um cliente, imóvel ou projeto real.';

/** Seção da Home. */
export const realEstateHome = {
  anchor: 'imobiliarias',
  eyebrow: 'Soluções para imobiliárias',
  title: 'Sua imobiliária merece uma presença digital à altura dos seus imóveis.',
  description:
    'Modernizamos sites imobiliários e desenvolvemos novas experiências digitais para valorizar seus imóveis, fortalecer sua marca e facilitar o contato com potenciais clientes.',
  highlights: [
    'Modernização do site atual ou desenvolvimento de um novo.',
    'Apresentação profissional dos imóveis.',
    'Experiência intuitiva no celular e no computador.',
  ],
  ctaLabel: 'Conheça nossas soluções para imobiliárias',
  ctaEvent: 'real_estate_home_click',
};

/** A. Hero da página. */
export const realEstateHero = {
  breadcrumb: 'Para imobiliárias',
  eyebrow: '55 Tech para imobiliárias',
  /** O título é `titleStart` + `titleHighlight` (este em gradiente). */
  titleStart: 'Transformamos sites imobiliários em',
  titleHighlight: 'experiências digitais de alto padrão.',
  description:
    'Modernizamos seu site ou desenvolvemos uma nova presença digital, valorizando seus imóveis, fortalecendo sua marca e facilitando o contato com potenciais clientes.',
  primaryCta: 'Quero modernizar meu site',
  secondaryCta: 'Falar com um especialista',
  /** Completa o nome acessível do botão secundário ("… pelo WhatsApp"), que abre o WhatsApp. */
  secondaryCtaHint: 'pelo WhatsApp',
  tags: ['Modernização de sites', 'Desenvolvimento personalizado', 'Identidade visual'],
  /** Ícones das ofertas acima, na mesma ordem (nomes de src/components/ui/icons.ts). */
  tagIcons: ['sparkles', 'code-xml', 'pen-tool'] satisfies IconName[],
};

/** B. Modernização de sites existentes (logo depois do hero: é a oferta principal). */
export const realEstateModernization = {
  anchor: 'modernizacao',
  eyebrow: 'Modernização',
  title: 'Sua imobiliária não precisa começar do zero.',
  description:
    'Se a imobiliária já tem um site, o primeiro passo é entender o que existe hoje. Avaliamos a plataforma, o conteúdo e a experiência atual e indicamos o caminho mais adequado: modernizar o que já funciona ou construir um novo site.',
  points: [
    {
      title: 'Avaliação da plataforma atual',
      icon: 'scan-search',
      description:
        'Entendemos como o site foi construído, o que a plataforma permite e o que pode ser aproveitado.',
    },
    {
      title: 'Apresentação visual renovada',
      icon: 'sparkles',
      description: 'Um visual atual, coerente com a marca e com o padrão dos imóveis oferecidos.',
    },
    {
      title: 'Navegação mais clara',
      icon: 'map',
      description:
        'Menus, buscas e páginas reorganizados para o visitante chegar mais rápido ao que procura.',
    },
    {
      title: 'Imóveis valorizados',
      icon: 'image',
      description: 'Fotos em destaque e informações organizadas em cada anúncio.',
    },
    {
      title: 'O que funciona pode ficar',
      icon: 'shield-check',
      description:
        'Estruturas e funcionalidades existentes podem ser preservadas, quando isso for tecnicamente viável.',
    },
    {
      title: 'Um site novo, quando for melhor',
      icon: 'rocket',
      description:
        'Se modernizar não for o caminho mais adequado, propomos o desenvolvimento de um novo site.',
    },
  ] satisfies RealEstateItem[],
  note: 'Nem toda plataforma permite alterações ou reaproveitamento. A viabilidade é avaliada caso a caso, antes da proposta.',
  auditLink: {
    lead: 'Quer um diagnóstico detalhado do site atual?',
    label: 'Conheça a Auditoria Digital 55 →',
  },
};

/** C. Demonstração visual. Os textos de dentro da demonstração ficam em `demoContent`. */
export const realEstateShowcase = {
  anchor: 'demonstracao',
  eyebrow: 'Demonstração',
  title: 'Como os imóveis podem ser apresentados.',
  description:
    'Uma demonstração das possibilidades de um site imobiliário moderno: fotos em destaque, informações organizadas e contato a um toque, com uma identidade própria da imobiliária.',
  /** Nome acessível da composição (as partes internas ficam ocultas para leitores de tela). */
  /** Nome acessível da composição da Home (computador na versão compacta e celular). */
  homeImageLabel:
    'Demonstração conceitual de um site imobiliário: no computador, a página inicial com uma foto em destaque e a busca de imóveis; no celular, a página de um imóvel com fotos, características e botões de contato.',
  /** Nome acessível da miniatura (só o celular). */
  phoneLabel:
    'Demonstração conceitual de um site imobiliário no celular: a página de um imóvel com fotos, características e botões de contato.',
  imageLabel:
    'Demonstração conceitual de um site imobiliário: no computador, página inicial com busca e imóveis em destaque; no celular, a página de um imóvel com fotos, características e botões de contato.',
};

/**
 * Conteúdo fictício da demonstração. Identidade visual própria ("Sua Imobiliária") para mostrar
 * a personalização; sem nomes, endereços ou preços reais e sem links ou formulários funcionais.
 */
export const demoContent = {
  brand: 'Sua Imobiliária',
  nav: ['Comprar', 'Alugar', 'Lançamentos', 'Contato'],
  headerCta: 'Fale com um corretor',
  headline: 'Encontre o imóvel que combina com o seu momento.',
  search: ['Comprar', 'Casa', 'Bairro', 'Quartos'],
  searchButton: 'Buscar',
  featuredTitle: 'Imóveis em destaque',
  viewAll: 'Ver todos →',
  /** Texto da barra de endereço do navegador fictício. */
  addressBar: 'demonstração conceitual',
  listings: [
    { title: 'Casa com piscina', details: '4 quartos · 3 vagas · 320 m²' },
    { title: 'Casa térrea moderna', details: '3 quartos · 2 vagas · 240 m²' },
    { title: 'Apartamento com vista', details: '3 quartos · 2 vagas · 160 m²' },
  ],
  location: 'Bairro Exemplo',
  price: 'Valor sob consulta',
  detail: {
    title: 'Apartamento com varanda',
    location: 'Bairro Exemplo',
    features: ['3 quartos', '2 vagas', '140 m²'],
    text: 'Sala integrada, varanda e muita luz natural.',
    primary: 'Agendar visita',
    secondary: 'Conversar no WhatsApp',
  },
};

/** D. Situações comuns. */
export const realEstateIssues = {
  anchor: 'situacoes',
  eyebrow: 'Situações comuns',
  title: 'Quando o site não acompanha a qualidade da imobiliária.',
  description:
    'Bons imóveis e um bom atendimento nem sempre aparecem na presença digital. Alguns sinais de que ela pode estar ficando para trás:',
  items: [
    {
      title: 'Aparência desatualizada',
      icon: 'clock',
      description:
        'O visual envelheceu e já não transmite a confiança que a imobiliária construiu.',
    },
    {
      title: 'Difícil de usar no celular',
      icon: 'smartphone',
      description:
        'Textos pequenos, botões apertados e páginas que não se ajustam à tela, justamente onde muita gente procura imóveis.',
    },
    {
      title: 'Imóveis pouco valorizados',
      icon: 'image',
      description: 'Fotos pequenas, informações espalhadas e anúncios que não despertam interesse.',
    },
    {
      title: 'Navegação confusa',
      icon: 'map',
      description:
        'Quem visita não encontra com facilidade o tipo de imóvel ou a região que procura.',
    },
    {
      title: 'Contato escondido',
      icon: 'phone',
      description: 'Falar com um corretor exige cliques demais, ou o caminho não fica claro.',
    },
    {
      title: 'Marca que não representa a empresa',
      icon: 'badge-check',
      description:
        'A presença digital não reflete o padrão do atendimento e dos imóveis oferecidos.',
    },
  ] satisfies RealEstateItem[],
};

/** E. Soluções e benefícios. */
export const realEstateSolutions = {
  anchor: 'solucoes',
  eyebrow: 'Soluções',
  title: 'Sites para imobiliárias, do design ao contato.',
  description:
    'Aplicamos os serviços da 55 Tech ao dia a dia de uma imobiliária. Cada projeto é definido conforme as necessidades e o momento da empresa.',
  items: [
    {
      title: 'Design moderno e profissional',
      icon: 'palette',
      description:
        'Um visual atual e coerente, que transmite credibilidade desde o primeiro acesso.',
    },
    {
      title: 'Imóveis em destaque',
      icon: 'house',
      description:
        'Páginas pensadas para apresentar fotos, características e diferenciais de cada imóvel com clareza.',
    },
    {
      title: 'Experiência no celular',
      icon: 'smartphone',
      description: 'Leitura, fotos e botões ajustados a qualquer tamanho de tela.',
    },
    {
      title: 'Navegação intuitiva',
      icon: 'mouse-pointer-click',
      description:
        'Uma organização que ajuda o visitante a encontrar o que procura com menos cliques.',
    },
    {
      title: 'Identidade visual',
      icon: 'pen-tool',
      description:
        'Criação ou atualização da marca da imobiliária, para uma apresentação consistente em todos os canais.',
      service: 'identidade-visual',
    },
    {
      title: 'Contato facilitado',
      icon: 'message-circle',
      description: 'Caminhos claros até o WhatsApp, o formulário ou o telefone da imobiliária.',
    },
    {
      title: 'SEO e visibilidade digital',
      icon: 'search',
      description:
        'Estrutura técnica e conteúdo preparados para os buscadores, com indicadores que dá para acompanhar.',
      service: 'crescimento-e-visibilidade-digital',
    },
    {
      title: 'Landing pages para lançamentos',
      icon: 'megaphone',
      description: 'Páginas focadas em um empreendimento ou campanha, com contato direto.',
      service: 'landing-pages',
    },
    {
      title: 'Soluções personalizadas',
      icon: 'settings-2',
      description:
        'Escopo definido com você: do ajuste de um site existente a um site novo conectado ao sistema da imobiliária.',
    },
  ] satisfies RealEstateSolution[],
  serviceLinkLabel: 'Conheça o serviço',
  note: 'Esses são os objetivos de cada projeto, não garantias de resultado. Posição no Google, número de contatos e vendas dependem de fatores que nenhuma empresa controla, como mercado, concorrência e atendimento.',
};

/** F. Processo. As condições comerciais são as gerais da 55 Tech (src/data/hiring.ts). */
export const realEstateProcess = {
  /** Links abaixo do processo: Auditoria e artigo de apoio (os caminhos ficam na página). */
  related: [
    'Prefere começar por um diagnóstico? Conheça a Auditoria Digital 55 →',
    'Leia: 7 sinais de que sua imobiliária precisa modernizar o site →',
  ],
  anchor: 'processo',
  eyebrow: 'Como trabalhamos',
  title: 'Do primeiro contato à entrega, com escopo combinado.',
  steps: [
    {
      title: 'Conhecemos a imobiliária',
      icon: 'building',
      description:
        'Conversamos sobre a empresa, o público e a presença digital atual: site, redes sociais e canais de contato.',
    },
    {
      title: 'Identificamos necessidades e oportunidades',
      icon: 'scan-search',
      description: 'Avaliamos o que funciona, o que pode melhorar e o que faz sentido priorizar.',
    },
    {
      title: 'Apresentamos uma proposta personalizada',
      icon: 'file-text',
      description:
        'Quando houver alinhamento, enviamos uma proposta com escopo, etapas, prazo e investimento definidos.',
    },
    {
      title: 'Desenvolvemos a solução',
      icon: 'code-xml',
      description:
        'Com a proposta aceita, o contrato formalizado, a entrada confirmada e os materiais disponíveis, construímos em etapas, conforme o escopo aprovado.',
    },
    {
      title: 'Validamos e entregamos',
      icon: 'rocket',
      description:
        'Revisamos com você, publicamos e explicamos como usar e manter o que foi entregue.',
    },
  ] satisfies RealEstateItem[],
  conditions:
    'As condições comerciais são as mesmas de qualquer trabalho da 55 Tech: orçamento personalizado e proposta antes de começar. No projeto avulso, o pagamento é por etapas; também é possível contratar em assinatura mensal.',
  conditionsLinkLabel: 'Veja como funciona a contratação →',
};

/** G. Perguntas frequentes (sem dados estruturados FAQPage, como no restante do site). */
export const realEstateFaq = {
  eyebrow: 'Dúvidas',
  title: 'Perguntas frequentes de imobiliárias.',
  items: [
    {
      question: 'Minha imobiliária já possui um site. É possível modernizá-lo?',
      answer:
        'Podemos avaliar essa possibilidade. Primeiro analisamos a plataforma, o acesso disponível e a estrutura atual. Algumas plataformas limitam as alterações; quando isso acontece, explicamos as opções, inclusive a de criar um novo site, antes de qualquer proposta.',
    },
    {
      question: 'É possível criar um site do zero?',
      answer:
        'Sim. Também desenvolvemos sites novos, com estrutura, visual e conteúdo definidos a partir dos objetivos da imobiliária.',
    },
    {
      question: 'O site funcionará em celulares?',
      answer:
        'Os sites que desenvolvemos são pensados e testados para celulares, tablets e computadores. Em uma modernização, a adaptação depende do que a plataforma atual permite, e isso é avaliado antes.',
    },
    {
      question: 'É possível preservar minha identidade visual?',
      answer:
        'Sim. Podemos manter a marca atual, ajustar o que for necessário para o digital ou, se fizer sentido, criar uma nova identidade visual. A decisão é sua.',
    },
    {
      question: 'Vocês desenvolvem sistemas imobiliários?',
      answer:
        'Não. Os imóveis continuam sendo cadastrados no sistema que a imobiliária já usa, e o site exibe o que está lá. Podemos modernizar o site atual, trabalhar com o criador de sites do próprio sistema ou criar um site novo conectado a ele. A conexão depende do que o sistema oferece e é avaliada antes da proposta.',
    },
    {
      question: 'Como os imóveis são atualizados no site?',
      answer:
        'Pelo sistema da imobiliária, como já é feito hoje. O site não tem um cadastro próprio de imóveis: ele mostra as informações que vêm do sistema, sem trabalho em dobro.',
    },
    {
      question: 'Quanto custa o desenvolvimento?',
      answer:
        'Cada projeto tem um orçamento personalizado, porque o investimento depende do escopo, da complexidade e do prazo. Depois de entender a necessidade da imobiliária, enviamos uma proposta com o investimento e as condições.',
    },
    {
      question: 'Como funciona o processo?',
      answer:
        'Começa com uma conversa sobre a imobiliária e a presença digital atual. Depois avaliamos as necessidades e, quando houver alinhamento, apresentamos uma proposta personalizada. O desenvolvimento começa quando quatro condições estão cumpridas: proposta aprovada e aceita, contrato formalizado, entrada confirmada e materiais necessários disponíveis. A partir daí, seguimos em etapas, com validações suas.',
    },
    {
      question: 'Vocês integram o site com qualquer plataforma imobiliária?',
      answer:
        'Não prometemos isso antes de analisar. Cada sistema libera dados de um jeito, e alguns têm limitações. A integração passa por uma avaliação técnica antes da proposta.',
    },
    {
      question: 'Vocês garantem mais vendas ou o primeiro lugar no Google?',
      answer:
        'Não. Trabalhamos com boas práticas e indicadores que dá para acompanhar, mas vendas e posição nos buscadores dependem de fatores que nenhuma empresa controla.',
    },
  ],
};

/** H. CTA final e formulário. */
export const realEstateContact = {
  eyebrow: 'Contato',
  title: 'Vamos transformar a presença digital da sua imobiliária?',
  description:
    'Conte como está a presença digital da sua imobiliária hoje e o que você gostaria de melhorar. A primeira conversa é sem compromisso.',
  buttonLabel: 'Conversar com a 55 Tech',
  /** Logo abaixo do botão: deixa claro que ele abre o WhatsApp. */
  buttonNote: 'Abre o WhatsApp com uma mensagem pronta.',
  formLead: 'Prefere detalhar por escrito? Use o formulário.',
};
