// Textos dos planos mensais (seção da Home e /planos/) e informações comerciais reutilizadas nos
// preços. Valores e nomes dos planos ficam em src/data/pricing.ts.
// Regras: nada de "ilimitado", resultado garantido, desconto fictício ou funcionalidade complexa
// apresentada como incluída no valor mínimo.
import type { IconName } from '../components/ui/icons';
import type { FaqItem } from './faq';
import type { PlanId } from './pricing';

/** Frases usadas junto dos preços, em todo o site. */
export const commercial = {
  subscriptionFrom: 'Assinatura a partir de',
  oneOffFrom: 'Projeto avulso a partir de',
  perMonth: '/mês',
  oneOffNote:
    'Valores iniciais de referência. O investimento final é definido conforme o escopo e as necessidades de cada projeto.',
  subscriptionNote:
    'Mensalidades iniciais de referência. Escopo, implantação, recursos e condições de contratação são definidos em proposta personalizada.',
  setupNote:
    'Além da mensalidade, há um investimento inicial de implantação. A assinatura não é o parcelamento de um projeto.',
  /** Observação própria de um serviço (chave: nome do arquivo). */
  serviceNotes: {
    aplicativos:
      'O valor inicial considera uma aplicação web instalável de escopo reduzido. Aplicativos para Android e iOS são orçados conforme o escopo.',
  },
  /** O que a mensalidade de cada serviço representa. */
  monthlyMeaning: {
    'identidade-visual': 'Na assinatura: acompanhamento e evolução da marca.',
    'landing-pages': 'Na assinatura: manutenção, ajustes e evolução da página.',
    'sites-profissionais': 'Na assinatura: manutenção, atualizações e evolução do site.',
    'sistemas-personalizados': 'Na assinatura: manutenção, suporte e evolução do sistema.',
    aplicativos: 'Na assinatura: manutenção, suporte e evolução do aplicativo.',
    'crescimento-e-visibilidade-digital':
      'Na assinatura: acompanhamento contínuo da visibilidade digital e das métricas.',
  },
};

interface PlanText {
  id: PlanId;
  positioning: string;
  audience: string;
  /** Criado uma vez, na implantação. Os três primeiros aparecem na Home. */
  setup: string[];
  /** Todo mês, além dos pequenos ajustes (gerados de pricing.ts). Os três primeiros na Home. */
  recurring: string[];
  /** Podem ser compostos ao plano; não estão no valor inicial. */
  extras?: string[];
}

const identity =
  'Identidade visual completa: logotipo e variações, cores, tipografia, guia de uso e arquivos digitais';
const hosting = 'Hospedagem gerenciada e certificado SSL';

const items: PlanText[] = [
  {
    id: 'essential',
    positioning: 'Para começar',
    audience:
      'Pequenos negócios e profissionais que precisam estabelecer uma presença digital profissional.',
    setup: [
      'Identidade visual básica: logotipo, cores, tipografia e arquivos digitais essenciais',
      'Landing page institucional',
      'Perfil da Empresa no Google: configuração inicial, quando elegível',
      'SEO técnico básico',
      'Configuração do Google Search Console',
    ],
    recurring: [hosting, 'Suporte técnico'],
  },
  {
    id: 'growth',
    positioning: 'Para crescer',
    audience:
      'Empresas que desejam profissionalizar a presença digital, captar oportunidades e acompanhar resultados.',
    setup: [
      identity,
      'Site institucional de até 5 páginas',
      '1 landing page adicional para campanhas',
      'Perfil da Empresa no Google: configuração e otimização, quando elegível',
      'Google Search Console',
      'Analytics, com privacidade e consentimento quando aplicável',
      'Automações simples, conforme o escopo contratado',
    ],
    recurring: [
      hosting,
      'Relatório mensal de desempenho',
      'Reunião trimestral de acompanhamento',
      'Suporte técnico prioritário',
      'SEO técnico e otimizações periódicas, conforme a capacidade contratada',
    ],
  },
  {
    id: 'prime',
    positioning: 'Para ir além',
    audience:
      'Empresas que desejam investir em digitalização, automação, sistemas e inteligência artificial.',
    setup: [
      identity,
      'Site profissional personalizado',
      'Até 2 landing pages adicionais para campanhas',
      'Perfil da Empresa no Google: configuração e otimização, quando elegível',
      'Google Search Console e analytics',
    ],
    recurring: [
      hosting,
      'Relatório mensal de desempenho',
      'Reunião mensal de acompanhamento',
      'Suporte técnico prioritário',
      'SEO e acompanhamento da visibilidade digital',
    ],
    extras: [
      'Sistemas personalizados',
      'CRM personalizado',
      'Aplicativos web instaláveis',
      'Automações de processos',
      'Integrações entre sistemas',
      'Inteligência artificial',
    ],
  },
];

/** Linhas da comparação: `true` incluído, `false` não incluído, ou o texto do nível. */
interface ComparisonRow {
  label: string;
  essential: boolean | string;
  growth: boolean | string;
  prime: boolean | string;
}

const rows: ComparisonRow[] = [
  { label: 'Identidade visual', essential: 'Básica', growth: 'Completa', prime: 'Completa' },
  {
    label: 'Site',
    essential: 'Landing page',
    growth: 'Até 5 páginas',
    prime: 'Persona\u00ADlizado',
  },
  { label: 'Landing pages de campanha', essential: false, growth: '1', prime: 'Até 2' },
  { label: 'Hospedagem e SSL', essential: true, growth: true, prime: true },
  {
    label: 'Perfil no Google (se elegível)',
    essential: 'Configu\u00ADração',
    growth: 'Configu\u00ADração e otimi\u00ADzação',
    prime: 'Configu\u00ADração e otimi\u00ADzação',
  },
  {
    label: 'SEO',
    essential: 'Técnico básico',
    growth: 'Técnico e periódico',
    prime: 'Com visibi\u00ADlidade',
  },
  { label: 'Search Console', essential: true, growth: true, prime: true },
  { label: 'Analytics', essential: false, growth: true, prime: true },
  { label: 'Relatório mensal', essential: false, growth: true, prime: true },
  { label: 'Automações', essential: false, growth: 'Simples', prime: 'Sob compo\u00ADsição' },
  {
    label: 'Sistemas, CRM, apps e IA',
    essential: false,
    growth: false,
    prime: 'Sob compo\u00ADsição',
  },
  { label: 'Reunião', essential: false, growth: 'Trimes\u00ADtral', prime: 'Mensal' },
  { label: 'Suporte técnico', essential: true, growth: true, prime: true },
  { label: 'Suporte prioritário', essential: false, growth: true, prime: true },
];

export const plans = {
  eyebrow: 'Tecnologia por assinatura',
  title: 'Seu negócio evolui. Sua tecnologia acompanha.',
  description:
    'Conte com uma parceria tecnológica contínua para desenvolver, manter e evoluir suas soluções digitais, com investimentos adequados a cada momento do seu negócio.',
  recommended: 'Recomendado',
  /** {plan} é o nome do plano. */
  cta: 'Quero o {plan}',
  detailsLink: 'Compare os planos em detalhes →',
  labels: {
    setup: 'Na implantação',
    recurring: 'Todo mês',
    setupFee: '+ implantação inicial, definida em proposta',
    extras: 'Podem ser compostos ao plano',
    extrasNote:
      'Não incluídos no valor inicial: são orçados por escopo e capacidade e podem alterar a mensalidade.',
  },
  /** Pequenos ajustes: {requests} e {time} vêm de pricing.ts. */
  limits: {
    one: 'Até {requests} pequeno ajuste por mês, com até {time}',
    many: 'Até {requests} pequenos ajustes por mês, somando até {time}',
    minutes: '{n} minutos',
    hours: '{n} horas',
    short: '{requests} · até {time}',
    shortMinutes: '{n}\u00A0min',
    shortHours: '{n}\u00A0h',
  },
  items,
  page: {
    seoTitle: 'Sites e Soluções Tecnológicas por Assinatura',
    /** {price} é a menor mensalidade, na moeda do idioma (pricing.ts). */
    seoDescription:
      'Conheça os planos Essential, Growth e Prime. Sites e tecnologia por assinatura a partir de {price}/mês, com implantação definida em proposta comercial.',
    title: 'Planos mensais de sites e soluções tecnológicas.',
    breadcrumb: 'Planos',
    plansLink: 'Ver os planos',
    compareLink: 'Comparar os planos',
    what: {
      eyebrow: 'Como funciona',
      title: 'Você não precisa ter um departamento de tecnologia.',
      description:
        'Você pode contar com a 55 Tech. Na tecnologia por assinatura, uma mensalidade cobre o acompanhamento contínuo, com escopo e capacidade definidos em proposta.',
      cards: [
        {
          title: 'Para quem é',
          icon: 'users' as IconName,
          description:
            'Para empresas e profissionais que querem manter e evoluir a presença digital sem começar um projeto novo a cada necessidade.',
        },
        {
          title: 'Acompanhamento contínuo',
          icon: 'repeat' as IconName,
          description:
            'Manutenção, atualizações e melhorias feitas por quem já conhece o seu negócio.',
        },
        {
          title: 'Evolução planejada',
          icon: 'trending-up' as IconName,
          description:
            'As prioridades são combinadas ao longo do tempo, dentro da capacidade contratada.',
        },
      ],
    },
    list: { eyebrow: 'Planos', title: 'Três níveis de acompanhamento.' },
    comparison: {
      eyebrow: 'Comparação',
      title: 'O que muda entre os níveis.',
      caption: 'Comparação entre os planos mensais',
      feature: 'Recurso',
      included: 'Incluído',
      notIncluded: 'Não incluído',
      adjustments: 'Pequenos ajustes por mês',
      note: 'Referência geral. A capacidade e os recursos de cada contratação são definidos em proposta.',
      rows,
    },
    modes: {
      eyebrow: 'Modalidades',
      title: 'Assinatura mensal ou projeto avulso.',
      cards: [
        {
          title: 'Assinatura mensal',
          icon: 'repeat' as IconName,
          description:
            'Relacionamento contínuo: serviços, acompanhamento, manutenção ou evolução, conforme o escopo contratado. Não é o parcelamento de um projeto.',
        },
        {
          title: 'Projeto avulso',
          icon: 'package' as IconName,
          description:
            'Uma entrega com começo e fim, com escopo, etapas e investimento definidos em proposta.',
        },
      ],
    },
    setup: {
      eyebrow: 'Implantação',
      title: 'Como começamos.',
      description:
        'A implantação inicial é a criação, a configuração e o desenvolvimento das soluções contratadas. É um investimento próprio, definido na proposta.',
      steps: [
        {
          title: 'Conversa e diagnóstico',
          icon: 'message-square-text' as IconName,
          description: 'Entendemos o negócio, o que já existe e o que precisa ser resolvido.',
        },
        {
          title: 'Proposta',
          icon: 'file-text' as IconName,
          description:
            'Definimos escopo, implantação, mensalidade, capacidade de atendimento e condições.',
        },
        {
          title: 'Implantação',
          icon: 'rocket' as IconName,
          description:
            'Começa com a proposta aprovada, o contrato formalizado, a entrada confirmada e os materiais necessários disponíveis.',
        },
      ],
    },
    monthly: {
      eyebrow: 'Todo mês',
      title: 'Como funciona a evolução mensal.',
      description:
        'A mensalidade cobre manutenção, hospedagem gerenciada, suporte, acompanhamento e capacidade de evolução conforme o plano. As criações da implantação não se repetem todo mês.',
      steps: [
        {
          title: 'Prioridades combinadas',
          icon: 'clipboard-list' as IconName,
          description: 'Você informa o que precisa e definimos o que entra primeiro.',
        },
        {
          title: 'Execução',
          icon: 'code-xml' as IconName,
          description: 'Fazemos as atualizações e melhorias dentro da capacidade do plano.',
        },
        {
          title: 'Acompanhamento',
          icon: 'chart-column' as IconName,
          description: 'Revisamos o que foi feito e os próximos passos.',
        },
      ],
    },
    terms: {
      eyebrow: 'Condições',
      title: 'Limites e condições de contratação.',
      cards: [
        {
          title: 'Pequenos ajustes',
          icon: 'settings-2' as IconName,
          description:
            'Alterações pontuais de conteúdo, imagens, informações ou configurações simples. O número de solicitações e o tempo do mês valem juntos. Demandas maiores são orçadas à parte.',
        },
        {
          title: 'Suporte técnico',
          icon: 'shield-check' as IconName,
          description:
            'Todos os planos têm suporte para corrigir problemas nas soluções contratadas. Novas funcionalidades e mudanças evolutivas são outro tipo de pedido.',
        },
        {
          title: 'Prioridade',
          icon: 'clock' as IconName,
          description:
            'Suporte prioritário é prioridade na fila de solicitações, em dias úteis. Não é atendimento 24 horas nem resolução imediata.',
        },
        {
          title: 'Custos de terceiros',
          icon: 'package' as IconName,
          description:
            'Domínio, infraestrutura adicional, licenças, APIs e ferramentas de terceiros, inclusive de inteligência artificial, são esclarecidos na proposta quando se aplicam.',
        },
        {
          title: 'O que os planos não incluem',
          icon: 'x' as IconName,
          description:
            'Gestão de redes sociais, gestão de tráfego pago, desenvolvimento ou suporte ilimitados e garantia de posição em buscas ou de resultados.',
        },
        {
          title: 'Contrato',
          icon: 'file-text' as IconName,
          description:
            'Permanência, cancelamento, propriedade intelectual, reajustes e demais condições são estabelecidos em contrato.',
        },
      ],
    },
    custom: {
      title: 'Precisa de algo diferente?',
      description:
        'Sistemas, CRM, aplicativos web instaláveis, automações, integrações e inteligência artificial podem ser compostos a partir do Prime. Cada um é dimensionado por escopo e implantação, e a mensalidade pode ficar acima do valor inicial.',
      cta: 'Pedir uma proposta personalizada',
    },
    faq: {
      eyebrow: 'Dúvidas',
      title: 'Perguntas sobre os planos.',
      items: [
        {
          question: 'O que é tecnologia por assinatura?',
          answer:
            'É um relacionamento mensal em que a 55 Tech cria as soluções na implantação e depois cuida delas: hospedagem gerenciada, manutenção, suporte e evolução dentro dos limites do plano contratado.',
        },
        {
          question: 'A hospedagem está incluída nos planos mensais?',
          answer:
            'Sim. Todos os planos mensais incluem hospedagem gerenciada para as soluções contempladas no escopo contratado. Eventuais custos adicionais de domínio, infraestrutura, licenças e serviços de terceiros serão informados na proposta comercial.',
        },
        {
          question: 'Qual plano combina com a minha empresa?',
          answer:
            'O Essential atende quem precisa estabelecer uma presença profissional. O Growth é para quem quer um site institucional, campanhas e acompanhamento dos resultados. O Prime é para quem pretende investir em digitalização, com sistemas e automações compostos por escopo.',
        },
        {
          question: 'A mensalidade é o parcelamento de um projeto?',
          answer:
            'Não. A assinatura é um relacionamento contínuo de serviços, acompanhamento, manutenção ou evolução. O projeto avulso é outra modalidade.',
        },
        {
          question: 'Existe valor de implantação?',
          answer:
            'Sim. Além da mensalidade, há um investimento inicial de implantação, dimensionado conforme o escopo e definido em proposta personalizada.',
        },
        {
          question: 'O que define o valor da minha mensalidade?',
          answer:
            'O escopo, a complexidade, a capacidade mensal de atendimento e evolução, a infraestrutura, as integrações, os serviços de terceiros e, quando for o caso, os custos de ferramentas e de inteligência artificial.',
        },
        {
          question: 'As atualizações são ilimitadas?',
          answer:
            'Não. Cada plano tem um número de pequenos ajustes e um tempo máximo por mês. Demandas maiores são avaliadas e orçadas separadamente.',
        },
        {
          question: 'O plano Prime inclui sistema ou aplicativo?',
          answer:
            'Não automaticamente. Sistemas, aplicativos, integrações e recursos de inteligência artificial têm escopo e capacidade definidos em proposta.',
        },
        {
          question: 'Como ficam cancelamento, propriedade e reajustes?',
          answer:
            'Permanência, cancelamento, propriedade intelectual, transferência de código, hospedagem, reajustes e demais condições são estabelecidos em contrato.',
        },
      ] satisfies FaqItem[],
    },
  },
};
