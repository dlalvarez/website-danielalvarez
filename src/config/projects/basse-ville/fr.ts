import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, titres, auteurs et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const basseVille: CaseStudy = {
  slug: 'basse-ville',
  title: 'Éditions Basse-Ville',
  tagline: 'Une collection de livres où chaque genre prend sa couleur.',
  taglineEm: 'couleur',
  visual: 'basseville',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Éditions Basse-Ville, Québec',
    year: '2023',
    role: 'Direction artistique, conception de la collection',
    disciplines: 'Édition · Design graphique · Typographie',
    // PLACEHOLDER
    team: 'Équipe éditoriale (3) · Imprimerie Saint-Roch (impression)',
  },
  blocks: [
    {
      type: 'text',
      id: 'b-ctx',
      title: 'Contexte',
      paragraphs: [
        "Les Éditions Basse-Ville publient une douzaine de titres par année, depuis une petite librairie du quartier Saint-Roch. Romans, poésie, essais : chaque livre avait jusqu'ici sa propre couverture, dessinée à la pièce par un illustrateur différent. Le catalogue était riche, mais sur une table de librairie, rien ne disait qu'ils appartenaient à la même maison.",
        "Les éditeurs préparaient le lancement d'une nouvelle collection, Rive, consacrée aux voix contemporaines du Québec. C'était l'occasion de repenser l'ensemble : un système assez fort pour qu'on reconnaisse la maison de loin, assez souple pour que le roman ne ressemble pas au recueil de poèmes.",
        "J'ai passé une semaine à la librairie, à regarder comment les gens prennent un livre : ils lisent la tranche, retournent le volume, cherchent le nom de l'auteur avant celui de l'éditeur. J'en ai tiré les premières règles du système. Ces gestes d'une demi-seconde ont décidé de l'ordre des éléments sur la couverture, bien avant la couleur ou la typographie.",
      ],
    },
    {
      type: 'text',
      id: 'b-def',
      title: 'Défi',
      paragraphs: [
        "Concevoir une collection qui reste cohérente sur douze titres par an, sans jamais se répéter, avec un petit budget d'impression : deux couleurs maximum par couverture, un papier unique, aucune illustration commandée.",
      ],
    },
    {
      type: 'text',
      id: 'b-pro',
      title: 'Processus',
      paragraphs: [
        "J'ai dessiné d'abord la grille, avant toute couleur : une marge fixe de seize pixels à l'échelle de la maquette, un repère pour la marque en haut à gauche, le titre ancré au tiers inférieur, un filet, puis l'auteur et le genre. Tout est à la même place d'un livre à l'autre. C'est la couleur de fond qui fait la différence : un vert forêt pour le roman, un terre cuite pour la poésie, un noir presque pur pour l'essai.",
        "La typographie associe une serif de lecture pour les titres, en romain ou en italique selon le genre, et une grotesque étroite pour les noms. Nous avons imprimé une vingtaine d'épreuves avant d'arrêter les trois couleurs de départ, en testant chacune sur le papier définitif et sous la lumière d'une vitrine. Une couverture qui tient sous le néon d'un commerce de quartier tient aussi sur l'écran d'un téléphone, ce qui nous a aidés pour la version numérique du catalogue.",
      ],
    },
    {
      type: 'gallery',
      id: 'b-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: 'Photo — épreuves de couleurs sur papier définitif, 3:2', ratio: '3/2', caption: 'Épreuves de couleurs sur le papier de la collection' },
        { placeholder: 'Photo — grille de couverture sur table de travail, 3:2', ratio: '3/2', caption: 'La grille commune, repères au crayon' },
      ],
    },
    {
      type: 'coverSystem',
      id: 'b-couvertures',
      section: { eyebrow: 'Collection · 01', title: 'Rive — trois couvertures, une grille commune' },
      covers: [
        { genre: 'Roman', title: 'La patience des fleuves', author: 'Mireille Gagnon-Ouellet', color: '#2F4A3A' },
        { genre: 'Poésie', title: 'Inventaire des fenêtres', author: 'Jonas Pelletier', color: '#B4532A' },
        { genre: 'Essai', title: "Ce qui reste de l'hiver", author: 'Nour Haddad', color: '#1E1E1E' },
      ],
    },
    {
      type: 'quote',
      id: 'b-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "« Sur la table, les trois livres se reconnaissent sans qu'on lise le nom de la maison. C'est exactement ce qu'on cherchait. »",
      author: 'Étienne Beaulieu',
      role: 'éditeur, Éditions Basse-Ville',
    },
    {
      type: 'gallery',
      id: 'b-applications',
      columns: 3,
      label: 'Applications de la collection',
      items: [
        { placeholder: 'Photo — table de librairie, 4:5', ratio: '4/5', caption: 'Table de librairie, lancement de Rive' },
        { placeholder: 'Photo — tranches en bibliothèque, 4:5', ratio: '4/5', caption: 'Les tranches, trois couleurs en rayon' },
        { placeholder: 'Photo — affichette de vitrine, 4:5', ratio: '4/5', caption: 'Affichette de vitrine, même grille' },
      ],
    },
    {
      type: 'text',
      id: 'b-res',
      title: 'Résultat',
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "Rive compte aujourd'hui six titres, tous construits sur la même grille. Les libraires disent qu'ils placent la collection d'un seul bloc, par couleur, ce qui était l'effet recherché. Les ventes du premier semestre ont dépassé de moitié celles de la collection précédente.",
        "L'équipe éditoriale prépare elle-même les nouvelles couvertures à partir d'un gabarit et d'un guide de huit pages. Je ne suis plus dans la boucle, et c'est le meilleur résultat que je pouvais espérer pour un système.",
      ],
    },
  ],
};
