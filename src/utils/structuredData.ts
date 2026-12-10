// Nós de dados estruturados (Schema.org). Usado no build.
// A empresa tem um único @id em todos os idiomas; preços saem de src/data/pricing.ts e são sempre
// valores iniciais (minPrice), nunca preço final.
import { monthlyPrices, oneOffPrices, planIds, planPrices } from '../data/pricing';
import type { Content } from '../i18n/content';
import { localeCodes, locales, type Currency } from '../i18n/locales';
import { instagramUrl, linkedinUrl } from './contact';
import { getWhatsAppUrl } from './whatsapp';

const absolute = (site: URL, path: string) => new URL(path, site).href;
export const organizationId = (site: URL) => absolute(site, '/#organization');
const websiteId = (site: URL) => absolute(site, '/#website');
export const organizationRef = (site: URL) => ({ '@id': organizationId(site) });

export function organizationNode(site: URL, t: Content) {
  return {
    '@type': 'OnlineBusiness',
    '@id': organizationId(site),
    name: t.site.name,
    alternateName: ['55Tech', '55 Tech Solutions'],
    url: absolute(site, '/'),
    description: t.institution.description,
    slogan: t.site.tagline,
    logo: {
      '@type': 'ImageObject',
      url: absolute(site, '/logo-55-tech.png'),
      width: 725,
      height: 724,
    },
    image: absolute(site, '/og.png'),
    areaServed: 'Worldwide',
    ...(t.site.email && { email: t.site.email }),
    knowsLanguage: localeCodes.map((code) => locales[code].lang),
    sameAs: [instagramUrl, linkedinUrl],
    ...(t.site.whatsapp && {
      telephone: `+${t.site.whatsapp}`,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: `+${t.site.whatsapp}`,
        url: getWhatsAppUrl(),
        ...(t.site.email && { email: t.site.email }),
        availableLanguage: localeCodes.map((code) => locales[code].lang),
      },
    }),
  };
}

export function websiteNode(site: URL) {
  return {
    '@type': 'WebSite',
    '@id': websiteId(site),
    url: absolute(site, '/'),
    name: '55 Tech',
    alternateName: '55Tech',
    publisher: organizationRef(site),
    inLanguage: localeCodes.map((code) => locales[code].lang),
  };
}

interface PageInfo {
  type: string;
  name: string;
  description: string;
  lang: string;
}

export function webPageNode(site: URL, page: URL, info: PageInfo) {
  return {
    '@type': info.type,
    '@id': `${page.href}#webpage`,
    url: page.href,
    name: info.name,
    description: info.description,
    inLanguage: info.lang,
    isPartOf: { '@id': websiteId(site) },
    about: organizationRef(site),
  };
}

/** Ofertas de um serviço: projeto avulso e, quando existe, assinatura. */
export function serviceOffers(key: string, currency: Currency, t: Content) {
  const { commercial } = t;
  const offers: Record<string, unknown>[] = [];
  const oneOff = oneOffPrices[key];
  if (oneOff) {
    offers.push({
      '@type': 'Offer',
      name: commercial.oneOffFrom,
      description: commercial.oneOffNote,
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: oneOff[currency],
        priceCurrency: currency,
      },
    });
  }
  const monthly = monthlyPrices[key];
  if (monthly) {
    offers.push({
      '@type': 'Offer',
      name: commercial.subscriptionFrom,
      description: `${commercial.subscriptionNote} ${commercial.setupNote}`,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        minPrice: monthly[currency],
        priceCurrency: currency,
        unitCode: 'MON',
      },
    });
  }
  return offers;
}

/** Catálogo dos planos mensais (/planos/). */
export function planCatalog(site: URL, page: URL, currency: Currency, t: Content) {
  const { plans, commercial } = t;
  return {
    '@type': 'OfferCatalog',
    '@id': `${page.href}#plans`,
    name: plans.eyebrow,
    itemListElement: planIds.map((id) => ({
      '@type': 'Offer',
      name: planPrices[id].name,
      description: `${commercial.subscriptionNote} ${commercial.setupNote}`,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        minPrice: planPrices[id].monthly[currency],
        priceCurrency: currency,
        unitCode: 'MON',
      },
      itemOffered: {
        '@type': 'Service',
        name: planPrices[id].name,
        description: plans.items.find((plan) => plan.id === id)?.audience,
        provider: organizationRef(site),
      },
    })),
  };
}
