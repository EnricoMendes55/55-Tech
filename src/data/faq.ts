// Perguntas frequentes (/contato/#perguntas-frequentes). Respostas gerais: valores, percentuais e
// condições específicas de cada projeto ficam na proposta e no contrato.

export interface FaqItem {
  question: string;
  answer: string;
}

const items: FaqItem[] = [
  {
    question: 'Quanto custa?',
    answer:
      'Os valores exibidos são o ponto de partida, tanto na assinatura mensal quanto no projeto avulso. O investimento depende do escopo, da complexidade e do prazo. Avaliamos a sua necessidade e, quando houver alinhamento, enviamos uma proposta com o investimento e as condições.',
  },
  {
    question: 'Posso contratar só um serviço?',
    answer:
      'Sim. Cada serviço pode ser contratado individualmente ou combinado com outros em uma solução integrada, conforme a necessidade da sua empresa.',
  },
  {
    question: 'Como funciona o pagamento?',
    answer:
      'No projeto avulso, com uma entrada e parcelas ligadas às entregas. Na assinatura, com uma mensalidade, além de um investimento inicial de implantação. As condições são definidas na proposta e no contrato.',
  },
  {
    question: 'Quantas revisões estão incluídas?',
    answer:
      'A quantidade de revisões é definida na proposta de cada projeto, de acordo com o serviço e o escopo.',
  },
  {
    question: 'E se eu quiser mudar algo durante o projeto?',
    answer:
      'O que está no escopo segue o combinado. Pedidos fora do escopo são avaliados e orçados antes, e só são feitos com a sua aprovação.',
  },
  {
    question: 'A hospedagem está incluída nos planos mensais?',
    answer:
      'Sim. Todos os planos mensais incluem hospedagem gerenciada para as soluções contempladas no escopo contratado. Eventuais custos adicionais de domínio, infraestrutura, licenças e serviços de terceiros serão informados na proposta comercial.',
  },
  {
    question: 'E no projeto avulso, hospedagem e domínio estão incluídos?',
    answer:
      'No projeto avulso, são serviços de terceiros, com custos informados separadamente. Sempre que possível, ficam em nome e sob controle da sua empresa, com acesso técnico autorizado para a 55 Tech.',
  },
  {
    question: 'Vocês atendem empresas de outros países?',
    answer:
      'Sim. A 55 Tech atende no Brasil e no exterior, em português, inglês e espanhol, com atendimento consultivo, personalizado e 100% online, de segunda a sexta-feira.',
  },
  {
    question: 'Existe manutenção depois da entrega?',
    answer:
      'A manutenção evolutiva e o acompanhamento contínuo podem ser contratados em uma assinatura mensal, desde o início ou depois da entrega. A correção de defeitos segue as condições do contrato e a legislação aplicável.',
  },
  {
    question: 'Como funciona a Auditoria Digital 55?',
    answer:
      'É um diagnóstico do seu site atual, com relatório de prioridades e reunião de apresentação. O escopo e as condições são definidos em proposta, antes de começar.',
  },
  {
    question: 'Vocês garantem resultados?',
    answer:
      'Não. Trabalhamos com diagnósticos, boas práticas e indicadores que dá para acompanhar, mas posição no Google, recomendações por inteligência artificial e vendas dependem de fatores que nenhuma empresa controla.',
  },
];

export const faq = {
  eyebrow: 'Dúvidas',
  title: 'Perguntas frequentes.',
  items,
};
