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
  journal: {
    eyebrow: 'Journal',
    listTitle: 'Studio notes.',
    intro: "Method, typography, material: what I learn while drawing. About one article a month.",
    indexTitle: 'Journal — Daniel Alvarez',
    indexDescription: "Daniel Alvarez's journal: notes on method, typography, material and colour, and behind the scenes at the studio, by a Montréal graphic designer.",
    pageTitle: 'Journal, page {page} — Daniel Alvarez',
    pageDescription: "Daniel Alvarez's journal, page {page} of {total}: studio notes on method, typography, material and colour.",
    categoryTitle: '{label} — Journal — Daniel Alvarez',
    categoryDescriptionOne: "Daniel Alvarez's journal, category “{label}”: {n} studio note by a Montréal graphic designer.",
    categoryDescriptionMany: "Daniel Alvarez's journal, category “{label}”: {n} studio notes by a Montréal graphic designer.",
    categoryIntro: 'Journal articles filed under “{label}”.',
    categoriesNav: 'Categories', all: 'All', featured: 'Featured', minutes: '{n} min',
    pagination: 'Pagination', newer: '← Newer', older: 'Older →', pageOf: 'Page {page} of {total}',
    article: {
      titleSuffix: 'Journal', breadcrumb: 'Breadcrumb', by: 'By', readingTime: '{n} min read', readIn: 'Read in',
      readNext: 'Read next', allArticles: 'All articles →', home: 'Journal',
    },
    visual: { constructionAria: 'Construction drawing of a symbol: circles and diagonals', constructionLabel: 'CONSTRUCTION DRAWING — MODULE 1/3', specimenAria: 'Type specimen: É é ç' },
  },
};
