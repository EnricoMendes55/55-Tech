// Camada de movimento: um único script por página (carregado pelo BaseLayout, depois do conteúdo).
// Decide o que ligar conforme a preferência de movimento, a largura da tela e o tipo de ponteiro, e
// lê os atributos data-* dos componentes. A abertura e as entradas do topo são só CSS
// (src/styles/motion.css e BrandIntro.astro) e não dependem deste script.
import { desktopQuery, motionConfig, reducedMotionQuery } from './config';
import { disableParallax, enableParallax } from './parallax';
import { initReveals, revealAll } from './reveal';
import { disableSmoothScroll, enableSmoothScroll } from './smoothScroll';

function safely(task: () => void) {
  try {
    task();
  } catch (error) {
    // Uma falha nunca pode deixar conteúdo escondido nem a rolagem travada.
    revealAll();
    disableParallax();
    disableSmoothScroll();
    console.error(error);
  }
}

if (motionConfig.enabled) {
  const reduced = window.matchMedia(reducedMotionQuery);
  const desktop = window.matchMedia(desktopQuery);

  const applyDesktop = () =>
    safely(() => {
      if (desktop.matches && motionConfig.smoothScroll) enableSmoothScroll();
      else disableSmoothScroll();
      if (desktop.matches && motionConfig.parallax) enableParallax();
      else disableParallax();
    });

  safely(() => {
    if (!reduced.matches && motionConfig.reveals) initReveals(!desktop.matches);
  });
  applyDesktop();

  desktop.addEventListener('change', applyDesktop);
  // A preferência de movimento reduzido mudou durante a visita: tudo aparece e fica parado.
  reduced.addEventListener('change', () => {
    if (reduced.matches) revealAll();
  });
}
