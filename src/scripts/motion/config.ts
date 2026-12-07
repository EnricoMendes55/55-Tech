// Configuração central do movimento (Fase 5.3). Os valores de CSS (abertura e entradas do topo)
// ficam em src/styles/motion.css; aqui ficam os das entradas na rolagem, com os mesmos números.
// Para desligar as entradas na rolagem no site inteiro, basta trocar `enabled` para false.
export const motionConfig = {
  /** Entradas dos elementos ao chegar na tela (data-reveal e data-reveal-group). */
  enabled: true,
} as const;

/** Celular e tablet: deslocamentos menores. */
export const mobileQuery = '(max-width: 63.99rem)';
export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

/**
 * Entradas na rolagem ("slide & fade" em cascata). Distâncias em px: a primeira para o computador,
 * a segunda para o celular. Mesmos valores das entradas do topo em motion.css.
 */
export const revealTokens = {
  duration: 600,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  distanceSide: [32, 20],
  distanceUp: [16, 12],
  /** Intervalo entre os itens de um grupo (ms) e máximo de itens escalonados no celular. */
  stagger: [80, 60],
  mobileMaxStagger: 4,
  /** O elemento entra quando o topo dele passa desta fração da altura da tela. */
  viewportTrigger: 0.88,
} as const;
