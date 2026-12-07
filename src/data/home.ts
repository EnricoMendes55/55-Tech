// Textos do hero da Home (Fase 5.2). O slogan oficial continua em site.tagline (título da página,
// compartilhamento, dados estruturados e rodapé); o H1 diz o que a 55 Tech faz.
import type { IconName } from '../components/ui/icons';

export const homeHero = {
  eyebrow: 'Soluções digitais sob medida',
  /** O título é `titleStart` + `titleHighlight` (este em gradiente). */
  titleStart: 'Sites, sistemas e soluções digitais',
  titleHighlight: 'para a sua empresa.',
  description:
    'Desenvolvemos soluções tecnológicas que fortalecem sua presença digital, simplificam processos e acompanham a evolução do seu negócio.',
  /** CTA secundário: leva aos serviços na própria página. */
  solutionsCta: { label: 'Conheça nossas soluções', anchor: 'servicos' },
  /** Diferenciais curtos, só com informações já aprovadas (about.ts, solutions.ts, coverage). */
  highlights: [
    { icon: 'clipboard-check', text: 'Escopo e investimento definidos antes de começar' },
    { icon: 'users', text: 'Atendimento próximo, do início ao fim' },
    { icon: 'map-pin', text: 'Atendimento no Brasil e no exterior' },
  ] satisfies { icon: IconName; text: string }[],
  /** Composição de dispositivos (imagem gerada por tools/hero/render.mjs). */
  mockup: {
    alt: 'Demonstração conceitual de soluções da 55 Tech: no notebook, o site de uma empresa fictícia; no tablet, um painel de gestão com pedidos do dia e entregas; no celular, um aplicativo que acompanha um desses pedidos.',
    caption: 'Demonstração conceitual: site, sistema de gestão e aplicativo.',
  },
};
