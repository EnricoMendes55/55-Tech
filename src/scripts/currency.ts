// Moeda dos preços. A página traz os três valores e o CSS mostra o da moeda marcada no <html>
// (data-currency). A escolha fica só no navegador do visitante, em localStorage.
// Chave gravada nos navegadores: não renomear (ver CLAUDE.md, "Dados persistidos").
export const currencyStorageKey = 'currency-choice';
const currencies = ['BRL', 'USD', 'EUR'];

/** Atualiza os botões de moeda (aria-pressed) conforme a moeda marcada no <html>. */
function markButtons() {
  const current = document.documentElement.dataset.currency;
  document.querySelectorAll<HTMLElement>('[data-set-currency]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.setCurrency === current));
  });
}

export function setCurrency(value: string) {
  if (!currencies.includes(value)) return;
  document.documentElement.dataset.currency = value;
  try {
    localStorage.setItem(currencyStorageKey, value);
  } catch {
    // Sem armazenamento (navegação privada): a escolha vale só nesta página.
  }
  markButtons();
}

export function initCurrency() {
  document.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-set-currency]');
    if (button?.dataset.setCurrency) setCurrency(button.dataset.setCurrency);
  });
  markButtons();
}
