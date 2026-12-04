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
};
export type Dictionary = typeof fr;
