// Diferenciais da 55 Tech, exibidos na home (seção Sobre) e em /quem-somos/.
import type { IconName } from '../components/ui/icons';

export const differentiators: { title: string; description: string; icon: IconName }[] = [
  {
    title: 'Estratégia antes da tela',
    icon: 'compass',
    description: 'Primeiro entendemos o objetivo do negócio. Só depois decidimos o que construir.',
  },
  {
    title: 'Escopo claro',
    icon: 'clipboard-list',
    description: 'Escopo, prazo e investimento combinados antes de começar.',
  },
  {
    title: 'Resultados mensuráveis',
    icon: 'chart-column',
    description:
      'Trabalhamos com indicadores e melhorias que dá para acompanhar, sem prometer primeira posição no Google ou vendas garantidas.',
  },
  {
    title: 'Linguagem acessível',
    icon: 'messages-square',
    description: 'Explicamos cada decisão sem jargão, para você saber o que está contratando.',
  },
];
