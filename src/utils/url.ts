// Todo link interno passa por aqui: `link()` para páginas (traduz o endereço para o idioma) e
// `url()` para arquivos. Hoje o site fica na raiz do domínio (sem `base`); se um dia
// for publicado numa subpasta, basta definir `base` no astro.config.mjs, sem mexer nos componentes.
import type { Locale } from '../i18n/locales';
import { localizePath } from '../i18n/routes';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Caminho da página aberta sem o base path (ex.: com base '/docs', '/docs/contato/' → '/contato/'). */
export function withoutBase(pathname: string): string {
  return (pathname.startsWith(base) ? pathname.slice(base.length) : pathname) || '/';
}

/** Link para uma página: caminho português + idioma → endereço público. */
export function link(path: string, locale: Locale): string {
  return url(localizePath(path, locale));
}

const withoutTrailingSlash = (path: string) => path.replace(/\/+$/, '') || '/';

/**
 * Estado de `path` (sem o base path) em relação à página aberta, para o atributo aria-current:
 * 'page' quando é a própria página; 'true' quando a página aberta está dentro dela
 * (ex.: /servicos/sites-profissionais/ dentro de /servicos/); undefined nos demais casos.
 * Âncoras ('/#servicos') e a página inicial nunca contam como seção atual.
 */
export function getCurrentState(
  path: string,
  currentPathname: string,
  locale: Locale,
): 'page' | 'true' | undefined {
  if (path.includes('#')) return undefined;
  const target = withoutTrailingSlash(link(path, locale));
  const current = withoutTrailingSlash(currentPathname);
  if (target === current) return 'page';
  if (path !== '/' && current.startsWith(`${target}/`)) return 'true';
  return undefined;
}
