// Etapas da contratação e da entrega, os passos depois do pedido de orçamento e os formatos de
// trabalho. Os ícones são nomes de src/components/ui/icons.ts.
import type { IconName } from '../components/ui/icons';

export interface Step {
  title: string;
  description: string;
  /** Ícone da etapa; sem ele, a etapa mostra o número. */
  icon?: IconName;
}

export const steps: Step[] = [
  {
    title: 'Conversa inicial',
    icon: 'message-square-text',
    description: 'Entendemos o seu negócio, o momento da empresa e o que você precisa resolver.',
  },
  {
    title: 'Diagnóstico e proposta',
    icon: 'file-text',
    description:
      'Avaliamos a sua necessidade e, quando houver alinhamento, apresentamos uma proposta com escopo, prazo e investimento definidos.',
  },
  {
    title: 'Design e desenvolvimento',
    icon: 'code-xml',
    description: 'Construímos a solução em etapas, com validações suas ao longo do caminho.',
  },
  {
    title: 'Entrega',
    icon: 'rocket',
    description: 'Publicamos, testamos e explicamos como usar e manter o que foi entregue.',
  },
  {
    title: 'Acompanhamento',
    icon: 'refresh-cw',
    description: 'Se fizer sentido, seguimos com melhorias, manutenção e análise de resultados.',
  },
];

/** "O que acontece em seguida", em /contato/: do pedido de orçamento ao início do projeto. */
export const afterRequestSteps: Step[] = [
  {
    title: 'Recebemos a sua solicitação',
    icon: 'message-circle',
    description:
      'A Crislaine, do Atendimento e Sucesso do Cliente, organiza as informações e retorna para dar sequência.',
  },
  {
    title: 'Entendemos a necessidade',
    icon: 'scan-search',
    description:
      'Conversamos sobre o objetivo, o prazo desejado e o que já existe na sua empresa. As questões técnicas são avaliadas pelo Enrico, de Produto e Tecnologia.',
  },
  {
    title: 'Proposta personalizada',
    icon: 'file-text',
    description:
      'Quando houver alinhamento, preparamos uma proposta com escopo, etapas, prazo, investimento e condições de pagamento.',
  },
  {
    title: 'O projeto começa',
    icon: 'rocket',
    description:
      'O trabalho começa com a proposta aprovada, o contrato formalizado, a entrada confirmada e os materiais necessários disponíveis. A partir daí, seguimos em etapas e entregas.',
  },
];

/**
 * Completa a etapa "Proposta personalizada" quando o Sócio de Negócios está visível
 * (`showBusinessPartner`, em team.ts).
 */
export const negotiationNote = 'A negociação é conduzida pelo Dr. Michel, de Negócios.';

export const workFormats: Step[] = [
  {
    title: 'Assinatura mensal',
    icon: 'repeat',
    description:
      'Desenvolvimento, manutenção e evolução contínuos, nos planos 55 Essential, Growth e Prime ou sob medida, com escopo e capacidade definidos em proposta.',
  },
  {
    title: 'Projetos avulsos',
    icon: 'package',
    description:
      'Site, landing page, identidade visual, sistema ou aplicativo, com escopo, etapas e investimento definidos em proposta.',
  },
  {
    title: 'Consultoria e otimização',
    icon: 'gauge',
    description: 'Auditoria de site, SEO técnico, UX e analytics, com escopo definido em proposta.',
  },
];
