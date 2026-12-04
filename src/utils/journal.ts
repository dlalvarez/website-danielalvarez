import { getCollection, type CollectionEntry } from 'astro:content';
import { JOURNAL_CATEGORIES, type JournalCategory } from '../config/journal';
import { INTL_LOCALES, journalCategoryPath, localizedPath } from '../i18n/utils';
import type { LocaleCode } from '../types';

export type JournalEntry = CollectionEntry<'journal'>;

/** Langue d'un article : premier segment de son identifiant (`fr/mon-article`). */
export const entryLang = (e: JournalEntry) => e.id.split('/')[0] as LocaleCode;
/** Slug d'URL de l'article dans sa langue. */
export const entrySlug = (e: JournalEntry) => e.id.split('/').slice(1).join('/');

/** Articles d'une langue, du plus récent au plus ancien. */
export async function getJournalEntries(lang: LocaleCode): Promise<JournalEntry[]> {
  const entries = await getCollection('journal');
  return entries.filter((e) => entryLang(e) === lang).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Tous les articles, toutes langues confondues. */
export const getAllJournalEntries = () => getCollection('journal');

/** Les deux articles suivants par date (ordre décroissant), de façon circulaire. */
export function getReadNext(entries: JournalEntry[], id: string, count = 2): JournalEntry[] {
  const i = entries.findIndex((e) => e.id === id);
  const out: JournalEntry[] = [];
  for (let k = 1; out.length < count && k < entries.length; k++) {
    out.push(entries[(i + k) % entries.length]);
  }
  return out;
}

export const formatDate = (lang: LocaleCode, d: Date) =>
  new Intl.DateTimeFormat(INTL_LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

export const categoryLabel = (lang: LocaleCode, c: JournalCategory) => JOURNAL_CATEGORIES[c].label[lang];
export const articleHref = (lang: LocaleCode, e: JournalEntry) => localizedPath('journal', lang, entrySlug(e));
export const categoryHref = (lang: LocaleCode, c: JournalCategory) => journalCategoryPath(lang, JOURNAL_CATEGORIES[c].slug[lang]);
export const journalHref = (lang: LocaleCode) => localizedPath('journal', lang);
