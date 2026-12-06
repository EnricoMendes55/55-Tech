// Guia "Por onde começar" (home e /servicos/, âncora #por-onde-comecar): situações comuns que
// levam ao serviço indicado, para quem ainda não sabe o nome do serviço. Não é um questionário.

/**
 * Destino de uma situação: um serviço (nome do arquivo em src/content/services, sem `.md`) ou
 * a seção Soluções integradas da própria página.
 */
export type GuideTarget = { service: string } | { section: 'solucoes-integradas' };

export interface GuideSituation {
  situation: string;
  target: GuideTarget;
}

export const guide = {
  /** Âncora pública da seção. Mudar quebra o link do hero e links já compartilhados. */
  anchor: 'por-onde-comecar',
  eyebrow: 'Por onde começar',
  title: 'Qual solução faz sentido para a sua empresa?',
  description:
    'Você não precisa saber o nome do serviço. Encontre a situação mais parecida com a sua.',
  situations: [
    {
      situation:
        'Minha empresa ainda não tem uma marca definida, ou a atual não representa mais o negócio.',
      target: { service: 'identidade-visual' },
    },
    {
      situation:
        'Vou lançar uma campanha, um produto ou uma oferta e preciso de uma página para receber contatos.',
      target: { service: 'landing-pages' },
    },
    {
      situation: 'Preciso de um site que apresente a empresa com credibilidade.',
      target: { service: 'sites-profissionais' },
    },
    {
      situation: 'Organizamos processos em planilhas, papéis ou mensagens soltas.',
      target: { service: 'sistemas-personalizados' },
    },
    {
      situation: 'Clientes ou equipe precisam de um aplicativo no dia a dia.',
      target: { service: 'aplicativos' },
    },
    {
      situation: 'A empresa é pouco encontrada na internet ou recebe poucos contatos por ela.',
      target: { service: 'crescimento-e-visibilidade-digital' },
    },
    {
      situation: 'Já tenho um site, mas não sei o que melhorar primeiro.',
      target: { service: 'auditoria-digital-55' },
    },
    {
      situation: 'Preciso de mais de uma dessas soluções.',
      target: { section: 'solucoes-integradas' },
    },
  ] satisfies GuideSituation[],
  /** Fecho da seção: "Ainda em dúvida? [Solicite um orçamento] e conte o seu caso." */
  closing: {
    lead: 'Ainda em dúvida?',
    linkLabel: 'Solicite um orçamento',
    trail: 'e conte o seu caso.',
  },
  /** Atalho para o guia, no fim da seção Serviços da Home (ficava no hero até a Fase 5.2). */
  heroLink: {
    lead: 'Não sabe por onde começar?',
    label: 'Veja qual solução faz sentido →',
  },
};
