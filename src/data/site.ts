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
  /** Dias de atendimento e área de atuação, exibidos com os canais de contato. Sem horário. */
  availability: string;
  /** ID de medição do GA4 (G-XXXXXXXXXX). Vazio = sem analytics e sem banner de cookies. */
  ga4Id: string;
  /**
   * ID do contêiner do Google Tag Manager (GTM-XXXXXXX). Vazio = sem GTM. Assim como o GA4, só
   * carrega depois do aceite no banner de cookies (que aparece se ga4Id ou gtmId estiver preenchido).
   */
  gtmId: string;
  /**
   * Token do Cloudflare Web Analytics (painel da Cloudflare → Web Analytics → site → "Manage
   * site", instalação por JS snippet). Vazio = o script não é carregado. Não usa cookies, então
   * não depende do banner; a política de privacidade muda sozinha conforme este campo.
   */
  cloudflareAnalyticsToken: string;
}

export const site: Site = {
  name: '55 Tech',
  tagline: 'Tecnologia que faz negócios evoluírem.',
  description:
    'Estratégia, design e desenvolvimento para empresas que querem crescer com soluções digitais melhores.',
  whatsapp: '5548996232174',
  email: '',
  instagram: '55.tech',
  availability: 'Atendimento de segunda a sexta-feira, para empresas no Brasil e no exterior.',
  ga4Id: '',
  gtmId: 'GTM-MJJFFCH9',
  cloudflareAnalyticsToken: '',
};

/**
 * Área de atuação: frase do rodapé e `areaServed` dos dados estruturados.
 * Fica fora de `site` porque `site` também vai para o script de analytics do navegador.
 */
export const coverage = { label: 'Atendimento no Brasil e no exterior.', area: 'Mundial' };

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
  { label: 'Processo', path: '/#processo' },
  { label: 'Sobre', path: '/quem-somos/' },
  { label: 'Contato', path: '/contato/' },
  {
    label: 'Para imobiliárias',
    path: '/imobiliarias/',
    featured: true,
    event: 'real_estate_nav_click',
  },
];
