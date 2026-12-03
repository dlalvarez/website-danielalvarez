import type { LocaleCode } from '../types';
import { DEFAULT_LOCALE, LOCALES, TRANSLATED_LOCALES } from '../config/site';

export function isTranslated(locale: LocaleCode): boolean {
  return TRANSLATED_LOCALES.includes(locale);
}

/** Préfixe la route avec la langue (la langue par défaut n'a pas de préfixe). */
export function localizedPath(path: string, locale: LocaleCode = DEFAULT_LOCALE): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === DEFAULT_LOCALE ? clean : `/${locale}${clean === '/' ? '' : clean}`;
}

export function getLocaleLinks(currentPath: string, current: LocaleCode = DEFAULT_LOCALE) {
  return LOCALES.map((code) => ({
    code,
    current: code === current,
    available: isTranslated(code),
    href: localizedPath(currentPath, code),
  }));
}
