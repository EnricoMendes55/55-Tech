// Profundidade durante a rolagem: elementos com data-parallax="0.08" se deslocam mais devagar que
// a página (valores positivos) ou mais depressa (negativos). Só no computador.
//
// Usa a propriedade CSS `translate`, separada do `transform`: não briga com as entradas (que
// animam `transform`) nem com efeitos de hover. Só calcula os elementos visíveis e só quando a
// página rola; parada, não há nenhum laço rodando.

interface Layer {
  el: HTMLElement;
  speed: number;
  /** Posição inicial, para o elemento não "pular" quando o script começa. */
  base: number;
}

const visible = new Set<Layer>();
let layers: Layer[] = [];
let observer: IntersectionObserver | undefined;
let frame = 0;

function centerOffset(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  // Mede sem o deslocamento atual, para o cálculo não se realimentar.
  const current = Number.parseFloat(el.style.translate.split(' ')[1] ?? '0') || 0;
  return rect.top - current + rect.height / 2 - window.innerHeight / 2;
}

function update() {
  frame = 0;
  for (const layer of visible) {
    const y = (layer.base - centerOffset(layer.el)) * layer.speed;
    layer.el.style.translate = `0 ${y.toFixed(1)}px`;
  }
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update);
}

export function enableParallax() {
  if (observer || !('IntersectionObserver' in window)) return;
  const items = document.querySelectorAll<HTMLElement>('[data-parallax]');
  if (!items.length) return;

  layers = Array.from(items, (el) => {
    const offset = centerOffset(el);
    // Elemento já na tela ao carregar: parte da posição atual (sem salto). Fora da tela: parte do
    // centro, para encaixar no lugar original quando estiver no meio da tela.
    const onScreen = Math.abs(offset) < window.innerHeight / 2 + el.offsetHeight / 2;
    return { el, speed: Number(el.dataset.parallax) || 0, base: onScreen ? offset : 0 };
  });
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const layer = layers.find((item) => item.el === entry.target);
        if (!layer) continue;
        if (entry.isIntersecting) visible.add(layer);
        else visible.delete(layer);
      }
      onScroll();
    },
    { rootMargin: '20% 0px' },
  );
  layers.forEach((layer) => observer?.observe(layer.el));
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function disableParallax() {
  observer?.disconnect();
  observer = undefined;
  window.removeEventListener('scroll', onScroll);
  cancelAnimationFrame(frame);
  frame = 0;
  visible.clear();
  layers.forEach(({ el }) => (el.style.translate = ''));
  layers = [];
}
