// Valores iniciais ("a partir de") de cada serviço, em real, dólar e euro, informados pela
// empresa. Não são convertidos por câmbio: para mudar um preço, altere os três aqui.
// Chave: nome do arquivo do serviço em src/content/services.
import type { Currency } from '../i18n/locales';

export const prices: Record<string, Record<Currency, number>> = {
  'identidade-visual': { BRL: 690, USD: 190, EUR: 179 },
  'landing-pages': { BRL: 890, USD: 249, EUR: 229 },
  'sites-profissionais': { BRL: 1490, USD: 399, EUR: 369 },
  'sistemas-personalizados': { BRL: 3990, USD: 1090, EUR: 990 },
  aplicativos: { BRL: 5990, USD: 1590, EUR: 1490 },
  'crescimento-e-visibilidade-digital': { BRL: 590, USD: 169, EUR: 149 },
  'auditoria-digital-55': { BRL: 290, USD: 79, EUR: 69 },
};

export const currencies: Record<Currency, { symbol: string }> = {
  BRL: { symbol: 'R$' },
  USD: { symbol: 'US$' },
  EUR: { symbol: '€' },
};
