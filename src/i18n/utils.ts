import type { LocaleCode, NavId } from '../types';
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

/** Remplace {clé} par sa valeur : fmt('Page {page}', { page: 2 }). */
export const fmt = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

export const NAV_ROUTES = [
  { id: 'projets', route: 'projects' },
  { id: 'parcours', route: 'career' },
  { id: 'distinctions', route: 'awards' },
  { id: 'journal', route: 'journal' },
  { id: 'apropos', route: 'about' },
  { id: 'contact', route: 'contact' },
] as const satisfies ReadonlyArray<{ id: NavId; route: RouteId }>;

/** Entrées de navigation localisées (libellé et URL). */
export function navItems(lang: LocaleCode) {
  return NAV_ROUTES.map((n) => ({ id: n.id, label: t(lang).nav[n.route as keyof Dictionary['nav']], href: localizedPath(n.route, lang) }));
}

/** Localise un lien interne écrit en français (ex. '/galerie?i=2', '/distinctions') vers la langue demandée. */
export function localizeHref(lang: LocaleCode, href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [pathPart, ...rest] = href.split(/(?=[?#])/);
  const [first, ...tail] = pathPart.split('/').filter(Boolean);
  if (first === undefined) return localizedPath('home', lang) + rest.join('');
  const id = (Object.keys(ROUTES) as RouteId[]).find((r) => ROUTES[r].fr === first);
  if (!id) return href;
  return localizedPath(id, lang, ...tail) + rest.join('');
}

export const prototypePath = (lang: LocaleCode, slug: string) => localizedPath('projects', lang, slug, SEGMENTS.prototype[lang]);
export const journalPagePath = (lang: LocaleCode, n: number) => localizedPath('journal', lang, SEGMENTS.page[lang], n);
export const journalCategoryPath = (lang: LocaleCode, categorySlug: string) => localizedPath('journal', lang, SEGMENTS.category[lang], categorySlug);

/** URL équivalente dans chaque langue : alternates('projects', 'ombelle'). */
export function alternates(id: RouteId, ...tail: Array<string | number>): Record<LocaleCode, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, localizedPath(id, l, ...tail)])) as Record<LocaleCode, string>;
}
