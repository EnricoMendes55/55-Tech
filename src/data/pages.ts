// Textos que pertencem a uma página ou seção específica (títulos, descrições e parágrafos).
// Português é a fonte; inglês e espanhol ficam em src/i18n/.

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
      'A 55 Tech une estratégia, design e desenvolvimento para que cada entrega resolva um problema real da sua empresa.',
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
  seoTitle: 'Contato',
  seoDescription:
    'Solicite um orçamento à 55 Tech: conte sua necessidade e seu objetivo. Avaliamos cada solicitação e, havendo alinhamento, preparamos uma proposta.',
  eyebrow: 'Contato',
  title: 'Solicite um orçamento.',
  description:
    'Conte o que você precisa e qual é o seu objetivo. Nossa equipe avaliará sua solicitação e, quando houver alinhamento, preparará uma proposta personalizada.',
  next: {
    eyebrow: 'Depois da solicitação',
    title: 'O que acontece em seguida.',
    description:
      'Do primeiro contato ao início do projeto, você sabe quem está cuidando de cada etapa.',
  },
};

export const aboutPage = {
  seoTitle: 'Quem somos',
  seoDescription:
    'A 55 Tech une estratégia, design e desenvolvimento para que cada entrega resolva um problema real da sua empresa. Conheça como trabalhamos.',
  breadcrumb: 'Quem somos',
  eyebrow: 'Sobre a 55 Tech',
  title: 'Tecnologia a serviço do negócio.',
  description:
    'A 55 Tech une estratégia, design e desenvolvimento para que cada entrega resolva um problema real da sua empresa.',
  storyTitle: 'Tecnologia com propósito. Projetos com atenção de verdade.',
  intro: [
    'A 55 Tech é uma empresa brasileira de soluções digitais completas, com atendimento consultivo e personalizado no Brasil e no exterior. Unimos estratégia, design e desenvolvimento para ajudar empresas a evoluir por meio da tecnologia.',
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
  seoTitle: 'Serviços',
  seoDescription:
    'Identidade visual, landing pages, sites, sistemas, aplicativos e crescimento digital: serviços da 55 Tech, contratados separadamente ou combinados.',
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
  auditOthersEyebrow: 'Serviços',
  auditOthersTitle: 'O que a 55 Tech faz.',
};

export const privacyPage = {
  seoTitle: 'Privacidade',
  seoDescription:
    'Como o site da 55 Tech trata os seus dados: o que é coletado, o formulário, o WhatsApp e a hospedagem.',
  eyebrow: 'Privacidade',
  title: 'Política de privacidade',
  collectsTitle: 'O que este site coleta',
  collects:
    'Este site não tem cadastro, não usa cookies de publicidade e não armazena as mensagens que você escreve. Os dados técnicos tratados na hospedagem e nas estatísticas de uso estão descritos abaixo.',
  currencyTitle: 'Moeda dos preços',
  currency:
    'Quando você escolhe a moeda em que quer ver os preços, essa escolha fica salva apenas no seu navegador. Ela não é enviada à 55 Tech, a não ser dentro da mensagem de orçamento que você mesmo envia pelo WhatsApp.',
  formTitle: 'Formulário de contato',
  form: 'O formulário apenas monta uma mensagem e abre o WhatsApp no seu aparelho. O envio acontece pelo WhatsApp, quando você confirma, e segue as regras de privacidade desse serviço.',
  statsTitle: 'Estatísticas de uso',
  cloudflare:
    'Usamos o Cloudflare Web Analytics para medir, de forma agregada, quais páginas são visitadas e quanto tempo elas levam para carregar. Ele não usa cookies nem guarda informações no seu navegador. A cada visita, um script da Cloudflare envia dados técnicos, como a página acessada, a página de origem, o tipo de navegador e de dispositivo e os tempos de carregamento. A Cloudflare também recebe o endereço IP, como em qualquer acesso pela internet.',
  google:
    'Quando ativado, usamos o Google Analytics para entender quais páginas são visitadas e quais botões são clicados. Ele só é carregado depois que você aceita no aviso de cookies. Se recusar, nenhuma informação de navegação é enviada. Sua escolha fica salva apenas no seu navegador e pode ser alterada em "Preferências de cookies", no rodapé.',
  noStats:
    'Hoje o site não usa ferramentas de estatística de uso: nenhuma informação de navegação é enviada a serviços de análise. Se isso mudar, esta política será atualizada.',
  hostingTitle: 'Hospedagem',
  hosting:
    'O site é hospedado na Cloudflare, que fornece infraestrutura de hospedagem, distribuição de conteúdo e segurança. Durante o acesso, dados técnicos, como endereço IP e informações da requisição, podem ser tratados para garantir o funcionamento, a disponibilidade e a segurança do site. O endereço antigo (enricomendes55.github.io/55-Tech) continua no GitHub Pages apenas para encaminhar visitantes a este endereço, e o GitHub também pode tratar esses dados técnicos nesses acessos.',
  questionsTitle: 'Dúvidas',
  /** Pedaços da frase "Fale com a gente pelo e-mail X, pelo WhatsApp ou pelo Instagram @y." */
  talk: {
    lead: 'Fale com a gente',
    email: 'pelo e-mail',
    byWhatsApp: 'pelo',
    or: 'ou',
    instagram: 'pelo Instagram',
    pageName: 'Privacidade',
  },
};

export const notFoundPage = {
  seoTitle: 'Página não encontrada',
  title: 'Esta página não existe.',
  description: 'O endereço pode ter mudado ou sido digitado errado.',
  home: 'Voltar para o início',
  services: 'Serviços',
  contact: 'Contato',
};
