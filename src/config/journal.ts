import type { LocaleCode } from '../types';

/** Catégories par identifiant stable (frontmatter) ; libellé et slug d'URL par langue. */
export const JOURNAL_CATEGORIES = {
  methode: { label: { fr: 'Méthode', en: 'Method', es: 'Método' }, slug: { fr: 'methode', en: 'method', es: 'metodo' } },
  typographie: { label: { fr: 'Typographie', en: 'Typography', es: 'Tipografía' }, slug: { fr: 'typographie', en: 'typography', es: 'tipografia' } },
  matiere: { label: { fr: 'Matière', en: 'Material', es: 'Materia' }, slug: { fr: 'matiere', en: 'material', es: 'materia' } },
  couleur: { label: { fr: 'Couleur', en: 'Colour', es: 'Color' }, slug: { fr: 'couleur', en: 'colour', es: 'color' } },
  coulisses: { label: { fr: 'Coulisses', en: 'Behind the scenes', es: 'Bambalinas' }, slug: { fr: 'coulisses', en: 'behind-the-scenes', es: 'bambalinas' } },
} as const satisfies Record<string, { label: Record<LocaleCode, string>; slug: Record<LocaleCode, string> }>;
export type JournalCategory = keyof typeof JOURNAL_CATEGORIES;
export const JOURNAL_CATEGORY_IDS = Object.keys(JOURNAL_CATEGORIES) as JournalCategory[];
export const JOURNAL_PAGE_SIZE = 4;
