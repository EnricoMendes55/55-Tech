// Todos os textos do site por idioma. Componentes usam `getContent(locale)` em vez de importar
// os arquivos de src/data diretamente.
import { differentiators } from '../data/about';
import { conversion, trustItems } from '../data/conversion';
import { contactForm, quoteMessage } from '../data/contactForm';
import { faq } from '../data/faq';
import { guide } from '../data/guide';
import { hiring } from '../data/hiring';
import { homeHero } from '../data/home';
import * as pages from '../data/pages';
import { commercial, plans } from '../data/plans';
import { afterRequestSteps, negotiationNote, steps, workFormats } from '../data/process';
import * as realEstate from '../data/realEstate';
import { coverage, institution, navigation, site } from '../data/site';
import { integratedSolutions } from '../data/solutions';
import {
  members,
  showBusinessPartner,
  teamPreview,
  teamSection,
  visibleMembers,
} from '../data/team';
import { ui } from '../data/ui';
import { withoutBase } from '../utils/url';
import { getLocale, type Locale } from './locales';
import { translate, type Translation } from './translate';
import { en } from './en';
import { es } from './es';

const { realEstatePath, ...realEstateTexts } = realEstate;

const pt = {
  site,
  coverage,
  institution,
  navigation,
  ui,
  pages: { ...pages },
  homeHero,
  differentiators,
  conversion,
  trustItems,
  contactForm,
  quoteMessage,
  faq,
  commercial,
  plans,
  guide,
  hiring,
  integratedSolutions,
  steps,
  afterRequestSteps,
  negotiationNote,
  workFormats,
  members,
  teamSection,
  teamPreview,
  realEstate: realEstateTexts,
};

type Base = typeof pt;
export type ContentTranslation = Translation<Base>;

/** Conteúdo pronto para os componentes (equipe filtrada e etapas completas). */
function finish(base: Base) {
  return {
    ...base,
    team: visibleMembers(base.members),
    afterRequestSteps: showBusinessPartner
      ? base.afterRequestSteps.map((step, index) =>
          index === 2
            ? { ...step, description: `${step.description} ${base.negotiationNote}` }
            : step,
        )
      : base.afterRequestSteps,
  };
}

export type Content = ReturnType<typeof finish>;

const overlays: Record<Exclude<Locale, 'pt'>, ContentTranslation> = { en, es };
const cache = new Map<Locale, Content>();

/** Idioma e textos da página aberta: `const { locale, t } = useContent(Astro.url);` */
export function useContent(pageUrl: URL) {
  const locale = getLocale(withoutBase(pageUrl.pathname));
  return { locale, t: getContent(locale) };
}

export function getContent(locale: Locale): Content {
  let content = cache.get(locale);
  if (!content) {
    content = finish(locale === 'pt' ? pt : translate(pt, overlays[locale]));
    cache.set(locale, content);
  }
  return content;
}
