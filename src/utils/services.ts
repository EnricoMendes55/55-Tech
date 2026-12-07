// Acesso à coleção de serviços (src/content/services). Usado no build, nunca no navegador.
// Português fica na raiz da pasta; inglês e espanhol em en/ e es/, com os mesmos nomes de arquivo.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/locales';

export type ServiceEntry = CollectionEntry<'services'>;

/** Nome do arquivo sem o idioma: é a identificação do serviço em todos os idiomas. */
export const serviceKey = (entry: { id: string }) => entry.id.split('/').at(-1) as string;

const entryLocale = (entry: { id: string }) => (entry.id.includes('/') ? entry.id.split('/')[0] : 'pt');

const byOrder = (a: ServiceEntry, b: ServiceEntry) => a.data.order - b.data.order;

async function getEntries(locale: Locale, kind: ServiceEntry['data']['kind']) {
  const entries = await getCollection(
    'services',
    (entry) => entry.data.kind === kind && entryLocale(entry) === locale,
  );
  return entries.sort(byOrder);
}

/** Os serviços principais, na ordem de exibição. */
export function getServices(locale: Locale): Promise<ServiceEntry[]> {
  return getEntries(locale, 'service');
}

/** A oferta de entrada (Auditoria Digital 55). */
export async function getAuditOffer(locale: Locale): Promise<ServiceEntry> {
  const [audit] = await getEntries(locale, 'audit');
  if (!audit) throw new Error(`Falta o serviço com \`kind: audit\` no idioma "${locale}".`);
  return audit;
}

/** Os serviços indicados em `combinesWith`, na ordem em que foram listados no arquivo. */
export async function getCombinedServices(
  locale: Locale,
  entry: ServiceEntry,
): Promise<ServiceEntry[]> {
  const services = await getServices(locale);
  return entry.data.combinesWith.flatMap(({ id }) =>
    services.filter((service) => serviceKey(service) === id),
  );
}

/** Caminho (português) da página do serviço. Passe por link() antes de usar num link. */
export function servicePath(entry: ServiceEntry): string {
  return `/servicos/${serviceKey(entry)}/`;
}
