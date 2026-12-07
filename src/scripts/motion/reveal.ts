// Entradas dos elementos ao chegarem na tela, lidas de atributos nos componentes:
//   data-reveal="left|right|up|scale|mask"   o próprio elemento entra;
//   data-reveal-group="up|left|right|..."    os filhos entram em sequência (escalonados);
//   data-reveal-items=":scope > ul > li"     (opcional) quais filhos do grupo, por seletor.
//
// Conteúdo visível por padrão: o HTML e o CSS mostram tudo. Só o que está ABAIXO da tela no início
// é escondido aqui, para entrar ao chegar. Se o script falhar, nada fica invisível; se falhar depois
// de esconder, `revealAll` mostra tudo de uma vez.
import { revealTokens as t } from './config';

type Kind = 'left' | 'right' | 'up' | 'scale' | 'mask';

interface Target {
  el: HTMLElement;
  kind: Kind;
  delay: number;
}

const PENDING = 'reveal-pending';
const pending = new Map<Element, Target[]>();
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
    case 'scale':
      return [
        { opacity: 0, transform: `translate3d(0, ${up / 2}px, 0) scale(0.94)` },
        { opacity: 1, transform: 'none' },
      ];
    case 'mask':
      return [
        {
          opacity: 0,
          clipPath: 'inset(0 100% 0 0)',
          transform: `translate3d(${-side / 3}px, 0, 0)`,
        },
        { opacity: 1, clipPath: 'inset(0 0% 0 0)', transform: 'none' },
      ];
    default:
      return [
        { opacity: 0, transform: `translate3d(0, ${up}px, 0)` },
        { opacity: 1, transform: 'none' },
      ];
  }
}

function play(targets: Target[], mobile: boolean) {
  // Primeiro todos voltam a ser visíveis pelo CSS; a animação (aplicada na mesma tarefa, antes da
  // próxima pintura) é que os traz do estado inicial. Se ela falhar, ficam simplesmente visíveis.
  targets.forEach(({ el }) => el.classList.remove(PENDING));
  for (const { el, kind, delay } of targets) {
    // fill "backwards": segura o estado inicial durante o atraso e, ao terminar, devolve o controle
    // ao CSS (o hover dos cards volta a funcionar normalmente).
    el.animate(frames(kind, mobile), {
      duration: t.duration,
      easing: t.easing,
      delay,
      fill: 'backwards',
    });
  }
}

function show(targets: Target[]) {
  for (const { el } of targets) {
    el.getAnimations().forEach((animation) => animation.finish());
    el.classList.remove(PENDING);
  }
}

/** Mostra imediatamente tudo o que ainda espera entrar (erro, movimento reduzido, impressão). */
export function revealAll() {
  observer?.disconnect();
  observer = undefined;
  pending.forEach(show);
  pending.clear();
}

function collect(mobile: boolean): Map<Element, Target[]> {
  const found = new Map<Element, Target[]>();
  const step = t.stagger[mobile ? 1 : 0];

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    found.set(el, [{ el, kind: (el.dataset.reveal || 'up') as Kind, delay: 0 }]);
  });

  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const kind = (group.dataset.revealGroup || 'up') as Kind;
    const selector = group.dataset.revealItems;
    const items = Array.from(
      selector
        ? group.querySelectorAll<HTMLElement>(selector)
        : (group.children as HTMLCollectionOf<HTMLElement>),
    );
    // Itens da mesma linha da grade entram juntos, em sequência, quando o primeiro deles chega na
    // tela; a linha seguinte espera a sua vez e recomeça a contagem.
    let row: Target[] = [];
    let rowTop = Number.NaN;
    for (const el of items) {
      const top = Math.round(el.getBoundingClientRect().top);
      if (top !== rowTop) {
        row = [];
        rowTop = top;
        found.set(el, row);
      }
      const order = mobile ? Math.min(row.length, t.mobileMaxStagger - 1) : row.length;
      row.push({ el, kind, delay: order * step });
    }
  });

  return found;
}

export function initReveals(mobile: boolean) {
  if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

  const limit = window.innerHeight * t.viewportTrigger;
  for (const [key, targets] of collect(mobile)) {
    // Já visível (ou acima da tela, como depois de abrir uma âncora): fica como está.
    if (key.getBoundingClientRect().top < limit) continue;
    targets.forEach(({ el }) => el.classList.add(PENDING));
    pending.set(key, targets);
  }
  if (!pending.size) return;

  observer = new IntersectionObserver(
    (entries) => {
      try {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const targets = pending.get(entry.target);
          observer?.unobserve(entry.target);
          pending.delete(entry.target);
          if (targets) play(targets, mobile);
        }
      } catch (error) {
        // Falha depois de esconder os elementos: mostra tudo de uma vez.
        revealAll();
        console.error(error);
      }
    },
    { rootMargin: `0px 0px -${Math.round((1 - t.viewportTrigger) * 100)}% 0px` },
  );
  pending.forEach((_targets, key) => observer?.observe(key));

  // Teclado: um elemento que recebe foco antes de entrar aparece na hora.
  document.addEventListener('focusin', (event) => {
    for (const [key, targets] of pending) {
      if (targets.some(({ el }) => el.contains(event.target as Node))) {
        observer?.unobserve(key);
        pending.delete(key);
        show(targets);
      }
    }
  });
  // Impressão: tudo visível.
  window.addEventListener('beforeprint', revealAll);
}
