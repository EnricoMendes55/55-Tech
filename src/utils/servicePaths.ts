// Endereços das páginas de serviço de um idioma, para o getStaticPaths de cada [slug].astro.
import type { Locale } from '../i18n/locales';
import { serviceSlugs } from '../i18n/routes';
import { getAuditOffer, getServices, serviceKey } from './services';

export async function getServicePaths(locale: Locale) {
  const entries = [...(await getServices(locale)), await getAuditOffer(locale)];
  return entries.map((entry) => {
    const key = serviceKey(entry);
    const slug = locale === 'pt' ? key : serviceSlugs[key]?.[locale];
    if (!slug) throw new Error(`routes.ts: falta o endereço em "${locale}" do serviço "${key}".`);
    return { params: { slug }, props: { entry } };
  });
}
