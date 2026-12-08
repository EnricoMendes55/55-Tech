// Todos os valores do site, num lugar só: projetos avulsos, mensalidade por serviço e planos.
// São valores iniciais ("a partir de"), em três tabelas independentes (real, dólar e euro), sem
// conversão por câmbio: para mudar um preço, altere os três aqui. Os textos (benefícios, avisos)
// ficam em src/data/plans.ts.
import type { Currency } from '../i18n/locales';

export type Prices = Record<Currency, number>;

export const currencies: Record<Currency, { symbol: string }> = {
  BRL: { symbol: 'R$' },
  USD: { symbol: 'US$' },
  EUR: { symbol: '€' },
};

/** Projeto avulso. Chave: nome do arquivo do serviço em src/content/services. */
export const oneOffPrices: Record<string, Prices> = {
  'identidade-visual': { BRL: 490, USD: 139, EUR: 129 },
  'landing-pages': { BRL: 590, USD: 169, EUR: 149 },
  'sites-profissionais': { BRL: 990, USD: 279, EUR: 249 },
  'sistemas-personalizados': { BRL: 2490, USD: 699, EUR: 649 },
  aplicativos: { BRL: 3490, USD: 990, EUR: 890 },
  'crescimento-e-visibilidade-digital': { BRL: 390, USD: 109, EUR: 99 },
  'auditoria-digital-55': { BRL: 190, USD: 55, EUR: 49 },
};

/** Mensalidade por serviço. A Auditoria não tem: é um diagnóstico avulso. */
export const monthlyPrices: Record<string, Prices> = {
  'identidade-visual': { BRL: 99, USD: 29, EUR: 25 },
  'landing-pages': { BRL: 99, USD: 29, EUR: 25 },
  'sites-profissionais': { BRL: 149, USD: 39, EUR: 35 },
  'sistemas-personalizados': { BRL: 349, USD: 99, EUR: 89 },
  aplicativos: { BRL: 499, USD: 139, EUR: 129 },
  'crescimento-e-visibilidade-digital': { BRL: 199, USD: 59, EUR: 49 },
};

export type PlanId = 'essential' | 'growth' | 'prime';

interface PlanPrice {
  name: string;
  /** Pequenos ajustes por mês: os dois limites valem juntos. */
  adjustments: { requests: number; minutes: number };
  monthly: Prices;
  /** Cor de destaque do cartão (tokens de global.css). */
  accent: 'cyan' | 'violet' | 'pink';
  recommended?: boolean;
}

export const planPrices: Record<PlanId, PlanPrice> = {
  essential: {
    name: '55 Essential',
    accent: 'cyan',
    adjustments: { requests: 1, minutes: 30 },
    monthly: { BRL: 149, USD: 39, EUR: 35 },
  },
  growth: {
    name: '55 Growth',
    accent: 'violet',
    recommended: true,
    adjustments: { requests: 3, minutes: 120 },
    monthly: { BRL: 399, USD: 109, EUR: 99 },
  },
  prime: {
    name: '55 Prime',
    accent: 'pink',
    adjustments: { requests: 6, minutes: 300 },
    monthly: { BRL: 899, USD: 249, EUR: 229 },
  },
};

export const planIds = Object.keys(planPrices) as PlanId[];

/** Valor de `?servico=` que seleciona o plano no formulário. */
export const planSlug = (id: PlanId) => `plano-${id}`;
