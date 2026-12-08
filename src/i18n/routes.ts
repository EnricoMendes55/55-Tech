// Endereços de cada página nos três idiomas. No código, os caminhos são sempre os portugueses
// ('/servicos/sites-profissionais/'); `localizePath` devolve o endereço no idioma pedido.
// São URLs públicas: não renomear sem redirecionamento.
import { getLocale, type Locale } from './locales';

type Translated = Record<Exclude<Locale, 'pt'>, string>;

const segments: Record<string, Translated> = {
  servicos: { en: 'services', es: 'servicios' },
  'quem-somos': { en: 'about', es: 'nosotros' },
  contato: { en: 'contact', es: 'contacto' },
  imobiliarias: { en: 'real-estate', es: 'inmobiliarias' },
  planos: { en: 'plans', es: 'planes' },
  privacidade: { en: 'privacy', es: 'privacidad' },
};

/** Chave: nome do arquivo do serviço em src/content/services. */
export const serviceSlugs: Record<string, Translated> = {
  'identidade-visual': { en: 'visual-identity', es: 'identidad-visual' },
  'landing-pages': { en: 'landing-pages', es: 'landing-pages' },
  'sites-profissionais': { en: 'professional-websites', es: 'sitios-profesionales' },
  'sistemas-personalizados': { en: 'custom-systems', es: 'sistemas-a-medida' },
  aplicativos: { en: 'apps', es: 'aplicaciones' },
  'crescimento-e-visibilidade-digital': {
    en: 'digital-growth-and-visibility',
    es: 'crecimiento-y-visibilidad-digital',
  },
  'auditoria-digital-55': { en: 'digital-audit-55', es: 'auditoria-digital-55' },
};

/** '/servicos/aplicativos/?x#y' em 'en' → '/en/services/apps/?x#y'. Âncoras não mudam. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === 'pt') return path;
  const [, pathname, suffix = ''] = path.match(/^([^?#]*)(.*)$/) ?? ['', path, ''];
  const [first, second, ...rest] = pathname.split('/').filter(Boolean);
  const parts = first ? [segments[first]?.[locale] ?? first] : [];
  if (second) parts.push((first === 'servicos' && serviceSlugs[second]?.[locale]) || second);
  parts.push(...rest);
  return `/${[locale, ...parts].join('/')}/${suffix}`;
}

/** Caminho português equivalente a um endereço de qualquer idioma (sem base, consulta ou âncora). */
export function canonicalPath(pathname: string): string {
  const locale = getLocale(pathname);
  if (locale === 'pt') return pathname;
  const [, first, second, ...rest] = pathname.split('/').filter(Boolean).length
    ? pathname.split('/').filter(Boolean)
    : [locale];
  const findKey = (table: Record<string, Translated>, value: string) =>
    Object.keys(table).find((key) => table[key][locale] === value) ?? value;
  if (!first) return '/';
  const base = findKey(segments, first);
  const parts = [base];
  if (second) parts.push(base === 'servicos' ? findKey(serviceSlugs, second) : second);
  return `/${[...parts, ...rest].join('/')}/`;
}
