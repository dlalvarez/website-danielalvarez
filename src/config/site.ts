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
    // PLACEHOLDER: URLs ficticias, reemplazar por las reales.
    { label: 'Instagram', href: 'https://www.instagram.com/danielalvarez.design' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/danielalvarez-design' },
    { label: 'Behance', href: 'https://www.behance.net/danielalvarez' },
  ],
  ogImage: '/og-default.png',
  ogLocale: 'fr_CA',
  defaultDescription:
    'Portfolio de Daniel Alvarez, designer graphique à Montréal — identité visuelle, direction artistique, UX/UI.',
  cv: { href: '/cv-daniel-alvarez.pdf', label: 'PDF · 2 Ko' }, // tamaño real del archivo (2202 bytes)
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
