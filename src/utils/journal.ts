import { getCollection, type CollectionEntry } from 'astro:content';
import { JOURNAL_CATEGORIES, type JournalCategory } from '../config/journal';

export type JournalEntry = CollectionEntry<'journal'>;

/** Tous les articles, du plus récent au plus ancien. */
export async function getJournalEntries(): Promise<JournalEntry[]> {
  const entries = await getCollection('journal');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Les deux articles suivants par date (ordre décroissant), de façon circulaire. */
export function getReadNext(entries: JournalEntry[], id: string, count = 2): JournalEntry[] {
  const i = entries.findIndex((e) => e.id === id);
  const out: JournalEntry[] = [];
  for (let k = 1; out.length < count && k < entries.length; k++) {
    out.push(entries[(i + k) % entries.length]);
  }
  return out;
}

const fmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (d: Date) => fmt.format(d);

export const categoryLabel = (c: JournalCategory) => JOURNAL_CATEGORIES[c].label;
export const articleHref = (e: JournalEntry) => `/journal/${e.id}`;
export const categoryHref = (c: JournalCategory) => `/journal/categorie/${c}`;
