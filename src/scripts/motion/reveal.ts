// Entradas dos elementos ao chegarem na tela, lidas de atributos nos componentes:
//   data-reveal="left|right|up"              o próprio elemento entra (desliza e ganha opacidade);
//   data-reveal-group="up|left|right|..."    os filhos entram em sequência (escalonados);
//   data-reveal-items=":scope > ul > li"     (opcional) quais filhos do grupo, por seletor;
//   data-reveal-order="2"                    (opcional) espera N passos a mais (entrar por último).
//
// Cascata: os elementos que chegam à tela juntos entram um depois do outro, na ordem da página (até
// 4 passos; os demais entram junto com o quarto).
//
// Conteúdo visível por padrão: o HTML e o CSS mostram tudo. Só o que está ABAIXO da tela no início
// é escondido aqui, para entrar ao chegar. Se o script falhar, nada fica invisível; se falhar depois
// de esconder, `revealAll` mostra tudo de uma vez.
import { revealTokens as t } from './config';

type Kind = 'left' | 'right' | 'up';

interface Target {
  el: HTMLElement;
  kind: Kind;
  /** Passos extras de espera, além da posição na cascata. */
  order: number;
}

const PENDING = 'reveal-pending';
const pending = new Map<Element, Target>();
let observer: IntersectionObserver | undefined;

function frames(kind: Kind, mobile: boolean): Keyframe[] {
  const side = t.distanceSide[mobile ? 1 : 0];
  const up = t.distanceUp[mobile ? 1 : 0];
  switch (kind) {
    case 'left':
      return [
        { opacity: 0, transform: `translate3d(${-side}px, 0, 0)` },
        { opacity: 1, transform: 'none' },
      ];
    case 'right':
      return [
        { opacity: 0, transform: `translate3d(${side}px, 0, 0)` },
        { opacity: 1, transform: 'none' },
      ];
    default:
      return [
        { opacity: 0, transform: `translate3d(0, ${up}px, 0)` },
        { opacity: 1, transform: 'none' },
      ];
  }
}

/** Volta ao CSS normal sem acionar as transições do elemento (hover), que disputariam a entrada. */
function unhide(targets: Target[]) {
  // Só os poucos elementos com transição pagam o recálculo forçado de estilo.
  const guarded = targets.filter(({ el }) => el.classList.contains('transition'));
  guarded.forEach(({ el }) => (el.style.transition = 'none'));
  targets.forEach(({ el }) => el.classList.remove(PENDING));
  if (!guarded.length) return;
  void document.body.offsetHeight;
  guarded.forEach(({ el }) => el.style.removeProperty('transition'));
}

function play(targets: Target[], mobile: boolean) {
  // Primeiro todos voltam a ser visíveis pelo CSS; a animação (aplicada na mesma tarefa, antes da
  // próxima pintura) é que os traz do estado inicial. Se ela falhar, ficam simplesmente visíveis.
  unhide(targets);
  const step = t.stagger[mobile ? 1 : 0];
  targets.forEach(({ el, kind, order }, index) => {
    // fill "backwards": segura o estado inicial durante o atraso e, ao terminar, devolve o controle
    // ao CSS (o hover dos cards volta a funcionar normalmente).
    el.animate(frames(kind, mobile), {
      duration: t.duration,
      easing: t.easing,
      delay: (Math.min(index, t.maxStagger - 1) + order) * step,
      fill: 'backwards',
    });
  });
}

/** Termina na hora as animações do elemento (as infinitas, se houver, são ignoradas). */
function finish(el: Element) {
  for (const animation of el.getAnimations()) {
    if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish();
  }
}

/** Mostra imediatamente tudo o que ainda espera entrar (erro, movimento reduzido, impressão). */
export function revealAll() {
  observer?.disconnect();
  observer = undefined;
  pending.forEach(({ el }) => el.classList.remove(PENDING));
  pending.clear();
  document.querySelectorAll('[data-reveal], [data-reveal-group] *').forEach(finish);
}

function collect(): Target[] {
  const found: Target[] = [];
  const add = (el: HTMLElement, kind: string | undefined) =>
    found.push({ el, kind: (kind || 'up') as Kind, order: Number(el.dataset.revealOrder) || 0 });

  document
    .querySelectorAll<HTMLElement>('[data-reveal]')
    .forEach((el) => add(el, el.dataset.reveal));
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const selector = group.dataset.revealItems;
    const items = selector
      ? group.querySelectorAll<HTMLElement>(selector)
      : (group.children as HTMLCollectionOf<HTMLElement>);
    Array.from(items).forEach((el) => add(el, group.dataset.revealGroup));
  });

  return found;
}

/** Ordem da página, para a cascata seguir a leitura. */
const byDocumentOrder = (a: Target, b: Target) =>
  a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

export function initReveals(mobile: boolean) {
  if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

  const limit = window.innerHeight * t.viewportTrigger;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  // Link com âncora (#contato): a seção pedida já aparece pronta, sem entrada.
  const anchored = location.hash && document.getElementById(location.hash.slice(1));
  for (const target of collect()) {
    if (anchored && anchored.contains(target.el)) continue;
    const { top } = target.el.getBoundingClientRect();
    // Já visível, mesmo em parte (ou acima da tela, como depois de abrir uma âncora): fica como
    // está, sem sumir e reaparecer. O mesmo vale para o que está tão no fim da página que nunca
    // chegaria ao ponto de entrada.
    if (top < window.innerHeight || top + window.scrollY - maxScroll >= limit) continue;
    target.el.classList.add(PENDING);
    pending.set(target.el, target);
  }

  // Teclado e formulários: o que recebe foco aparece na hora, sem esperar (nem terminar) a entrada.
  document.addEventListener('focusin', (event) => {
    const focused = event.target as Element;
    for (const [el, target] of pending) {
      if (!el.contains(focused)) continue;
      observer?.unobserve(el);
      pending.delete(el);
      unhide([target]);
    }
    for (let el: Element | null = focused; el; el = el.parentElement) finish(el);
  });
  if (!pending.size) return;

  observer = new IntersectionObserver(
    (entries) => {
      try {
        const arrived: Target[] = [];
        for (const entry of entries) {
          const target = entry.isIntersecting && pending.get(entry.target);
          if (!target) continue;
          observer?.unobserve(entry.target);
          pending.delete(entry.target);
          arrived.push(target);
        }
        if (arrived.length) play(arrived.sort(byDocumentOrder), mobile);
      } catch (error) {
        // Falha depois de esconder os elementos: mostra tudo de uma vez.
        revealAll();
        console.error(error);
      }
    },
    { rootMargin: `0px 0px -${Math.round((1 - t.viewportTrigger) * 100)}% 0px` },
  );
  pending.forEach((_target, el) => observer?.observe(el));
  // Impressão: tudo visível.
  window.addEventListener('beforeprint', revealAll);
}
