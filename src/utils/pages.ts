// Nome legível da página aberta, citado na mensagem pronta do WhatsApp ("página: Quem somos")
// para a equipe saber de onde veio o contato. Usado no build, nunca no navegador.
import { getContent } from '../i18n/content';
import { getLocale } from '../i18n/locales';
import { canonicalPath } from '../i18n/routes';
import { getAuditOffer, getServices, serviceKey } from './services';
import { withoutBase } from './url';

/** Nome da página para `pathname` (com base path), ou undefined se não houver um nome definido. */
export async function getPageName(pathname: string): Promise<string | undefined> {
  const locale = getLocale(withoutBase(pathname));
  const path = canonicalPath(withoutBase(pathname));
  const { pageNames } = getContent(locale).ui;
  const staticPages: Record<string, string> = {
    '/': pageNames.home,
    '/servicos/': pageNames.services,
    '/planos/': pageNames.plans,
    '/quem-somos/': pageNames.about,
    '/contato/': pageNames.contact,
    '/imobiliarias/': pageNames.realEstate,
    '/privacidade/': pageNames.privacy,
    '/insights/': pageNames.insights,
  };
  if (staticPages[path]) return staticPages[path];

  if (path.startsWith('/insights/')) return pageNames.insights;

  const slug = path.match(/^\/servicos\/([^/]+)\/$/)?.[1];
  if (!slug) return undefined;
  const services = [...(await getServices(locale)), await getAuditOffer(locale)];
  return services.find((entry) => serviceKey(entry) === slug)?.data.title;
}
