import type { LocaleCode } from '../types';
import { CASES } from '../config/projects';
import { JOURNAL_CATEGORIES, JOURNAL_CATEGORY_IDS, JOURNAL_PAGE_SIZE } from '../config/journal';
import { entryLang, entrySlug, getAllJournalEntries } from '../utils/journal';
import { alternates, journalCategoryPath, journalPagePath, localizedPath, prototypePath, DEFAULT_LOCALE, LOCALES } from './utils';
import type { RouteId } from './routes';
import { SITE_MODE } from 'astro:env/server';


export type ViewId =
  | 'Home' | 'Projects' | 'Career' | 'Awards' | 'About' | 'Gallery' | 'Contact' | 'Legal'
  | 'Case' | 'Prototype' | 'JournalIndex' | 'JournalArticle' | 'Bientot';

export interface PageDef {
  lang: LocaleCode;
  view: ViewId;
  /** URL équivalente dans chaque langue (sert au sélecteur de langue et à hreflang). */
  urls: Record<LocaleCode, string>;
  props: Record<string, unknown>;
}

const VIEW_OF_ROUTE: Record<RouteId, ViewId> = {
  home: 'Home', projects: 'Projects', career: 'Career', awards: 'Awards', about: 'About',
  gallery: 'Gallery', contact: 'Contact', legal: 'Legal', journal: 'JournalIndex',
};

export async function allPages(): Promise<PageDef[]> {
  const pages: PageDef[] = [];
  const add = (lang: LocaleCode, view: ViewId, urls: Record<LocaleCode, string>, props: Record<string, unknown> = {}) => {
    pages.push({ lang, view, urls, props });
  };
  const forLangs = (fn: (lang: LocaleCode) => void) => LOCALES.forEach(fn);

  // Modes construction et maintenance (SITE_MODE, docs/mode-construction.md) : seule la page d'attente existe, à
  // l'accueil de chaque langue. Toute autre URL tombe sur 404.astro, qui renvoie vers la page d'attente de sa langue.
  if (SITE_MODE !== 'production') {
    forLangs((lang) => add(lang, 'Bientot', alternates('home'), { mode: SITE_MODE }));
    return pages;
  }

  // Pages simples (journal : index, page 1)
  for (const id of Object.keys(VIEW_OF_ROUTE) as RouteId[]) {
    forLangs((lang) => add(lang, VIEW_OF_ROUTE[id], alternates(id), id === 'journal' ? { kind: 'index', page: 1 } : {}));
  }

  // Cas d'étude et prototypes
  for (const slug of Object.keys(CASES.fr)) {
    forLangs((lang) => {
      add(lang, 'Case', alternates('projects', slug), { slug });
      if (CASES.fr[slug].blocks.some((b) => b.type === 'prototype')) {
        add(lang, 'Prototype', Object.fromEntries(LOCALES.map((l) => [l, prototypePath(l, slug)])) as Record<LocaleCode, string>, { slug });
      }
    });
  }

  // Journal : pages 2..N, catégories, articles
  const all = await getAllJournalEntries();
  const countOf = (lang: LocaleCode) => all.filter((e) => entryLang(e) === lang).length;
  const total = Math.ceil(countOf(DEFAULT_LOCALE) / JOURNAL_PAGE_SIZE);
  const urlsFor = (fn: (l: LocaleCode) => string) => Object.fromEntries(LOCALES.map((l) => [l, fn(l)])) as Record<LocaleCode, string>;
  for (let n = 2; n <= total; n++) {
    forLangs((lang) => add(lang, 'JournalIndex', urlsFor((l) => journalPagePath(l, n)), { kind: 'page', page: n }));
  }
  for (const cat of JOURNAL_CATEGORY_IDS) {
    forLangs((lang) => add(lang, 'JournalIndex', urlsFor((l) => journalCategoryPath(l, JOURNAL_CATEGORIES[cat].slug[l])), { kind: 'category', category: cat }));
  }
  // Articles : même translationKey dans les trois langues ; le sélecteur mène au slug traduit.
  const keys = [...new Set(all.map((e) => e.data.translationKey))];
  for (const key of keys) {
    const slugs = Object.fromEntries(all.filter((e) => e.data.translationKey === key).map((e) => [entryLang(e), entrySlug(e)])) as Partial<Record<LocaleCode, string>>;
    const urls = urlsFor((l) => localizedPath('journal', l, slugs[l] ?? slugs[DEFAULT_LOCALE]!));
    for (const lang of LOCALES) {
      const e = all.find((x) => x.data.translationKey === key && entryLang(x) === lang);
      if (e) add(lang, 'JournalArticle', urls, { id: e.id });
    }
  }
  return pages;
}

export const pathParam = (url: string) => url.replace(/^\/|\/$/g, '') || undefined;
export { localizedPath };
