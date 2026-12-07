// Os três idiomas do site. Português fica na raiz; inglês e espanhol em /en/ e /es/.

export type Locale = 'pt' | 'en' | 'es';
export type Currency = 'BRL' | 'USD' | 'EUR';

interface LocaleInfo {
  /** Valor de <html lang> e hreflang. */
  lang: string;
  ogLocale: string;
  /** Nome do idioma no próprio idioma. */
  name: string;
  short: string;
  /** Moeda mostrada a quem ainda não escolheu. */
  currency: Currency;
}

export const locales: Record<Locale, LocaleInfo> = {
  pt: { lang: 'pt-BR', ogLocale: 'pt_BR', name: 'Português', short: 'PT', currency: 'BRL' },
  en: { lang: 'en', ogLocale: 'en_US', name: 'English', short: 'EN', currency: 'USD' },
  es: { lang: 'es', ogLocale: 'es_ES', name: 'Español', short: 'ES', currency: 'USD' },
};

export const localeCodes = Object.keys(locales) as Locale[];

/** Idioma de um caminho público: '/en/contact/' → 'en'. Sem prefixo, português. */
export function getLocale(pathname: string): Locale {
  const prefix = pathname.split('/')[1];
  return prefix === 'en' || prefix === 'es' ? prefix : 'pt';
}
