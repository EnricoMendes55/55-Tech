// Artigos do Insights 55 (src/content/insights). Usado no build, nunca no navegador.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/locales';
import { articleSlugs } from '../i18n/routes';

export type ArticleEntry = CollectionEntry<'insights'>;

/** Nome do arquivo sem o idioma: identifica o artigo em todos os idiomas. */
export const articleKey = (entry: { id: string }) => entry.id.split('/').at(-1) as string;

const entryLocale = (entry: { id: string }) =>
  entry.id.includes('/') ? entry.id.split('/')[0] : 'pt';

export async function getArticles(locale: Locale): Promise<ArticleEntry[]> {
  const entries = await getCollection('insights', (entry) => entryLocale(entry) === locale);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Caminho (português) do artigo. Passe por link() antes de usar num link. */
export const articlePath = (entry: { id: string }) => `/insights/${articleKey(entry)}/`;

export async function getArticlePaths(locale: Locale) {
  return (await getArticles(locale)).map((entry) => {
    const key = articleKey(entry);
    const slug = locale === 'pt' ? key : articleSlugs[key]?.[locale];
    if (!slug) throw new Error(`routes.ts: falta o endereço em "${locale}" do artigo "${key}".`);
    return { params: { slug }, props: { entry } };
  });
}

/** Tempo estimado de leitura, em minutos (cerca de 200 palavras por minuto). */
export function readingMinutes(entry: ArticleEntry): number {
  const words = (entry.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
