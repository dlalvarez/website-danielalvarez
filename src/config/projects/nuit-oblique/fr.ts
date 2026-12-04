import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, programme et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const nuitOblique: CaseStudy = {
  slug: 'nuit-oblique',
  title: 'Nuit Oblique',
  tagline: "Un festival d'arts numériques où tout penche de quatorze degrés.",
  taglineEm: 'penche',
  visual: 'nuit',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Festival Nuit Oblique, Montréal',
    year: '2024',
    role: 'Direction artistique, design graphique',
    disciplines: 'Direction artistique · Affiche · Signalétique · Motion',
    // PLACEHOLDER
    team: 'Équipe du festival (6) · Louis-Philippe Roy (motion)',
  },
  blocks: [
    {
      type: 'text',
      id: 'n-ctx',
      title: 'Contexte',
      paragraphs: [
        "Nuit Oblique réunit chaque automne des artistes numériques, des musiciens et des architectes de lumière pendant quatre nuits, dans onze lieux de la ville : un hangar, une cour d'école, un stationnement, une chapelle désaffectée. Pour sa onzième édition, l'équipe voulait une image qui traverse tous ces espaces sans les uniformiser.",
        "Les éditions précédentes avaient toutes la même faiblesse : une affiche différente chaque année, sans mémoire d'une édition à l'autre. Le public se souvenait de la fête, pas du festival. On m'a demandé de construire une identité capable de durer au-delà de la onzième, et de rester lisible sur un écran de téléphone comme sur une façade de trois étages.",
        "Dès la première réunion, j'ai posé une question simple : qu'est-ce qui est oblique dans une ville la nuit ? La réponse venait de partout, des ombres des lampadaires aux réflexions dans les vitrines, et j'avais déjà mon angle.",
      ],
    },
    {
      type: 'text',
      id: 'n-def',
      title: 'Défi',
      paragraphs: [
        "Trouver une règle visuelle unique, assez forte pour tenir sur des affiches, des bannières, des écrans et des plans de salle, et assez simple pour que l'équipe l'applique seule d'une année à l'autre, avec un budget de production réduit.",
      ],
    },
    {
      type: 'text',
      id: 'n-pro',
      title: 'Processus',
      paragraphs: [
        "J'ai testé une dizaine d'angles sur la même affiche, de 3 à 30 degrés. En dessous de dix, l'inclinaison passait pour une erreur ; au-dessus de vingt, le texte devenait pénible à lire. À quatorze degrés, le titre penchait franchement tout en restant déchiffrable à vingt mètres. J'ai fixé la règle : tout est incliné de quatorze degrés, sans exception.",
        "La palette tient en quatre couleurs : un violet de nuit, un orange d'enseigne, un rose de néon et un crème de papier. La typographie est une grotesque lourde, serrée jusqu'à la limite de la collision. Pour la signalétique, nous avons appliqué la même inclinaison aux flèches et aux numéros de salle, ce qui a donné au parcours une identité physique, presque un sens de circulation. Les équipes de bénévoles ont retrouvé leurs repères en une soirée, sans plan, simplement en suivant la pente des flèches d'une salle à l'autre, et sans que personne ait besoin de leur expliquer le système.",
      ],
    },
    {
      type: 'gallery',
      id: 'n-pro-galerie',
      columns: 3,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — tests d'angles sur épreuves, 4:5", ratio: '4/5', caption: 'Dix angles testés, de 3 à 30 degrés' },
        { placeholder: 'Photo — bannière de façade en place, 4:5', ratio: '4/5', caption: 'Bannière de trois étages, Hangar 14' },
        { placeholder: 'Photo — signalétique inclinée en salle, 4:5', ratio: '4/5', caption: 'Flèches et numéros de salle, même angle' },
      ],
    },
    {
      type: 'tiltGrid',
      id: 'n-programme',
      section: { eyebrow: 'Programme · 01', title: 'La grille inclinée — quatre nuits, onze lieux' },
      angle: 14,
      days: [
        { day: 'Jeudi 18', items: ['19 h — Ouverture, Hangar 14', '21 h — Concert audiovisuel, Cour des Remparts', '23 h — Projection sur façade, rue Saint-Ferréol'] },
        { day: 'Vendredi 19', items: ['18 h — Atelier de lumière, École Notre-Dame', '20 h — Installations interactives, Stationnement 6', '22 h — Performance, Chapelle Sainte-Anne'] },
        { day: 'Samedi 20', items: ['17 h — Parcours guidé, onze lieux', '21 h — Grande projection, Hangar 14', '00 h — Nuit électronique, Chapelle Sainte-Anne'] },
        { day: 'Dimanche 21', items: ['15 h — Table ronde, Café Oblique', '18 h — Dernier concert, Cour des Remparts', '20 h — Clôture et extinction collective'] },
      ],
    },
    {
      type: 'quote',
      id: 'n-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "« On a enfin une image qu'on reconnaît de loin. Les gens disent « les affiches penchées » avant de dire le nom du festival. »",
      author: 'Marie-Ève Gosselin',
      role: 'codirectrice, Nuit Oblique',
    },
    {
      type: 'figure',
      id: 'n-facade',
      placeholder: 'Photo — façade du Hangar 14 pendant la projection, 16:9',
      ratio: '16/9',
      caption: "Hangar 14, samedi soir — le titre incliné projeté à l'échelle du bâtiment",
    },
    {
      type: 'text',
      id: 'n-res',
      title: 'Résultat',
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "La onzième édition a attiré près de douze mille visiteurs en quatre nuits, soit un tiers de plus que l'année précédente. Les affiches se sont vendues à l'unité pendant le festival et la boutique du site a épuisé les premiers tirages en deux jours.",
        "Le système est maintenant appliqué en interne, sans moi, depuis deux éditions. Il tient dans une page : un angle, quatre couleurs, une typographie. C'est exactement ce que je voulais : une règle assez simple pour qu'on puisse l'oublier, et assez forte pour qu'on la reconnaisse.",
      ],
    },
  ],
};
