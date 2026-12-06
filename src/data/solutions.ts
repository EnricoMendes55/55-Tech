// Textos da seção Soluções integradas (home e /servicos/). Os ícones são nomes de
// src/components/ui/icons.ts.
import type { IconName } from '../components/ui/icons';

export const integratedSolutions = {
  eyebrow: 'Soluções integradas',
  /** Ícone da seção (também na etiqueta do guia "Por onde começar"). */
  icon: 'layers' as IconName,
  title: 'Contrate um serviço ou combine vários em um só projeto.',
  description:
    'Os serviços da 55 Tech funcionam sozinhos ou juntos. Quando o projeto exige, site, sistema e aplicativo podem compartilhar dados e processos, e a sua equipe deixa de repetir a mesma informação em lugares diferentes.',
  example:
    'Um pedido feito pelo site ou pelo aplicativo chega direto ao sistema de gestão, e o cliente acompanha o andamento pelo aplicativo.',
  scopeNote:
    'A integração não é automática: ela é definida no escopo de cada projeto, e você contrata só o que faz sentido para a sua empresa.',
  /** Os três pontos do diagrama e o centro que os liga. */
  diagram: {
    nodes: [
      { label: 'Site', icon: 'monitor' },
      { label: 'Sistema', icon: 'layout-dashboard' },
      { label: 'Aplicativo', icon: 'smartphone' },
    ] satisfies { label: string; icon: IconName }[],
    hub: 'Dados e processos compartilhados',
    hubIcon: 'database' as IconName,
  },
  /** Link ao final da seção: formulário com "Mais de um serviço (solução integrada)" selecionado. */
  quoteLinkLabel: 'Solicitar orçamento de uma solução integrada →',
  benefits: [
    {
      title: 'Uma equipe do início ao fim',
      icon: 'users' as IconName,
      description: 'Quem planeja é quem acompanha a entrega e a evolução.',
    },
    {
      title: 'Informação conectada',
      icon: 'link' as IconName,
      description: 'Dados cadastrados uma vez, usados onde forem necessários.',
    },
    {
      title: 'Evolução por etapas',
      icon: 'layers' as IconName,
      description: 'Comece por um serviço e integre os outros quando fizer sentido.',
    },
  ],
};
