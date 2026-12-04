export const JOURNAL_CATEGORIES = {
  methode:      { label: 'Méthode' },
  typographie:  { label: 'Typographie' },
  matiere:      { label: 'Matière' },
  couleur:      { label: 'Couleur' },
  coulisses:    { label: 'Coulisses' },
} as const;
export type JournalCategory = keyof typeof JOURNAL_CATEGORIES;
export const JOURNAL_PAGE_SIZE = 4;
export const JOURNAL_CATEGORY_IDS = Object.keys(JOURNAL_CATEGORIES) as JournalCategory[];
