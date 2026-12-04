import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const lisiere: CaseStudy = {
  slug: 'lisiere',
  title: 'Galerie Lisière',
  tagline: 'Une identité qui vit à la frontière entre le noir et le blanc.',
  taglineEm: 'frontière',
  visual: 'lisiere',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Galerie Lisière, Montréal',
    year: '2024',
    role: 'Direction artistique, design graphique',
    disciplines: 'Identité visuelle · Affiches · Édition',
    // PLACEHOLDER
    team: 'Atelier Sérigraf (impression) · Aiko Tremblay-Sato (artiste invitée)',
  },
  blocks: [
    {
      type: 'text',
      id: 'l-ctx',
      title: 'Contexte',
      paragraphs: [
        "La Galerie Lisière s'est installée dans un ancien entrepôt du Mile-Ex, entre un atelier de menuiserie et une voie ferrée. Sa directrice voulait un lieu d'art contemporain qui ne ressemble ni à un cube blanc ni à un loft décoré : un endroit où l'on entre sans y être invité.",
        "Quand je l'ai rencontrée, la galerie avait déjà un nom, quatre expositions programmées et aucune image. Tout restait à dessiner, avec un budget d'impression serré et une contrainte assumée : chaque exposition aurait sa propre affiche, produite en petite série, sans jamais perdre l'air de famille de la maison.",
        "Ma première visite a décidé de la suite. Une ligne de lumière traversait le plancher à midi, coupant la grande salle en deux : un côté dans l'ombre, l'autre dans le soleil. C'était déjà le nom du lieu. Le reste du projet n'a été que la tentative de lui donner une forme imprimable, sur du papier.",
      ],
    },
    {
      type: 'text',
      id: 'l-def',
      title: 'Défi',
      paragraphs: [
        "Concevoir un système assez strict pour que quatre expositions très différentes se reconnaissent d'un coup d'œil, et assez ouvert pour laisser chaque artiste respirer. Le tout en deux couleurs, parce que la galerie imprime elle-même ses affiches à l'atelier voisin.",
      ],
    },
    {
      type: 'text',
      id: 'l-pro',
      title: 'Processus',
      paragraphs: [
        "J'ai commencé par la ligne : une coupe horizontale qui divise toute affiche en deux champs, l'un noir, l'autre blanc. Le nom de la galerie la traverse et change de couleur en la franchissant, comme un texte lu à travers une fenêtre mi-obscure. Il a fallu une trentaine de tests de contraste, à l'échelle réelle, pour que le mot reste lisible des deux côtés.",
        "Côté typographie, une serif contrastée pour les titres d'exposition et une grotesque discrète pour les informations. Côté fabrication, nous avons choisi la sérigraphie pour la grande affiche et la risographie pour les tirages d'appoint, afin de garder la même coupe d'une technique à l'autre. Aiko Tremblay-Sato a prêté ses négatifs pour les premiers essais d'encre : c'est son exposition, « Hors champ », qui a servi de modèle. Elle a aussi insisté pour qu'on garde les accidents d'impression : un léger décalage entre les deux passes fait désormais partie de la signature de la galerie.",
      ],
    },
    {
      type: 'gallery',
      id: 'l-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — essais de sérigraphie à l'atelier, 3:2", ratio: '3/2', caption: 'Essais de passes noir et blanc sur papier gris' },
        { placeholder: 'Photo — table de montage des affiches, 3:2', ratio: '3/2', caption: 'Table de montage — la coupe à 490 px, toujours' },
      ],
    },
    {
      type: 'posterSeries',
      id: 'l-affiches',
      section: { eyebrow: 'Affiches · 01', title: 'La série « Hors champ » — trois formats, une même coupe' },
      posters: [
        { visual: 'lisiere', label: 'Hors champ', format: '60 × 90 cm', technique: 'Sérigraphie deux passes' },
        { label: 'Zone grise', format: '50 × 70 cm', technique: 'Risographie, noir sur papier gris' },
        { label: 'Contre-jour', format: 'A3', technique: 'Offset, vernis sélectif' },
      ],
    },
    {
      type: 'quote',
      id: 'l-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "« Les affiches ne décorent pas le mur de la galerie : elles prolongent l'exposition dans la rue. »",
      author: 'Judith Lévesque',
      role: 'directrice, Galerie Lisière',
    },
    {
      type: 'figure',
      id: 'l-vernissage',
      placeholder: "Photo — vernissage de l'exposition Hors champ, 21:9",
      ratio: '21/9',
      caption: "Vernissage de « Hors champ » — l'affiche collée dans la vitrine, côté rue",
    },
    {
      type: 'text',
      id: 'l-res',
      title: 'Résultat',
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "Quatre expositions plus tard, le système tient. La galerie imprime ses affiches elle-même, en une journée, à partir de gabarits que j'ai préparés. Le nombre de visiteurs au vernissage a doublé entre la première et la quatrième exposition.",
        "Plusieurs affiches ont quitté les murs de la rue pour entrer dans des collections privées. Je n'ai jamais dessiné pour cela, mais c'est la meilleure preuve que la coupe fonctionne : on reconnaît la galerie avant d'avoir lu son nom.",
      ],
    },
  ],
};
