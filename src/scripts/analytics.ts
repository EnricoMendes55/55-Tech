// Consentimento, Google Analytics 4, Cloudflare Web Analytics e eventos comerciais.
// Nada é carregado nem enviado antes do aceite, nem fora do domínio oficial (local e previews).
// Regras: nunca enviar dados pessoais ou texto digitado; só valores controlados (docs/analytics.md).
import { hasAnalytics, site } from '../data/site';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

// A chave e os valores abaixo ficam gravados no navegador dos visitantes.
// Não renomear: mudar faria a escolha já feita ser esquecida (ver CLAUDE.md, "Dados persistidos").
export type ConsentChoice = 'aceito' | 'recusado';
const STORAGE_KEY = 'consentimento-analytics';
const productionHosts = ['55techsolutions.com', 'www.55techsolutions.com'];
// Campanha (utm_*) e identificadores de clique do Google, usados pelo GA4 para saber a origem.
const campaignParam = /^(utm_[a-z_]+|gclid|gbraid|wbraid|dclid)$/;
// E-mail ou telefone formatado num valor de campanha. Número puro passa: IDs de anúncio são assim.
const personalValue = /@|(\+|\()\s?\d[\d\s().-]{7,}|\d{2}[\s.-]\d{4,5}[\s.-]\d{4}/;
const measurementHosts =
  /(^|\.)(google-analytics\.com|analytics\.google\.com|cloudflareinsights\.com|doubleclick\.net|google\.com(\.br)?)$/;
let loaded = false;
let sessionChoice: ConsentChoice | null = null;

export function readConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'aceito' || value === 'recusado' ? value : sessionChoice;
  } catch {
    return sessionChoice;
  }
}

export function saveConsent(choice: ConsentChoice): void {
  sessionChoice = choice;
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Sem acesso ao armazenamento (navegação privada): a escolha vale só para esta visita.
  }
}

/**
 * Deixa na barra de endereços só a campanha, o `?servico=` do próprio site e âncoras simples. As
 * ferramentas leem o endereço (e a página de origem) direto do navegador, então a limpeza vale já
 * na abertura de cada página.
 */
export function cleanAddressBar(): void {
  const address = new URL(location.href);
  const kept = new URLSearchParams();
  address.searchParams.forEach((value, name) => {
    const service = name === 'servico' && /^(?!.*\d{4})[a-z][a-z0-9-]{0,59}$/.test(value);
    if (service || (campaignParam.test(name) && !personalValue.test(value))) {
      kept.append(name, value);
    }
  });
  const query = kept.size ? `?${kept}` : '';
  const hash = /^#[\w-]{1,80}$/.test(address.hash) ? address.hash : '';
  if (query !== address.search || hash !== address.hash) {
    history.replaceState(history.state, '', `${address.pathname}${query}${hash}`);
  }
}

const refused = () => readConsent() !== 'aceito';

/**
 * Barreira instalada antes dos scripts de medição: sem aceite no momento do envio, nada sai. Cobre
 * o que eles mandam ao sair da página, outras abas abertas e páginas restauradas pelo "voltar".
 */
function guardSending(): void {
  const stop = (url: string | URL) =>
    refused() && measurementHosts.test(new URL(url, location.href).hostname);

  const sendBeacon = navigator.sendBeacon.bind(navigator);
  navigator.sendBeacon = (url, data) => stop(url) || sendBeacon(url, data);

  const originalFetch = window.fetch.bind(window);
  window.fetch = (input, init) =>
    stop(input instanceof Request ? input.url : input)
      ? Promise.resolve(new Response(null, { status: 204 }))
      : originalFetch(input, init);

  const blockedRequests = new WeakSet<XMLHttpRequest>();
  const { open, send } = XMLHttpRequest.prototype;
  XMLHttpRequest.prototype.open = function (this: XMLHttpRequest, ...args: unknown[]) {
    if (measurementHosts.test(new URL(args[1] as string, location.href).hostname)) {
      blockedRequests.add(this);
    }
    return open.apply(this, args as Parameters<typeof open>);
  } as typeof open;
  XMLHttpRequest.prototype.send = function (this: XMLHttpRequest, body) {
    if (!(refused() && blockedRequests.has(this))) send.call(this, body);
  };
}

/**
 * Baixa o script só depois que a página terminou de carregar, para não atrasar o conteúdo. Os
 * eventos feitos antes disso ficam na fila (`dataLayer`) e são enviados quando o GA4 chega.
 */
function addScript(src: string, attributes: Record<string, string> = {}): void {
  const append = () => {
    const script = document.createElement('script');
    script.async = true;
    Object.entries(attributes).forEach(([name, value]) => script.setAttribute(name, value));
    script.src = src;
    document.head.append(script);
  };
  if (document.readyState === 'complete') append();
  else window.addEventListener('load', () => setTimeout(append, 0), { once: true });
}

function loadGA4(): void {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // O gtag espera o objeto `arguments`, não um array.
    window.dataLayer.push(arguments);
  };
  // Só medição: nada de publicidade, remarketing ou Google Signals.
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', site.ga4Id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  addScript(`https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}`);
}

/** Carrega as ferramentas de medição (só chamar depois do aceite). */
export function loadAnalytics(): void {
  if (loaded || !hasAnalytics || !productionHosts.includes(location.hostname)) return;
  loaded = true;
  guardSending();
  // Escolha mudada em outra aba, ou página restaurada pelo "voltar".
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) syncConsent();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) syncConsent();
  });
  if (site.ga4Id) loadGA4();
  if (site.cloudflareAnalyticsToken) {
    addScript('https://static.cloudflareinsights.com/beacon.min.js', {
      type: 'module',
      'data-cf-beacon': JSON.stringify({ token: site.cloudflareAnalyticsToken }),
    });
  }
}

function setGA4Disabled(disabled: boolean): void {
  (window as unknown as Record<string, boolean>)[`ga-disable-${site.ga4Id}`] = disabled;
}

function deleteGA4Cookies(): void {
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of ['', `; domain=.${location.hostname.replace(/^www\./, '')}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

/** Aplica a escolha atual sem recarregar, para não apagar o que a pessoa estiver digitando. */
function syncConsent(): void {
  setGA4Disabled(refused());
  if (refused()) deleteGA4Cookies();
}

/** Recusa depois de um aceite: apaga os cookies do GA4 e recarrega sem as ferramentas. */
export function revokeAnalytics(): void {
  setGA4Disabled(true);
  deleteGA4Cookies();
  if (loaded) location.reload();
}

/** Aceite dado de novo numa página que já tinha carregado as ferramentas. */
export function resumeAnalytics(): void {
  setGA4Disabled(false);
  loadAnalytics();
}

export type EventParams = Partial<
  Record<'service_id' | 'plan_id' | 'article_id' | 'cta_position' | 'commercial_mode', string>
>;

/** Envia um evento ao GA4. Não faz nada se o analytics não estiver carregado. */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (!loaded || !site.ga4Id || refused()) return;
  window.gtag('event', name, {
    ...params,
    page_path: location.pathname,
    site_language: document.documentElement.lang,
    display_currency: document.documentElement.dataset.currency,
  });
}

function ctaPosition(element: HTMLElement): string {
  if (element.closest('#mobile-menu')) return 'mobile_menu';
  if (element.closest('header')) return 'header';
  if (element.closest('footer')) return 'footer';
  if (element.closest('[data-page-hero]')) return 'hero';
  return 'content';
}

/** Parâmetros de um clique, só a partir de valores definidos no próprio site. */
function clickParams(element: HTMLElement): EventParams {
  const params: EventParams = { cta_position: ctaPosition(element) };
  const href = element.getAttribute('href') ?? '';
  const subject = href && new URL(href, location.href).searchParams.get('servico');
  if (subject?.startsWith('plano-')) params.plan_id = subject.slice('plano-'.length);
  else if (subject) params.service_id = subject;
  if (element.dataset.service) params.service_id = element.dataset.service;
  if (element.dataset.article) params.article_id = element.dataset.article;
  return params;
}

/** Qualquer elemento com data-event="nome" vira um evento ao ser clicado (um por clique). */
export function initClickTracking(): void {
  document.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-event]');
    if (target?.dataset.event) trackEvent(target.dataset.event, clickParams(target));
  });
}
