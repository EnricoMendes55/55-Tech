// Contatos e pedido de orçamento, já no idioma da página. Usado no build, nunca no navegador.
import { getContent } from '../i18n/content';
import type { Locale } from '../i18n/locales';
import { site } from '../data/site';
import { link } from './url';
import { getWhatsAppUrl } from './whatsapp';

export { getWhatsAppUrl };

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const linkedinUrl = `https://www.linkedin.com/company/${site.linkedin}/`;

/**
 * Número do WhatsApp para exibir: '5548996232174' → '(48) 99623-2174' em português e
 * '+55 48 99623-2174' nos outros idiomas.
 */
export function formatWhatsApp(locale: Locale, digits: string = site.whatsapp): string {
  const local = digits.replace(/^55/, '');
  const match = local.match(/^(\d{2})(\d{4,5})(\d{4})$/);
  if (!match) return digits;
  const [, area, start, end] = match;
  return locale === 'pt' ? `(${area}) ${start}-${end}` : `+55 ${area} ${start}-${end}`;
}

export interface DirectContact {
  label: string;
  /** Nome do canal, para frases como "ou fale direto pelo WhatsApp". */
  channel: 'WhatsApp' | 'Instagram';
  href: string;
  event: string;
}

const instagramContact = (locale: Locale): DirectContact => ({
  label: getContent(locale).ui.contact.instagram,
  channel: 'Instagram',
  href: instagramUrl,
  event: 'instagram_click',
});

function whatsAppContact(locale: Locale, message: string): DirectContact {
  if (!site.whatsapp) return instagramContact(locale);
  return {
    label: getContent(locale).ui.contact.whatsApp,
    channel: 'WhatsApp',
    href: getWhatsAppUrl(message),
    event: 'whatsapp_click',
  };
}

/**
 * Contato direto (alternativa ao pedido de orçamento): WhatsApp quando houver número, Instagram
 * enquanto não houver. A mensagem pronta cita a página de origem, quando ela tiver nome.
 */
export function getDirectContact(locale: Locale, pageName?: string): DirectContact {
  const { contact } = getContent(locale).ui;
  const origin = pageName ? contact.pageOrigin.replace('{page}', pageName) : '';
  return whatsAppContact(locale, contact.generalMessage.replace('{origin}', origin));
}

/** Contato direto com a mensagem do WhatsApp já citando o assunto (ex.: o nome do serviço). */
export function getContactAbout(locale: Locale, subject: string): DirectContact {
  const { contact } = getContent(locale).ui;
  return whatsAppContact(locale, contact.aboutMessage.replace('{subject}', subject));
}

/** Contato direto com uma mensagem pronta própria (ex.: a da página para imobiliárias). */
export function getContactWithMessage(locale: Locale, message: string): DirectContact {
  return whatsAppContact(locale, message);
}

/** Evento de analytics da ação principal do site: pedir um orçamento pelo formulário. */
export const quoteEvent = 'quote_request_click';

/** Valor de `?servico=` que seleciona "Mais de um serviço (solução integrada)" no formulário. */
export const integratedSolutionSlug = 'solucao-integrada';

/**
 * Link para o formulário de orçamento. `serviceId` (nome do arquivo do serviço em português ou
 * `integratedSolutionSlug`) chega como `?servico=` e deixa o assunto já selecionado.
 * Na home, o formulário é a seção #contato da própria página. Sem WhatsApp não há formulário,
 * então o link leva à página de contato, que mostra os outros canais.
 */
export function getQuoteHref(locale: Locale, serviceId?: string, { onHome = false } = {}): string {
  if (!site.whatsapp) return link('/contato/', locale);
  const query = serviceId ? `?servico=${serviceId}` : '';
  return link(onHome ? `/${query}#contato` : `/contato/${query}#formulario`, locale);
}
