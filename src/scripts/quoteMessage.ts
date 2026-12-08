// Monta o texto do pedido de orçamento que o formulário leva ao WhatsApp. Só formata texto:
// não envia nada a lugar nenhum. Os rótulos chegam prontos, no idioma da página.

export interface QuoteMessageText {
  fields: Record<
    | 'name'
    | 'company'
    | 'service'
    | 'plan'
    | 'modality'
    | 'deadline'
    | 'website'
    | 'need'
    | 'currency',
    string
  >;
  origin: string;
  page: string;
}

export interface QuoteRequestData {
  /** Primeira linha, conforme o serviço (ver `quoteMessage.openings`). */
  opening: string;
  name: string;
  company: string;
  service: string;
  /** Preenchido no lugar de `service` quando a escolha é um plano mensal. */
  plan?: string;
  modality?: string;
  deadline: string;
  website: string;
  need: string;
  /** Moeda escolhida, quando diferente de real. */
  currency?: string;
  /** Nome da página onde está o formulário (ex.: "Contato"). */
  page?: string;
}

export function buildQuoteMessage(request: QuoteRequestData, text: QuoteMessageText): string {
  const { fields, origin } = text;
  const line = (label: string, value = '') => (value ? `${label}: ${value}` : '');
  const source = request.page ? `${origin} · ${text.page.replace('{page}', request.page)}` : origin;

  return [
    request.opening,
    line(fields.name, request.name),
    line(fields.company, request.company),
    line(fields.service, request.service),
    line(fields.plan, request.plan),
    line(fields.modality, request.modality),
    line(fields.deadline, request.deadline),
    line(fields.website, request.website),
    line(fields.currency, request.currency),
    line(fields.need, request.need),
    `(${source})`,
  ]
    .filter(Boolean)
    .join('\n');
}
