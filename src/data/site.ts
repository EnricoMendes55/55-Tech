// Informações gerais do site. Tudo que é "dado da empresa" fica aqui.

interface Site {
  name: string;
  tagline: string;
  description: string;
  /** Só dígitos, com DDI e DDD. Ex.: '5551999999999'. Vazio = botões usam o Instagram e o formulário some. */
  whatsapp: string;
  /** Vazio = o e-mail não aparece no site. */
  email: string;
  /** Usuário do Instagram, sem @. */
  instagram: string;
  /** Identificador da página da empresa no LinkedIn (linkedin.com/company/<valor>/). */
  linkedin: string;
  /** Dias de atendimento e área de atuação, exibidos com os canais de contato. Sem horário. */
  availability: string;
  /**
   * ID de medição do GA4 (G-XXXXXXXXXX). Carregado só depois do aceite no banner de cookies.
   * Vazio, junto com o token abaixo = sem medição e sem banner.
   */
  ga4Id: string;
  /**
   * Token do Cloudflare Web Analytics (instalação manual por JS snippet). Também só carrega
   * depois do aceite (decisão conservadora; ver docs/analytics.md).
   */
  cloudflareAnalyticsToken: string;
}

export const site: Site = {
  name: '55 Tech',
  tagline: 'Tecnologia que faz negócios evoluírem.',
  description:
    'Estratégia, design e desenvolvimento para empresas que querem crescer com soluções digitais melhores.',
  whatsapp: '5548996232174',
  email: 'contato@55techsolutions.com',
  instagram: '55.tech',
  linkedin: '55-tech-solutions',
  availability: 'Atendimento de segunda a sexta-feira, para empresas no Brasil e no exterior.',
  ga4Id: 'G-L0TLVZCEK0',
  cloudflareAnalyticsToken: '6060dfb631d74c199c685cefa44809d9',
};

/**
 * Área de atuação: frase do rodapé e `areaServed` dos dados estruturados.
 * Fica fora de `site` porque `site` também vai para o script de analytics do navegador.
 */
export const coverage = {
  label: 'Atendimento 100% online no Brasil e no exterior.',
  area: 'Mundial',
};

/** Descrição institucional (dados estruturados). */
export const institution = {
  description:
    'A 55 Tech é uma empresa brasileira de tecnologia especializada na criação de sites profissionais, sistemas personalizados, aplicativos, identidade visual e soluções digitais para empresas. Trabalhamos com projetos avulsos e planos mensais, com atendimento 100% online no Brasil e no exterior.',
};

/** Há alguma ferramenta de medição configurada? (banner, rodapé e política de privacidade) */
export const hasAnalytics = Boolean(site.ga4Id || site.cloudflareAnalyticsToken);

interface NavigationItem {
  label: string;
  /**
   * Caminho sem o base path. Âncora na página inicial ('/#servicos') ou página ('/servicos/').
   * Faz parte da URL pública, por isso continua em português.
   */
  path: string;
  /**
   * Destaque no cabeçalho (botão de contorno em gradiente, depois dos links e antes de
   * "Solicitar orçamento"). Use em no máximo um item. No rodapé, aparece como link comum.
   */
  featured?: boolean;
  /** Nome do evento de analytics do clique (`data-event`), quando houver. */
  event?: string;
}

export const navigation: NavigationItem[] = [
  { label: 'Serviços', path: '/servicos/' },
  { label: 'Planos', path: '/planos/' },
  { label: 'Insights', path: '/insights/' },
  { label: 'Sobre', path: '/quem-somos/' },
  { label: 'Contato', path: '/contato/' },
  {
    label: 'Para imobiliárias',
    path: '/imobiliarias/',
    featured: true,
    event: 'real_estate_nav_click',
  },
];
