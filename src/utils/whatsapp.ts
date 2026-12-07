// Link do WhatsApp. Separado de contact.ts porque roda também no navegador (formulário).
import { site } from '../data/site';

export function getWhatsAppUrl(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${site.whatsapp}${text}`;
}
