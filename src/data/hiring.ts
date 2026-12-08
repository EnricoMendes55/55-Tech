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
      'Cada projeto ou assinatura recebe um orçamento próprio. Os valores exibidos são o ponto de partida: a proposta final depende do escopo.',
  },
  {
    title: 'Proposta antes de começar',
    icon: 'clipboard-check',
    description:
      'Cada solicitação é avaliada antes. Quando houver alinhamento, a proposta traz escopo, etapas, prazo, investimento e número de revisões. O trabalho começa com a proposta aprovada, o contrato formalizado, a entrada confirmada e os materiais necessários disponíveis.',
  },
  {
    title: 'Pagamento por modalidade',
    icon: 'layers',
    description:
      'No projeto avulso, uma entrada e parcelas ligadas às entregas. Na assinatura, investimento inicial de implantação e mensalidade. Tudo conforme a proposta.',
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
      'Nos planos mensais, a hospedagem gerenciada das soluções contratadas está incluída. Domínio, licenças, infraestrutura adicional e outros serviços de terceiros, e a hospedagem em projetos avulsos, são informados separadamente. Sempre que possível, ficam em nome da sua empresa.',
  },
  {
    title: 'Evolução contínua',
    icon: 'repeat',
    description:
      'Com a assinatura mensal, o acompanhamento continua. No projeto avulso, ela pode ser contratada depois da entrega, se fizer sentido.',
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
