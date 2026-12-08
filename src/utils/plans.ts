// Monta o texto dos pequenos ajustes de um plano a partir dos limites de pricing.ts.
import { planPrices, type PlanId } from '../data/pricing';

interface LimitTexts {
  one: string;
  many: string;
  minutes: string;
  hours: string;
  short: string;
  shortMinutes: string;
  shortHours: string;
}

const duration = (minutes: number, inMinutes: string, inHours: string) =>
  minutes < 60
    ? inMinutes.replace('{n}', String(minutes))
    : inHours.replace('{n}', String(minutes / 60));

/** `short`: versão curta, para a tabela de comparação. */
export function adjustmentText(id: PlanId, texts: LimitTexts, short = false) {
  const { requests, minutes } = planPrices[id].adjustments;
  const template = short ? texts.short : requests === 1 ? texts.one : texts.many;
  const time = short
    ? duration(minutes, texts.shortMinutes, texts.shortHours)
    : duration(minutes, texts.minutes, texts.hours);
  return template.replace('{requests}', String(requests)).replace('{time}', time);
}
