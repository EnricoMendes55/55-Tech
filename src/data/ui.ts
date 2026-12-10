// Rótulos de interface (cabeçalho, rodapé, menu, avisos) e frases de contato reaproveitadas.
// Português é a fonte; inglês e espanhol ficam em src/i18n/ e o build falha se faltar tradução.

export const ui = {
  skipToContent: 'Pular para o conteúdo',
  homeLink: '55 Tech, página inicial',
  mainNav: 'Principal',
  mobileNav: 'Principal (celular)',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  breadcrumbNav: 'Trilha de navegação',
  breadcrumbHome: 'Início',
  footerNav: 'Rodapé',
  footerSolutions: 'Soluções',
  footerInstitutional: 'Institucional',
  footerSupport: 'Atendimento',
  /** {name} e {user} são trocados pelo nome da empresa e pelo usuário do Instagram. */
  instagramLabel: 'Instagram da {name} (@{user})',
  linkedinLabel: 'LinkedIn da {name}',
  emailLabel: 'E-mail',
  rights: 'Todos os direitos reservados.',
  cookiePreferences: 'Preferências de cookies',
  institutional: [
    { label: 'Planos mensais', path: '/planos/' },
    { label: 'Quem somos', path: '/quem-somos/' },
    { label: 'Nosso processo', path: '/#processo' },
    { label: 'Insights 55', path: '/insights/' },
    { label: 'Para imobiliárias', path: '/imobiliarias/', event: 'real_estate_nav_click' },
    { label: 'Contato', path: '/contato/' },
    { label: 'Política de privacidade', path: '/privacidade/' },
  ],
  consent: {
    label: 'Consentimento de cookies',
    text: 'Medimos o uso do site com Google Analytics e Cloudflare, só se você aceitar.',
    more: 'Leia a política de privacidade',
    accept: 'Aceitar',
    reject: 'Recusar',
  },
  /** Nome de cada página, citado na mensagem do WhatsApp (as de serviço usam o próprio título). */
  pageNames: {
    home: 'Início',
    services: 'Serviços',
    plans: 'Planos',
    about: 'Quem somos',
    contact: 'Contato',
    realEstate: 'Imobiliárias',
    insights: 'Insights 55',
    privacy: 'Privacidade',
  },
  contact: {
    whatsApp: 'Falar no WhatsApp',
    instagram: 'Falar no Instagram',
    /** Frase antes do contato direto, ao lado do formulário. */
    lead: 'Prefere conversar direto?',
    /** {origin} recebe " (página: X)" quando a página tem nome. */
    generalMessage: 'Olá! Vim pelo site da 55 Tech{origin} e gostaria de conversar.',
    pageOrigin: ' (página: {page})',
    aboutMessage: 'Olá! Vim pelo site da 55 Tech e quero conversar sobre {subject}.',
    serviceSubject: 'o serviço de {title}',
    auditSubject: 'a {title}',
  },
  quote: {
    label: 'Solicitar orçamento',
    /** Rótulo visível no cabeçalho em telas estreitas; o nome acessível continua `label`. */
    shortLabel: 'Orçamento',
    /** Rótulo do mesmo pedido quando o assunto é a Auditoria Digital 55. */
    auditLabel: 'Solicitar a Auditoria',
  },
  /** Pop-up aberto pelo botão do globo, no cabeçalho. */
  preferences: {
    title: 'Idioma e moeda',
    language: 'Idioma',
    currency: 'Moeda dos preços',
    close: 'Fechar',
  },
  price: {
    from: 'A partir de',
    switchLabel: 'Exibir valores em',
    names: { BRL: 'real', USD: 'dólar', EUR: 'euro' },
  },
  cards: {
    goal: 'Objetivo',
    more: 'Conheça a solução',
    auditEyebrow: 'Diagnóstico inicial',
    auditLink: 'Como funciona a auditoria →',
    example: 'Exemplo',
  },
};
