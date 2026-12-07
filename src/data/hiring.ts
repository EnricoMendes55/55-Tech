// Seção "Como funciona a contratação" (/servicos/#contratacao) e os links que levam a ela.
// Só condições gerais: validade de proposta, percentuais, prazos internos e regras de contrato
// ficam na proposta e no contrato, não no site.
import type { IconName } from '../components/ui/icons';

export interface HiringTerm {
  title: string;
  description: string;
  icon: IconName;
}

const terms: HiringTerm[] = [
  {
    title: 'Orçamento personalizado',
    icon: 'settings-2',
    description:
      'Cada projeto recebe um orçamento próprio, de acordo com o escopo. Os valores exibidos são o ponto de partida: a proposta final depende do escopo.',
  },
  {
    title: 'Proposta antes de começar',
    icon: 'clipboard-check',
    description:
      'Cada solicitação é avaliada antes. Quando houver alinhamento, a proposta traz escopo, etapas, prazo, investimento e número de revisões. O trabalho começa com a proposta aprovada, o contrato formalizado, a entrada confirmada e os materiais necessários disponíveis.',
  },
  {
    title: 'Pagamento por etapas',
    icon: 'layers',
    description:
      'Uma entrada no início e parcelas ligadas às entregas, conforme definido na proposta.',
  },
  {
    title: 'Mudanças combinadas',
    icon: 'refresh-cw',
    description:
      'Pedidos fora do escopo são avaliados e orçados antes, e só são feitos com a sua aprovação.',
  },
  {
    title: 'Serviços de terceiros à parte',
    icon: 'link',
    description:
      'Hospedagem, domínio, licenças e outros serviços de terceiros são informados separadamente e, sempre que possível, ficam em nome da sua empresa.',
  },
  {
    title: 'Acompanhamento opcional',
    icon: 'repeat',
    description:
      'Depois da entrega, você pode contratar manutenção evolutiva ou acompanhamento contínuo, se fizer sentido para o seu negócio.',
  },
];

export const hiring = {
  eyebrow: 'Contratação',
  title: 'Como funciona a contratação.',
  description:
    'Condições claras desde o primeiro contato. Os detalhes de cada projeto ficam na proposta e no contrato.',
  terms,
  /** Link ao final da seção, para as perguntas frequentes de /contato/. */
  faqLink: { lead: 'Tem outra dúvida?', label: 'Veja as perguntas frequentes →' },
  /** Link para esta seção, abaixo de "O que acontece em seguida" em /contato/. */
  linkLabel: 'Veja como funciona a contratação →',
};
