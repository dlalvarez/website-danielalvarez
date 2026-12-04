import type { LocaleCode } from '../types';

export const SITE = {
  name: 'Daniel Alvarez',
  email: 'hola@danielalvarez.ca',
  timezone: 'America/Toronto',
  year: 2026,
  social: [
    // PLACEHOLDER: URLs ficticias, reemplazar por las reales.
    { label: 'Instagram', href: 'https://www.instagram.com/danielalvarez.design' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/danielalvarez-design' },
    { label: 'Behance', href: 'https://www.behance.net/danielalvarez' },
  ],
  ogImage: '/og-default.png',
  cv: { href: '/cv-daniel-alvarez.pdf', sizeKb: 2 }, // tamaño real del archivo (2202 bytes)
} as const;

export const LOCALES: LocaleCode[] = ['fr', 'en', 'es'];
export const DEFAULT_LOCALE: LocaleCode = 'fr';
