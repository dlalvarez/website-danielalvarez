import type { CaseStudy } from '../../../types';

export const ombelle: CaseStudy = {
  slug: 'ombelle',
  title: 'Brûlerie Ombelle',
  tagline: 'Une identité de quartier pour un torréfacteur qui voyage.',
  taglineEm: 'voyage',
  visual: 'ombelle',
  heroSplit: 8,
  facts: {
    client: 'Brûlerie Ombelle, Montréal',
    year: '2025',
    role: 'Direction de création, design',
    disciplines: 'Identité visuelle · Packaging · Signalétique',
    team: 'Inès Paradis (photo) · Marc-Olivier Têtu (rédaction)',
  },
  blocks: [
    {
      type: 'text',
      id: 'ctx',
      title: 'Contexte',
      paragraphs: [
        "Fondée en 2006 dans la Petite-Patrie, la Brûlerie Ombelle torréfie chaque semaine une douzaine d'origines. Vingt ans plus tard, elle ouvre un deuxième café et lance la vente en ligne — avec une image restée artisanale, dessinée à la main sur un coin de comptoir.",
        "L'équipe voulait grandir sans perdre ce qui fait revenir ses habitués : la chaleur, le geste, la conversation.",
      ],
    },
    {
      type: 'figure',
      id: 'photo-comptoir',
      placeholder: 'Photo — le comptoir de torréfaction au petit matin, 21:9',
      ratio: '21/9',
    },
    {
      type: 'text',
      id: 'def',
      title: 'Défi',
      paragraphs: [
        "Créer un système assez simple pour être appliqué par une équipe de baristas, assez riche pour distinguer douze origines par saison, et assez solide pour passer d'un sachet de 340 g à une enseigne de façade.",
      ],
    },
    {
      type: 'text',
      id: 'pro',
      title: 'Processus',
      paragraphs: [
        "Trois semaines d'immersion — torréfactions, inventaires, discussions avec les clients — ont fait émerger une image : l'ombelle, cette fleur faite de rayons qui partent d'un même point, comme les origines qui convergent vers la brûlerie.",
        "Le symbole a été construit sur une grille de sept rayons, simplifiée à quatre pour les petites tailles. La typographie associe une capitale espacée pour la marque et une serif pour raconter chaque origine.",
      ],
    },
    {
      type: 'gallery',
      id: 'pro-galerie',
      columns: 3,
      joinPrev: 56,
      label: 'Galerie du processus',
      items: [
        { placeholder: 'Photo — esquisses au crayon, 1:1', ratio: '1/1', caption: 'Premières esquisses — 40 variantes de rayons', href: '/galerie', alt: 'esquisses du symbole' },
        { visual: 'ombelle-grille', ratio: '1/1', caption: 'Grille de construction — 7 rayons à 20°', href: '/galerie', alt: 'grille de construction' },
        { placeholder: "Photo — tests d'impression kraft, 1:1", ratio: '1/1', caption: "Tests sur papier kraft et encre à base d'eau", href: '/galerie', alt: "tests d'impression" },
      ],
    },
    { type: 'logo', id: 'sys', section: { eyebrow: 'Identité · 01', title: 'Système de logo, sur fond clair et sombre' } },
    { type: 'palette', id: 'pal', section: { eyebrow: 'Identité · 02', title: 'Palette — cinq couleurs, du grain à la tasse' } },
    { type: 'specimen', id: 'typ', section: { eyebrow: 'Identité · 03', title: 'Spécimen typographique' } },
    {
      type: 'quote',
      id: 'citation',
      size: 'lg',
      text: "« On a l'impression que la marque a toujours existé. Nos clients nous disent qu'on n'a pas changé — juste qu'on est enfin lisibles. »",
      author: 'Hélène Marchand-Roy',
      role: 'directrice générale, Brûlerie Ombelle',
    },
    {
      type: 'gallery',
      id: 'packaging',
      columns: 2,
      label: 'Packaging',
      items: [
        { visual: 'ombelle', ratio: '4/5', caption: 'Sachets 340 g et 1 kg — une couleur de fond par gamme' },
        { placeholder: 'Photo — étagère en boutique, 4:5', ratio: '4/5', caption: 'Mur de sachets en boutique, rue Beaubien' },
      ],
    },
    { type: 'applications', id: 'app', section: { eyebrow: 'Identité · 04', title: 'Applications' } },
    {
      type: 'video',
      id: 'video',
      placeholder: 'Vidéo — une journée à la torréfaction, 16:9',
      ratio: '16/9',
      background: '#E2D4BE',
      playLabel: 'Lire la vidéo (0:48, sous-titres FR/EN)',
      caption: '0:48 · sous-titres FR / EN · lecture uniquement au clic, sans son par défaut',
    },
    {
      type: 'text',
      id: 'res',
      title: 'Résultat',
      paragraphs: [
        "L'identité a été déployée en six semaines sur 14 références de café, les deux boutiques et la boutique en ligne. L'équipe applique elle-même le système grâce à un guide de 32 pages et des gabarits d'étiquettes.",
        'Le projet a reçu le Prix Grand Nord du design graphique 2025, catégorie Identité visuelle.',
      ],
      link: { href: '/distinctions', label: 'Voir les distinctions →' },
    },
  ],
};
