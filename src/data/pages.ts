// Textos que pertencem a uma página ou seção específica (títulos, descrições e parágrafos).
// Português é a fonte; inglês e espanhol ficam em src/i18n/.

export const homePage = {
  seoTitle: 'Sites, Sistemas e Aplicativos para Empresas',
  seoDescription:
    'Desenvolvemos sites profissionais, sistemas personalizados, aplicativos e soluções digitais. Projetos avulsos e planos mensais. Atendimento online no Brasil e exterior.',
};

export const homeSections = {
  services: {
    eyebrow: 'Serviços',
    title: 'Soluções digitais completas, do logotipo ao aplicativo.',
    description:
      'Contrate um serviço específico ou combine vários em um projeto integrado. Cada um parte de um problema concreto da sua empresa.',
  },
  process: {
    eyebrow: 'Processo',
    title: 'Como funciona, da primeira conversa à entrega.',
    description:
      'Um caminho simples, com escopo combinado antes de começar e sem surpresas no meio.',
    formatsTitle: 'Formatos de trabalho',
  },
  about: {
    eyebrow: 'Sobre a 55 Tech',
    title: 'Tecnologia a serviço do negócio.',
    paragraphs: [
      'Sua parceira de tecnologia, do primeiro site à evolução do seu negócio. A 55 Tech integra design, desenvolvimento e estratégia digital para ajudar empresas a construir, modernizar e evoluir sua presença digital.',
      'Fazemos bem um conjunto definido de coisas, com atenção de perto em cada projeto e conversa franca sobre o que a tecnologia pode entregar.',
    ],
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar sobre o seu projeto?',
    description:
      'Conte o que você precisa e qual é o seu objetivo. A primeira conversa é sem compromisso.',
  },
};

export const contactPage = {
  seoTitle: 'Contato e Orçamento',
  seoDescription:
    'Converse com a 55 Tech sobre seu projeto. Solicite um orçamento para sites, sistemas, aplicativos, identidade visual ou planos mensais.',
  eyebrow: 'Contato',
  title: 'Solicite um orçamento.',
  description:
    'Conte o que você precisa e qual é o seu objetivo. Nossa equipe avaliará sua solicitação e, quando houver alinhamento, preparará uma proposta personalizada. O atendimento é 100% online.',
  next: {
    eyebrow: 'Depois da solicitação',
    title: 'O que acontece em seguida.',
    description:
      'Do primeiro contato ao início do projeto, você sabe quem está cuidando de cada etapa.',
  },
};

export const aboutPage = {
  seoTitle: 'Sobre a 55 Tech — Soluções Tecnológicas',
  seoDescription:
    'Conheça a 55 Tech, empresa brasileira de soluções tecnológicas que integra estratégia, design e desenvolvimento com atendimento 100% online.',
  breadcrumb: 'Quem somos',
  eyebrow: 'Sobre a 55 Tech',
  title: 'Tecnologia a serviço do negócio.',
  description:
    'A 55 Tech une estratégia, design e desenvolvimento para que cada entrega resolva um problema real da sua empresa.',
  storyTitle: 'Sua parceira de tecnologia, do primeiro site à evolução do seu negócio.',
  intro: [
    'A 55 Tech é uma empresa brasileira de tecnologia, com atendimento 100% online para clientes no Brasil e no exterior. Integramos design, desenvolvimento e estratégia digital para ajudar empresas a construir, modernizar e evoluir sua presença digital.',
    'Trabalhamos com uma estrutura independente e uma atuação próxima, acompanhando cada projeto desde o entendimento do problema até a entrega da solução.',
    'Nosso trabalho se organiza em seis serviços: identidade visual, landing pages, sites profissionais, sistemas personalizados, aplicativos e crescimento e visibilidade digital, que podem ser contratados individualmente ou combinados, em assinatura mensal ou como projeto avulso.',
  ],
  quote:
    'Acreditamos que um bom projeto começa com uma conversa clara, objetivos bem definidos e escolhas técnicas que façam sentido para cada negócio.',
  closing: [
    'Por isso, valorizamos a transparência, o cuidado com os detalhes e a construção de soluções que sejam úteis, eficientes e possíveis de manter e evoluir.',
    'O próprio site da 55 Tech reflete essa filosofia: uma experiência rápida, acessível, responsiva e construída com atenção à qualidade técnica.',
  ],
  servicesLink: 'Conheça os serviços →',
  guideTitle: 'O que nos guia',
};

export const servicesPage = {
  seoTitle: 'Soluções Digitais para Empresas',
  seoDescription:
    'Conheça as soluções da 55 Tech em identidade visual, sites, landing pages, sistemas personalizados, aplicativos e crescimento digital.',
  eyebrow: 'Serviços',
  title: 'Soluções digitais completas, do logotipo ao aplicativo.',
  description:
    'Contrate um serviço específico ou combine vários em um projeto integrado. Cada um parte de um problema concreto da sua empresa.',
  formats: {
    eyebrow: 'Formatos de trabalho',
    title: 'Do projeto pontual ao acompanhamento contínuo.',
    description:
      'Cada serviço pode ser contratado no formato que faz mais sentido para o momento da sua empresa.',
  },
};

/** Rótulos das páginas de cada serviço (o texto do serviço fica em src/content/services). */
export const servicePage = {
  auditEyebrow: 'Diagnóstico inicial',
  /** {number} é o número do serviço (01 a 06). */
  serviceEyebrow: 'Serviço {number}',
  goal: 'Objetivo',
  combinesWith: 'Combina com',
  combinesNote: 'Contratados separadamente ou em um projeto integrado, conforme o escopo.',
  howItWorks: 'Como funciona',
  othersEyebrow: 'Outros serviços',
  othersTitle: 'Veja também.',
  faqTitle: 'Perguntas sobre a contratação.',
  auditOthersEyebrow: 'Serviços',
  auditOthersTitle: 'O que a 55 Tech faz.',
};

export const insightsPage = {
  seoTitle: 'Insights 55: Tecnologia Aplicada aos Negócios',
  seoDescription:
    'Artigos práticos sobre sites, assinatura de tecnologia e presença digital para ajudar empresas e imobiliárias a decidir com mais clareza.',
  breadcrumb: 'Insights 55',
  eyebrow: 'Insights 55',
  title: 'Tecnologia aplicada aos negócios, sem complicar.',
  description:
    'Guias para ajudar você a decidir melhor sobre site, investimento e presença digital, mesmo que não contrate a 55 Tech.',
  list: { eyebrow: 'Artigos', title: 'Para começar.' },
  author: 'Por Equipe 55 Tech',
  reading: '{n} min de leitura',
  updated: 'Atualizado em',
  pricesTitle: 'Preços iniciais da 55 Tech',
  pricesNote:
    'São os pontos de partida da 55 Tech, não uma média de mercado. O investimento final depende do escopo e é definido em proposta.',
  nextTitle: 'Próximos passos',
  relatedTitle: 'Continue lendo.',
};

export const privacyPage = {
  seoTitle: 'Política de Privacidade',
  seoDescription:
    'Conheça a política de privacidade da 55 Tech e saiba como tratamos informações relacionadas à navegação e aos canais de contato.',
  eyebrow: 'Privacidade',
  title: 'Política de privacidade',
  collectsTitle: 'O que este site coleta',
  collects:
    'Este site não tem cadastro, não usa cookies de publicidade e não guarda as mensagens que você escreve no formulário: o que acontece com elas está descrito em "Formulário de contato". Os dados técnicos tratados na hospedagem e nas estatísticas de uso estão descritos abaixo.',
  currencyTitle: 'Moeda dos preços',
  currency:
    'Quando você escolhe a moeda em que quer ver os preços, essa escolha fica salva no seu navegador e não é enviada ao servidor do site. Se você aceitar as estatísticas de uso, a moeda que estava na tela é registrada junto dos eventos de clique. Se você pedir um orçamento, ela também pode constar na mensagem que você mesmo envia pelo WhatsApp.',
  formTitle: 'Formulário de contato',
  form: 'O que você digita no formulário fica no seu navegador: não é enviado ao servidor do site nem às ferramentas de estatística. O formulário apenas monta uma mensagem e abre o WhatsApp no seu aparelho. Só quando você confirma o envio no WhatsApp a mensagem chega à 55 Tech, que poderá tratar os dados que você enviou (como nome, empresa e a necessidade descrita) para atendimento, orçamento e relacionamento comercial. Esse envio segue também as regras de privacidade do WhatsApp.',
  statsTitle: 'Estatísticas de uso',
  consent:
    'Usamos ferramentas de estatística para entender quais páginas são visitadas, quais botões são usados e como o site se comporta, e assim melhorar o conteúdo e o atendimento. Elas só são carregadas depois que você clica em "Aceitar" no aviso de cookies. Se você recusar, nada é enviado a essas ferramentas e o site funciona normalmente.',
  google:
    'Google Analytics 4 (Google): registra páginas visitadas, página de origem (se você vem de outro site, só o endereço dele), dados do navegador e do dispositivo, localização aproximada e cliques em botões de contato, planos, serviços e artigos. Usa cookies próprios (como _ga) para distinguir visitas. Os recursos de publicidade, remarketing e Google Signals ficam desativados. Dos parâmetros do endereço, só os de campanha (utm_*) e os identificadores de anúncio do Google são registrados; os demais são removidos antes do envio.',
  cloudflare:
    'Cloudflare Web Analytics (Cloudflare): mede de forma agregada as páginas visitadas e os tempos de carregamento. Não usa cookies. Um script da Cloudflare envia dados técnicos, como a página acessada, a página de origem (se você vem de outro site, só o endereço dele), o tipo de navegador e de dispositivo; a Cloudflare também recebe o endereço IP, como em qualquer acesso pela internet.',
  choice:
    'Sua escolha fica salva apenas no seu navegador. Você pode mudá-la ou retirar o consentimento a qualquer momento em "Preferências de cookies", no rodapé. Ao retirar, os cookies do Google Analytics criados por este site são apagados e as ferramentas deixam de ser carregadas.',
  noStats:
    'Hoje o site não usa ferramentas de estatística de uso: nenhuma informação de navegação é enviada a serviços de análise. Se isso mudar, esta política será atualizada.',
  sharingTitle: 'Compartilhamento com fornecedores',
  sharing:
    'Os dados descritos nesta página são tratados pelos fornecedores citados (Google, Cloudflare, GitHub e, quando você inicia uma conversa, o WhatsApp), conforme as políticas de privacidade de cada um, e podem ser processados fora do Brasil. A 55 Tech não vende dados de visitantes.',
  hostingTitle: 'Hospedagem',
  hosting:
    'O site é hospedado na Cloudflare, que fornece infraestrutura de hospedagem, distribuição de conteúdo e segurança. Durante o acesso, dados técnicos, como endereço IP e informações da requisição, podem ser tratados para garantir o funcionamento, a disponibilidade e a segurança do site. O endereço antigo (enricomendes55.github.io/55-Tech) continua no GitHub Pages apenas para encaminhar visitantes a este endereço, e o GitHub também pode tratar esses dados técnicos nesses acessos.',
  questionsTitle: 'Dúvidas e solicitações sobre privacidade',
  /** Pedaços da frase "Fale com a gente pelo e-mail X, pelo WhatsApp ou pelo Instagram @y." */
  talk: {
    lead: 'Para dúvidas e solicitações sobre esta política ou sobre os seus dados, fale com a gente',
    email: 'pelo e-mail',
    byWhatsApp: 'pelo',
    or: 'ou',
    instagram: 'pelo Instagram',
    pageName: 'Privacidade',
  },
};

export const notFoundPage = {
  seoTitle: 'Página não encontrada',
  seoDescription:
    'A página que você procurou não existe. Volte ao início ou conheça os serviços da 55 Tech.',
  title: 'Esta página não existe.',
  description: 'O endereço pode ter mudado ou sido digitado errado.',
  home: 'Voltar para o início',
  services: 'Serviços',
  contact: 'Contato',
};
