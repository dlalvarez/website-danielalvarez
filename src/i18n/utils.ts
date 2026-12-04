import type { LocaleCode } from '../types';
import { DEFAULT_LOCALE, LOCALES } from '../config/site';
import { ROUTES, SEGMENTS, type RouteId } from './routes';
import { fr, type Dictionary } from './ui/fr';
import { en } from './ui/en';
import { es } from './ui/es';

export { LOCALES, DEFAULT_LOCALE };

const DICTIONARIES: Record<LocaleCode, Dictionary> = { fr, en, es };
export const t = (lang: LocaleCode): Dictionary => DICTIONARIES[lang];

export const OG_LOCALES: Record<LocaleCode, string> = { fr: 'fr_CA', en: 'en_CA', es: 'es_LA' };
export const INTL_LOCALES: Record<LocaleCode, string> = { fr: 'fr-CA', en: 'en-CA', es: 'es-419' };

const prefix = (lang: LocaleCode) => (lang === DEFAULT_LOCALE ? '' : `/${lang}`);

/** URL d'une route dans une langue, avec segments supplémentaires : localizedPath('projects', 'en', 'ombelle'). */
export function localizedPath(id: RouteId, lang: LocaleCode, ...tail: Array<string | number>): string {
  const base = ROUTES[id][lang];
  const parts = [base, ...tail].filter((p) => p !== '' && p !== undefined).map(String);
  const path = `${prefix(lang)}/${parts.join('/')}`;
  return path === '/' || path === '' ? '/' : path.replace(/\/$/, '');
}

export const prototypePath = (lang: LocaleCode, slug: string) => localizedPath('projects', lang, slug, SEGMENTS.prototype[lang]);
export const journalPagePath = (lang: LocaleCode, n: number) => localizedPath('journal', lang, SEGMENTS.page[lang], n);
export const journalCategoryPath = (lang: LocaleCode, categorySlug: string) => localizedPath('journal', lang, SEGMENTS.category[lang], categorySlug);

/** URL équivalente dans chaque langue : alternates('projects', 'ombelle'). */
export function alternates(id: RouteId, ...tail: Array<string | number>): Record<LocaleCode, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, localizedPath(id, l, ...tail)])) as Record<LocaleCode, string>;
}
