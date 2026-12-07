// Rolagem suave (Lenis, MIT). Só no computador com mouse ou trackpad: o Lenis suaviza a roda e o
// trackpad e continua usando a rolagem nativa da página (âncoras, Ctrl+F, foco, posição salva e
// leitores de tela seguem funcionando). Teclado e toque continuam 100% nativos.
//
// Âncoras (#contato etc.) ficam com o navegador (scroll-behavior: smooth + scroll-padding-top em
// global.css): ele atualiza o endereço, move o foco e respeita o voltar. O Lenis acompanha essa
// rolagem nativa sem interferir.
//
// O Lenis é carregado sob demanda (import dinâmico): celulares e tablets não baixam esse código.
import type Lenis from 'lenis';
import { smoothScrollOptions } from './config';

let lenis: Lenis | undefined;
let loading: Promise<void> | undefined;
let wanted = false;

export function enableSmoothScroll() {
  wanted = true;
  if (lenis || loading) return;
  loading = import('lenis')
    .then(({ default: LenisClass }) => {
      loading = undefined;
      if (!wanted) return;
      lenis = new LenisClass({
        ...smoothScrollOptions,
        // O laço de animação só roda enquanto há rolagem; parado, não gasta nada.
        autoRaf: true,
        // Áreas com rolagem própria (menu aberto com letra grande, campo de mensagem) rolam
        // normalmente, sem passar pelo Lenis.
        allowNestedScroll: true,
        // Ao clicar num link para outra página, a inércia para na hora.
        stopInertiaOnNavigate: true,
      });
    })
    .catch(() => {
      // Sem o Lenis, a rolagem nativa continua; nada mais depende dele.
      loading = undefined;
    });
}

export function disableSmoothScroll() {
  wanted = false;
  lenis?.destroy();
  lenis = undefined;
}
