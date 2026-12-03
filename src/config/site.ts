import type { LocaleCode, NavItem } from '../types';

export const SITE = {
  name: 'Daniel Alvarez',
  tagline: 'Designer graphique — identité visuelle',
  email: 'hola@danielalvarez.ca',
  city: 'Montréal, Québec',
  timezone: 'America/Toronto',
  availability: 'Disponible — printemps 2027',
  year: 2026,
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Behance', href: '#' },
  ],
} as const;

export const NAV: NavItem[] = [
  { id: 'projets', label: 'Projets', href: '/projets' },
  { id: 'parcours', label: 'Parcours', href: '/parcours' },
  { id: 'distinctions', label: 'Distinctions', href: '/distinctions' },
  { id: 'journal', label: 'Journal', href: '/journal' },
  { id: 'apropos', label: 'À propos', href: '/a-propos' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const LOCALES: LocaleCode[] = ['fr', 'en', 'es'];
export const DEFAULT_LOCALE: LocaleCode = 'fr';

/** Langues pour lesquelles le contenu existe. Ajouter 'en' / 'es' ici quand les traductions seront prêtes. */
export const TRANSLATED_LOCALES: LocaleCode[] = ['fr'];

export const LOCALE_LABELS: Record<LocaleCode, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
};
