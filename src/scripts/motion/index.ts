// Camada de movimento: um único script por página (carregado pelo BaseLayout, depois do conteúdo).
// Só cuida das entradas na rolagem (data-reveal). A abertura e as entradas do topo são só CSS
// (src/styles/motion.css e BrandIntro.astro) e não dependem deste script. A rolagem é a nativa do
// navegador: a rolagem suave por script (Lenis) e o parallax saíram por deixarem a resposta da
// roda do mouse mais lenta e a página mais pesada (ver docs/architecture.md).
import { mobileQuery, motionConfig, reducedMotionQuery } from './config';
import { initReveals, revealAll } from './reveal';

if (motionConfig.enabled) {
  const reduced = window.matchMedia(reducedMotionQuery);
  try {
    if (!reduced.matches) initReveals(window.matchMedia(mobileQuery).matches);
  } catch (error) {
    // Uma falha nunca pode deixar conteúdo escondido.
    revealAll();
    console.error(error);
  }
  // A preferência de movimento reduzido mudou durante a visita: tudo aparece e fica parado.
  reduced.addEventListener('change', () => {
    if (reduced.matches) revealAll();
  });
}
