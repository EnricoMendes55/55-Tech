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
    'Além da mensalidade, pode haver um investimento inicial de implantação. A assinatura não é o parcelamento de um projeto.',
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
  /** Benefícios de referência; os quatro primeiros aparecem na Home. */
  features: string[];
}

const items: PlanText[] = [
  {
    id: 'essential',
    positioning: 'Para começar',
    audience:
      'Pequenos negócios, profissionais autônomos e empresas que precisam estabelecer uma presença digital profissional.',
    features: [
      'Presença digital profissional',
      'Site ou landing page de escopo básico, conforme a implantação contratada',
      'Hospedagem gerenciada dentro dos limites contratados',
      'SEO técnico básico',
      'Suporte técnico',
      'Pequenas atualizações mensais',
    ],
  },
  {
    id: 'growth',
    positioning: 'Para crescer',
    audience:
      'Empresas que desejam evoluir continuamente a presença digital, melhorar processos e ampliar oportunidades comerciais.',
    features: [
      'Recursos do Essential',
      'Possibilidade de uma presença digital mais completa',
      'SEO e evolução da visibilidade digital',
      'Acompanhamento de métricas',
      'Automações simples, conforme a capacidade contratada',
      'Maior capacidade de atualizações e melhorias',
      'Atendimento prioritário',
    ],
  },
  {
    id: 'prime',
    positioning: 'Para ir além',
    audience:
      'Empresas que desejam investir continuamente em tecnologia, inovação, automação e inteligência artificial.',
    features: [
      'Recursos do Growth',
      'Soluções digitais integradas',
      'Automações avançadas, conforme o escopo',
      'Inteligência artificial aplicada ao negócio, conforme o escopo',
      'Integrações entre ferramentas e sistemas, conforme o escopo',
      'Capacidade ampliada de evolução tecnológica',
      'Acompanhamento estratégico',
      'Atendimento prioritário',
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
  { label: 'Presença digital', essential: 'Básica', growth: 'Mais completa', prime: 'Integrada' },
  { label: 'Hospedagem gerenciada', essential: true, growth: true, prime: true },
  { label: 'Suporte técnico', essential: true, growth: true, prime: true },
  { label: 'SEO', essential: 'Técnico básico', growth: 'Em evolução', prime: 'Em evolução' },
  { label: 'Atualizações', essential: 'Pequenas', growth: 'Mais espaço', prime: 'Ampliadas' },
  { label: 'Métricas', essential: false, growth: true, prime: true },
  { label: 'Automações', essential: false, growth: 'Simples', prime: 'Avançadas' },
  { label: 'Inteligência artificial', essential: false, growth: false, prime: true },
  { label: 'Integrações', essential: false, growth: false, prime: true },
  { label: 'Acompanha­mento estratégico', essential: false, growth: false, prime: true },
  { label: 'Atendimento prioritário', essential: false, growth: true, prime: true },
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
  items,
  page: {
    seoTitle: 'Planos mensais',
    seoDescription:
      'Tecnologia por assinatura: planos 55 Essential, Growth e Prime para desenvolver, manter e evoluir as soluções digitais da sua empresa.',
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
        'A implantação é dimensionada conforme o projeto, e o valor dela é informado na proposta.',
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
        'As atualizações e melhorias respeitam a capacidade contratada. Não há desenvolvimento, revisões ou suporte ilimitados.',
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
    custom: {
      title: 'Precisa de algo diferente?',
      description:
        'Projetos maiores ou com necessidades próprias recebem uma contratação personalizada, que pode ter mensalidade superior aos valores iniciais.',
      cta: 'Pedir uma proposta personalizada',
    },
    faq: {
      eyebrow: 'Dúvidas',
      title: 'Perguntas sobre os planos.',
      items: [
        {
          question: 'A mensalidade é o parcelamento de um projeto?',
          answer:
            'Não. A assinatura é um relacionamento contínuo de serviços, acompanhamento, manutenção ou evolução. O projeto avulso é outra modalidade.',
        },
        {
          question: 'Existe valor de implantação?',
          answer:
            'Pode existir um investimento inicial de implantação, além da mensalidade. Ele é dimensionado conforme o projeto e informado na proposta.',
        },
        {
          question: 'O que define o valor da minha mensalidade?',
          answer:
            'O escopo, a complexidade, a capacidade mensal de atendimento e evolução, a infraestrutura, as integrações, os serviços de terceiros e, quando for o caso, os custos de ferramentas e de inteligência artificial.',
        },
        {
          question: 'As atualizações são ilimitadas?',
          answer: 'Não. A capacidade mensal de atendimento e evolução é definida na proposta.',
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
