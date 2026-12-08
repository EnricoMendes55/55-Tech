// Aplica uma tradução por cima dos textos em português. A tradução só informa textos: ícones,
// âncoras, caminhos e eventos continuam os do português. Falta de tradução derruba o build.

export type Translation<T> = T extends string
  ? string
  : T extends (infer Item)[]
    ? Translation<Item>[]
    : T extends object
      ? { [Key in keyof T]?: Translation<T[Key]> }
      : T;

/** Campos que não são texto para o visitante. */
const keepKeys = new Set([
  'icon',
  'hubIcon',
  'anchor',
  'photo',
  'id',
  'path',
  'event',
  'ctaEvent',
  'service',
  'section',
  'initials',
  'ogImage',
  'whatsapp',
  'email',
  'instagram',
  'ga4Id',
  'linkedin',
  'cloudflareAnalyticsToken',
]);
/** Nomes próprios, por caminho. */
const keepPaths = [/^site\.name$/, /^members\.\d+\.name$/, /\.tagIcons\.\d+$/];

export function translate<T>(base: T, overlay: unknown, path = ''): T {
  if (typeof base === 'string') {
    if (typeof overlay === 'string') return overlay as T;
    const key = path.split('.').at(-1) ?? '';
    if (base === '' || keepKeys.has(key) || keepPaths.some((rule) => rule.test(path))) return base;
    throw new Error(`Tradução ausente em "${path}": ${base}`);
  }
  if (Array.isArray(base)) {
    if (Array.isArray(overlay) && overlay.length !== base.length) {
      throw new Error(
        `Tradução de "${path}" tem ${overlay.length} itens; o português tem ${base.length}.`,
      );
    }
    const items = overlay as unknown[] | undefined;
    return base.map((item, index) => translate(item, items?.[index], `${path}.${index}`)) as T;
  }
  if (base && typeof base === 'object') {
    const values = (overlay ?? {}) as Record<string, unknown>;
    const unknown = Object.keys(values).find((key) => !(key in base));
    if (unknown) throw new Error(`Tradução de "${path}" tem o campo desconhecido "${unknown}".`);
    return Object.fromEntries(
      Object.entries(base).map(([key, value]) => [
        key,
        translate(value, values[key], path ? `${path}.${key}` : key),
      ]),
    ) as T;
  }
  return base;
}
