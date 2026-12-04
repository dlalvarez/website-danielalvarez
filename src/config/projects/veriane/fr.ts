import type { CaseStudy } from '../../../types';

export const veriane: CaseStudy = {
  slug: 'veriane',
  title: 'Vériane',
  metaTitle: "Vériane — cas d'étude UX/UI",
  tagline: "Rendre la consommation d'énergie lisible pour 40 000 foyers québécois.",
  taglineEm: 'lisible',
  visual: 'veriane',
  heroSplit: 7,
  facts: {
    client: 'Vériane, Montréal',
    year: '2025',
    role: 'Identité et design produit',
    disciplines: 'Identité visuelle · UX/UI · Design system',
    team: 'Équipe produit Vériane (4) · Clara Nguyen (recherche)',
  },
  blocks: [
    {
      type: 'text',
      id: 'v-ctx',
      title: 'Contexte',
      paragraphs: [
        "Vériane aide les foyers à comprendre leur facture d'électricité. Son application existait, mais ressemblait à un tableur : relevés horaires, tarifs, alertes rouges. Les utilisateurs l'installaient, puis l'oubliaient.",
      ],
    },
    {
      type: 'text',
      id: 'v-def',
      title: 'Défi',
      paragraphs: [
        "Passer d'un outil de mesure à un compagnon du quotidien, sans infantiliser ni culpabiliser. Et créer en même temps une marque assez calme pour parler d'argent et d'énergie.",
      ],
    },
    {
      type: 'text',
      id: 'v-pro',
      title: 'Processus',
      paragraphs: [
        'Douze entretiens à domicile, un atelier de co-conception avec l\'équipe du service client, puis trois cycles de prototypes testés auprès de 40 foyers pilotes.',
        'Une décision a tout changé : afficher d\'abord ce qui a été <em>économisé</em>, et seulement ensuite ce qui a été consommé.',
      ],
    },
    {
      type: 'gallery',
      id: 'v-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: 'Photo — atelier de co-conception, 3:2', ratio: '3/2', caption: 'Atelier avec le service client — cartographie des appels' },
        { placeholder: 'Photo — test en foyer, mains sur téléphone, 3:2', ratio: '3/2', caption: 'Tests en foyer, troisième cycle' },
      ],
    },
    { type: 'beforeAfter', id: 'v-ap', section: { eyebrow: 'UX/UI · 01', title: 'Avant / après — le tableau de bord' } },
    { type: 'prototype', id: 'v-proto', section: { eyebrow: 'UX/UI · 02', title: 'Prototype — parcours du premier mois' } },
    {
      type: 'figure',
      id: 'v-identite',
      visual: 'veriane',
      ratio: '21/9',
      caption: "Identité Vériane — logotype, palette Nuit / Menthe / Sable et écran d'accueil",
    },
    {
      type: 'text',
      id: 'v-res',
      title: 'Résultat',
      paragraphs: [
        'Lancée en mars 2025, la nouvelle application a été adoptée par l\'ensemble des clients en quatre mois. Le design system — 64 composants documentés — est désormais maintenu par l\'équipe produit.',
      ],
    },
    { type: 'metrics', id: 'v-metrics', joinPrev: 56 },
    {
      type: 'quote',
      id: 'v-citation',
      size: 'md',
      joinPrev: 96,
      text: '« Un interlocuteur rare : rigoureux sur le système, généreux sur les idées. »',
      author: 'Sami Bouchard',
      role: 'cofondateur, Vériane',
    },
  ],
};
