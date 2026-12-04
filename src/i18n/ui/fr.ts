// Source de vérité des textes d'interface. en.ts et es.ts doivent avoir exactement les mêmes clés
// (typées par `Dictionary` : astro check échoue s'il en manque).
export const fr = {
  lang: { label: 'Langue', names: { fr: 'Français', en: 'English', es: 'Español' } },
  nav: { projects: 'Projets', career: 'Parcours', awards: 'Distinctions', journal: 'Journal', about: 'À propos', contact: 'Contact' },
  common: { skip: 'Aller au contenu', newTab: 'nouvel onglet' },
};
export type Dictionary = typeof fr;
