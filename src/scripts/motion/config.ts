// Configuração central do movimento (Fase 5.3). Os valores de CSS (durações, curvas, distâncias
// das entradas no carregamento e da abertura) ficam em src/styles/motion.css; aqui ficam os dos
// scripts. Para desligar um recurso no site inteiro, basta trocar a chave para false.
export const motionConfig = {
  /** Desliga todo o movimento feito por script (entradas na rolagem, parallax e rolagem suave). */
  enabled: true,
  /** Rolagem suave (Lenis), só no computador com mouse ou trackpad. */
  smoothScroll: true,
  /** Entradas dos elementos ao chegar na tela (data-reveal e data-reveal-group). */
  reveals: true,
  /** Profundidade durante a rolagem (data-parallax), só no computador. */
  parallax: true,
} as const;

/** Onde os efeitos de computador ligam: tela larga, mouse ou trackpad e sem movimento reduzido. */
export const desktopQuery =
  '(min-width: 64rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

/** Rolagem suave: quanto menor o lerp, mais longa a desaceleração (0,1 é o padrão do Lenis). */
export const smoothScrollOptions = {
  lerp: 0.11,
  wheelMultiplier: 1,
} as const;

/** Entradas na rolagem. Distâncias em px: a primeira para o computador, a segunda para o celular. */
export const revealTokens = {
  duration: 900,
  /** Curva "ease-out-expo": arranca rápido e desacelera longamente até encaixar. */
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  distanceSide: [56, 24],
  distanceUp: [32, 16],
  /** Intervalo entre os itens de um grupo (ms) e máximo de itens escalonados no celular. */
  stagger: [90, 60],
  mobileMaxStagger: 4,
  /** O elemento entra quando o topo dele passa desta fração da altura da tela. */
  viewportTrigger: 0.88,
} as const;
