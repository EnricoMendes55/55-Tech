// Espanhol (neutro, para a Espanha e a América Latina). Mesma estrutura de src/data.
import type { ContentTranslation } from '../content';
import { common } from './common';
import { home } from './home';
import { faq, hiring, pages } from './pages';
import { realEstate } from './realEstate';
import { commercial, plans } from './plans';

export const es: ContentTranslation = {
  ...common,
  ...home,
  faq,
  hiring,
  pages,
  realEstate,
  commercial,
  plans,
};
