import type { Dictionary } from './fr';

// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
export const en: Dictionary = {
  lang: { label: 'Language', names: { fr: 'Français', en: 'English', es: 'Español' } },
  nav: { projects: 'Projects', career: 'Career', awards: 'Awards', journal: 'Journal', about: 'About', contact: 'Contact' },
  common: { skip: 'Skip to content', newTab: 'new tab' },
  site: { tagline: 'Graphic designer — visual identity', availability: 'Available — spring 2027', city: 'Montréal, Québec', defaultDescription: 'Portfolio of Daniel Alvarez, graphic designer in Montréal — visual identity, art direction, UX/UI.' },
  header: { home: 'home', mainNav: 'Main navigation', menu: 'Menu', close: 'Close', mobileNav: 'Mobile menu', cityShort: 'Montréal' },
  footer: { write: 'Write', elsewhere: 'Elsewhere', studio: 'Studio', inCity: 'in Montréal', legalNav: 'Legal links', privacy: 'Privacy', legalNotice: 'Legal notice', top: 'Back to top ↑' },
  langSwitch: { unavailable: 'This page is not translated yet', unavailableSr: ' — not available for this page' },
  options: {
    type: { identity: 'Visual identity', rebrand: 'Brand refresh', graphic: 'Graphic design', 'art-direction': 'Art direction', 'ux-ui': 'UX/UI', other: 'Other' },
    budget: { 'lt-15k': 'Under $15,000', '15-30k': '$15,000 – $30,000', '30-60k': '$30,000 – $60,000', 'gt-60k': 'Over $60,000', tbd: 'To be defined together' },
    delay: { '3-months': 'Within 3 months', 'spring-2027': 'Spring 2027', 'summer-2027-plus': 'Summer 2027 or later', flexible: 'No fixed date' },
  },
  projects: {
    title: 'Projects — Daniel Alvarez',
    description: 'Eight projects in visual identity, posters, publishing and interface design: packaging, wayfinding, graphic systems and apps, each with a case study.',
    eyebrow: 'Projects · 2018 — 2026',
    h1: 'The work, discipline by discipline.',
    filterLabel: 'Filter by discipline',
    countOne: 'project', countMany: 'projects', countIn: 'in',
    filters: { all: 'All', identity: 'Visual identity', graphic: 'Graphic design', 'art-direction': 'Art direction', editorial: 'Publishing', 'ux-ui': 'UX/UI' },
    categories: {
      ombelle: 'Visual identity · Packaging', lisiere: 'Visual identity · Posters', veriane: 'Visual identity · UX/UI', 'nuit-oblique': 'Art direction · Festival',
      'basse-ville': 'Publishing · Rive collection', sorbier: 'Visual identity · Packaging', rivard: 'Graphic design · Wayfinding', lierre: 'Visual identity',
    },
  },
};
