import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, plan et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const rivard: CaseStudy = {
  slug: 'rivard',
  title: 'Fonderie Rivard',
  tagline: "Une signalétique d'atelier qui montre le chemin du métal.",
  taglineEm: 'chemin',
  visual: 'rivard',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Fonderie Rivard, Trois-Rivières',
    year: '2022',
    role: 'Design graphique, conception de la signalétique',
    disciplines: 'Design graphique · Signalétique · Pictogrammes',
    // PLACEHOLDER
    team: 'Direction de la sécurité (2) · Atelier Émaillerie Mauricie (fabrication)',
  },
  blocks: [
    {
      type: 'text',
      id: 'r-ctx',
      title: 'Contexte',
      paragraphs: [
        "La Fonderie Rivard coule du métal à Trois-Rivières depuis 1948. L'atelier a grandi par morceaux : un hangar, puis une extension, puis une cour couverte. Au fil des décennies, la signalétique s'est accumulée de la même façon, avec des panneaux de couleurs et de tailles différentes, posés au fur et à mesure des besoins et des accidents.",
        "En 2022, la direction a lancé une refonte complète de la sécurité. Un audit avait révélé un problème précis : les nouveaux employés mettaient plusieurs semaines à comprendre le sens de circulation, et les visiteurs, techniciens ou clients, se perdaient régulièrement entre la réception et le hangar.",
        "Je suis venu passer deux jours à l'atelier, casque sur la tête, à suivre le métal depuis sa réception jusqu'à l'expédition. J'ai noté chaque endroit où quelqu'un hésitait. Il y en avait quarante-deux, presque tous à une intersection, devant une porte identique à dix autres, ou au pied d'un escalier sans aucune indication de destination.",
      ],
    },
    {
      type: 'text',
      id: 'r-def',
      title: 'Défi',
      paragraphs: [
        "Concevoir une signalétique lisible dans un environnement bruyant, poussiéreux, mal éclairé par endroits, à la fois par des ouvriers qui connaissent les lieux et par des visiteurs qui n'y sont jamais venus. Avec une contrainte de fabrication : de l'acier émaillé, durable, en trois formats seulement.",
      ],
    },
    {
      type: 'text',
      id: 'r-pro',
      title: 'Processus',
      paragraphs: [
        "J'ai d'abord cartographié le parcours réel du métal et défini cinq points de passage obligatoires, de la réception à l'expédition. Chaque point reçoit un numéro, toujours le même, visible de loin. Le numéro est la clé du système : on peut dire « va au trois » à quelqu'un qui n'a jamais mis les pieds dans l'atelier, et il trouve.",
        "Côté matière, une palette réduite : un noir de fonte, un ocre signal et un blanc d'os, choisis pour tenir sur l'émail sans jaunir. La typographie est une grotesque épaisse, espacée, lisible en sept mètres. Les pictogrammes sont dessinés sur une grille de huit unités, avec des traits assez épais pour survivre aux projections. Nous avons posé des prototypes pendant un mois, en les retouchant après chaque poste. Les ouvriers les plus anciens ont été les critiques les plus utiles : ils me disaient en deux mots ce que les visiteurs mettaient une journée à comprendre.",
      ],
    },
    {
      type: 'gallery',
      id: 'r-pro-galerie',
      columns: 3,
      joinPrev: 56,
      items: [
        { placeholder: 'Photo — repérage du parcours dans la fonderie, 4:3', ratio: '4/3', caption: 'Repérage : cinq postes, un seul sens de circulation' },
        { placeholder: "Photo — prototypes de plaques sur l'atelier, 4:3", ratio: '4/3', caption: 'Prototypes posés pendant un mois, retouchés par poste' },
        { placeholder: 'Photo — pictogrammes émaillés en cours de cuisson, 4:3', ratio: '4/3', caption: 'Pictogrammes émaillés, sortie du four' },
      ],
    },
    {
      type: 'wayfindingMap',
      id: 'r-plan',
      section: { eyebrow: 'Signalétique · 01', title: 'Le plan — cinq points, un seul sens de circulation' },
      points: [
        { n: 1, x: 12, y: 74, label: 'Réception du métal' },
        { n: 2, x: 30, y: 34, label: 'Coulée' },
        { n: 3, x: 50, y: 66, label: 'Refroidissement' },
        { n: 4, x: 74, y: 34, label: 'Finition et contrôle' },
        { n: 5, x: 88, y: 76, label: 'Expédition' },
      ],
    },
    {
      type: 'quote',
      id: 'r-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "« Un nouveau n'a plus besoin de personne pour trouver la coulée. Il suit les numéros, et ça suffit. »",
      author: 'Gilles Bellemare',
      role: 'contremaître, Fonderie Rivard',
    },
    {
      type: 'figure',
      id: 'r-poste',
      placeholder: 'Photo — plaque du poste 2, coulée, 21:9',
      ratio: '21/9',
      caption: 'Poste 2, coulée — la plaque émaillée lisible à sept mètres',
    },
    {
      type: 'text',
      id: 'r-res',
      title: 'Résultat',
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "Dans l'année qui a suivi la pose, le temps d'intégration des nouveaux employés est passé de trois semaines à une semaine. Les incidents liés aux déplacements ont diminué de moitié, et les techniciens en visite trouvent seuls le poste qu'ils cherchent.",
        "L'atelier a étendu le système à sa nouvelle halle sans me consulter : il suffisait d'ajouter des numéros. C'est le test que j'attendais pour une signalétique : qu'elle puisse grandir sans son auteur.",
      ],
    },
  ],
};
