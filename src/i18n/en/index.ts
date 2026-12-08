// Inglês. Cada arquivo traduz um grupo de textos de src/data; a estrutura é a mesma.
import type { ContentTranslation } from '../content';
import { common } from './common';
import { home } from './home';
import { faq, hiring, pages } from './pages';
import { realEstate } from './realEstate';
import { commercial, plans } from './plans';

export const en: ContentTranslation = {
  ...common,
  ...home,
  faq,
  hiring,
  pages,
  realEstate,
  commercial,
  plans,
};
