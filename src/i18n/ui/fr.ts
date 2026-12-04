// Source de vérité des textes d'interface. en.ts et es.ts doivent avoir exactement les mêmes clés
// (typées par `Dictionary` : astro check échoue s'il en manque).
export const fr = {
  lang: { label: 'Langue', names: { fr: 'Français', en: 'English', es: 'Español' } },
  nav: { projects: 'Projets', career: 'Parcours', awards: 'Distinctions', journal: 'Journal', about: 'À propos', contact: 'Contact' },
  common: { skip: 'Aller au contenu', newTab: 'nouvel onglet' },
  site: {
    tagline: 'Designer graphique — identité visuelle',
    availability: 'Disponible — printemps 2027',
    city: 'Montréal, Québec',
    defaultDescription: 'Portfolio de Daniel Alvarez, designer graphique à Montréal — identité visuelle, direction artistique, UX/UI.',
  },
  header: { home: 'accueil', mainNav: 'Navigation principale', menu: 'Menu', close: 'Fermer', mobileNav: 'Menu mobile', cityShort: 'Montréal' },
  footer: {
    write: 'Écrire', elsewhere: 'Ailleurs', studio: 'Atelier', inCity: 'à Montréal', legalNav: 'Liens légaux',
    privacy: 'Confidentialité', legalNotice: 'Mentions légales', top: 'Haut de page ↑',
  },
  langSwitch: { unavailable: 'Cette page n’est pas encore traduite', unavailableSr: ' — non disponible pour cette page' },
  options: {
    type: { identity: 'Identité visuelle', rebrand: 'Refonte de marque', graphic: 'Design graphique', 'art-direction': 'Direction artistique', 'ux-ui': 'UX/UI', other: 'Autre' },
    budget: { 'lt-15k': 'Moins de 15 000 $', '15-30k': '15 000 – 30 000 $', '30-60k': '30 000 – 60 000 $', 'gt-60k': 'Plus de 60 000 $', tbd: 'À définir ensemble' },
    delay: { '3-months': 'Dans les 3 mois', 'spring-2027': 'Printemps 2027', 'summer-2027-plus': 'Été 2027 ou plus tard', flexible: 'Pas de date fixe' },
  },
  projects: {
    title: 'Projets — Daniel Alvarez',
    description: 'Huit projets d’identité visuelle, d’affiche, d’édition et d’interface : packaging, signalétique, systèmes graphiques et applications, avec cas d’étude.',
    eyebrow: 'Projets · 2018 — 2026',
    h1: 'Le travail, discipline par discipline.',
    filterLabel: 'Filtrer par discipline',
    countOne: 'projet', countMany: 'projets', countIn: 'en',
    filters: { all: 'Tous', identity: 'Identité visuelle', graphic: 'Design graphique', 'art-direction': 'Direction artistique', editorial: 'Édition', 'ux-ui': 'UX/UI' },
    categories: {
      ombelle: 'Identité visuelle · Packaging', lisiere: 'Identité visuelle · Affiches', veriane: 'Identité visuelle · UX/UI', 'nuit-oblique': 'Direction artistique · Festival',
      'basse-ville': 'Édition · Collection Rive', sorbier: 'Identité visuelle · Packaging', rivard: 'Design graphique · Signalétique', lierre: 'Identité visuelle',
    },
  },
  journal: {
    eyebrow: 'Journal',
    listTitle: "Notes d'atelier.",
    intro: "Méthode, typographie, matière : ce que j'apprends en dessinant. Un article par mois, environ.",
    indexTitle: 'Journal — Daniel Alvarez',
    indexDescription: 'Le journal de Daniel Alvarez : notes de méthode, typographie, matière et couleur, et coulisses de l’atelier, par un designer graphique de Montréal.',
    pageTitle: 'Journal, page {page} — Daniel Alvarez',
    pageDescription: "Journal de Daniel Alvarez, page {page} sur {total} : notes d'atelier sur la méthode, la typographie, la matière et la couleur.",
    categoryTitle: '{label} — Journal — Daniel Alvarez',
    categoryDescriptionOne: "Journal de Daniel Alvarez, catégorie « {label} » : {n} note d'atelier d'un designer graphique de Montréal.",
    categoryDescriptionMany: "Journal de Daniel Alvarez, catégorie « {label} » : {n} notes d'atelier d'un designer graphique de Montréal.",
    categoryIntro: 'Les articles du Journal classés dans « {label} ».',
    categoriesNav: 'Catégories', all: 'Tout', featured: 'À la une', minutes: '{n} min',
    pagination: 'Pagination', newer: '← Plus récents', older: 'Plus anciens →', pageOf: 'Page {page} sur {total}',
    article: {
      titleSuffix: 'Journal', breadcrumb: "Fil d'Ariane", by: 'Par', readingTime: '{n} min de lecture', readIn: 'Lire en',
      readNext: 'À lire ensuite', allArticles: 'Tous les articles →', home: 'Journal',
    },
    visual: { constructionAria: "Tracé de construction d'un symbole : cercles et diagonales", constructionLabel: 'TRACÉ DE CONSTRUCTION — MODULE 1/3', specimenAria: 'Spécimen typographique : É é ç' },
  },
};
export type Dictionary = typeof fr;
