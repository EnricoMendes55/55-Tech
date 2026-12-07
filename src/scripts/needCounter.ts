// Contador do campo de necessidade. Usado no build (texto inicial) e no navegador. Conta
// caracteres como a pessoa os vê: um emoji ou uma letra acentuada é 1.

export interface CounterText {
  limit: number;
  /** Separador de milhar do idioma ('.' ou ','). */
  separator: string;
  remaining: string;
  remainingOne: string;
  over: string;
  overOne: string;
  tooLong: string;
}

/** 2000 → "2.000". Sem depender do idioma configurado no navegador. */
const formatNumber = (value: number, separator: string) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator);

const fill = (template: string, n: number, text: CounterText) =>
  template
    .replace('{n}', formatNumber(n, text.separator))
    .replace('{max}', formatNumber(text.limit, text.separator));

export function countCharacters(value: string): number {
  return [...value.replace(/\r\n/g, '\n')].length;
}

export function isOverLimit(value: string, text: CounterText): boolean {
  return countCharacters(value) > text.limit;
}

export function counterText(value: string, text: CounterText): string {
  const left = text.limit - countCharacters(value);
  if (left === 1) return fill(text.remainingOne, left, text);
  if (left >= 0) return fill(text.remaining, left, text);
  return fill(left === -1 ? text.overOne : text.over, -left, text);
}

export const tooLongError = (text: CounterText) => fill(text.tooLong, 0, text);
