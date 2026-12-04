import type { LocaleCode } from '../types';
import { CASES } from '../config/projects';
import { JOURNAL_PAGE_SIZE, JOURNAL_CATEGORY_IDS } from '../config/journal';
import { getJournalEntries } from '../utils/journal';
import { alternates, journalCategoryPath, journalPagePath, localizedPath, prototypePath, LOCALES } from './utils';
import type { RouteId } from './routes';
import { ACTIVE_LANGS } from './active';


export type ViewId =
  | 'Home' | 'Projects' | 'Career' | 'Awards' | 'About' | 'Gallery' | 'Contact' | 'Legal'
  | 'Case' | 'Prototype' | 'JournalIndex' | 'JournalArticle';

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
    if (ACTIVE_LANGS.includes(lang)) pages.push({ lang, view, urls, props });
  };
  const forLangs = (fn: (lang: LocaleCode) => void) => LOCALES.forEach(fn);

  // Pages simples (journal : index, page 1)
  for (const id of Object.keys(VIEW_OF_ROUTE) as RouteId[]) {
    forLangs((lang) => add(lang, VIEW_OF_ROUTE[id], alternates(id), id === 'journal' ? { kind: 'index', page: 1 } : {}));
  }

  // Cas d'étude et prototypes
  for (const slug of Object.keys(CASES)) {
    forLangs((lang) => {
      add(lang, 'Case', alternates('projects', slug), { slug });
      if (CASES[slug].blocks.some((b) => b.type === 'prototype')) {
        add(lang, 'Prototype', Object.fromEntries(LOCALES.map((l) => [l, prototypePath(l, slug)])) as Record<LocaleCode, string>, { slug });
      }
    });
  }

  // Journal : pages 2..N, catégories, articles
  const entries = await getJournalEntries();
  const total = Math.ceil(entries.length / JOURNAL_PAGE_SIZE);
  for (let n = 2; n <= total; n++) {
    forLangs((lang) => add(lang, 'JournalIndex', Object.fromEntries(LOCALES.map((l) => [l, journalPagePath(l, n)])) as Record<LocaleCode, string>, { kind: 'page', page: n }));
  }
  for (const cat of JOURNAL_CATEGORY_IDS) {
    forLangs((lang) => add(lang, 'JournalIndex', Object.fromEntries(LOCALES.map((l) => [l, journalCategoryPath(l, cat)])) as Record<LocaleCode, string>, { kind: 'category', category: cat }));
  }
  for (const e of entries) {
    forLangs((lang) => add(lang, 'JournalArticle', alternates('journal', e.id), { id: e.id }));
  }
  return pages;
}

export const pathParam = (url: string) => url.replace(/^\/|\/$/g, '') || undefined;
export { localizedPath };
