import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, produits et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const sorbier: CaseStudy = {
  slug: 'sorbier',
  title: 'Maison Sorbier',
  tagline: 'Une gamme de soins dont le seul ornement est une baie.',
  taglineEm: 'baie',
  visual: 'sorbier',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Maison Sorbier, Saguenay',
    year: '2025',
    role: 'Direction de création, packaging',
    disciplines: 'Identité visuelle · Packaging · Étiquettes',
    // PLACEHOLDER
    team: 'Atelier Verrerie du Nord (flaconnage) · Camille Dufour (formulation)',
  },
  blocks: [
    {
      type: 'text',
      id: 's-ctx',
      title: 'Contexte',
      paragraphs: [
        "Maison Sorbier fabrique des soins de la peau à partir de plantes cueillies autour du lac Saint-Jean : sorbier, avoine, camomille sauvage. Les produits existaient depuis cinq ans et se vendaient bien au marché de Chicoutimi, dans des contenants récupérés et des étiquettes imprimées à la maison.",
        "La fondatrice préparait son passage en boutiques indépendantes et en ligne. Elle savait ce qu'elle ne voulait pas : un emballage « nature » plein de feuilles et de vert, les mêmes que ses concurrentes. Elle voulait quelque chose de plus sobre, de plus précis, qui ressemble à son laboratoire plutôt qu'à une carte postale.",
        "Je suis monté au Saguenay pour passer une journée dans l'atelier. Entre deux macérations, j'ai surtout regardé une chose : la baie de sorbier, ce petit point rouge accroché à la branche, seul élément vif dans un paysage de sapins et de neige. Elle est devenue le point de départ de tout le travail, avant même le choix des contenants.",
      ],
    },
    {
      type: 'text',
      id: 's-def',
      title: 'Défi',
      paragraphs: [
        "Construire une identité reconnaissable à l'échelle d'un flacon de trente millilitres, sur trois formats de contenant, avec un seul ornement et un budget de verrerie limité : des pièces standard, aucune forme sur mesure.",
      ],
    },
    {
      type: 'text',
      id: 's-pro',
      title: 'Processus',
      paragraphs: [
        "Le dessin de la baie est venu en dernier. J'ai commencé par la structure : une étiquette réduite au strict nécessaire, le nom de la maison tracé en lettres espacées, le nom du produit en serif, une ligne pour le format. Puis j'ai cherché l'ornement qui pourrait remplacer toute illustration. Une dizaine de variantes de baies, de la silhouette réaliste au simple point, jusqu'à la version retenue : un cercle rouge posé sur une courte tige.",
        "Pour les contenants, nous avons choisi trois pièces de catalogue en verre ambré et en grès, pour le flacon, le pot et le tube. La même étiquette s'adapte à chacun en changeant simplement d'échelle. Le rouge de la baie est le seul ton vif de toute la gamme, ce qui lui donne une vraie présence en rayon. Le blanc de l'étiquette laisse respirer le verre ambré, et le noir des bouchons donne à la gamme une sobriété de laboratoire plutôt que de boutique de campagne.",
      ],
    },
    {
      type: 'gallery',
      id: 's-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — variantes de la baie sur papier, 3:2", ratio: '3/2', caption: 'Dix variantes de la baie, du réalisme au simple point' },
        { placeholder: "Photo — l'atelier de macération, 3:2", ratio: '3/2', caption: "L'atelier de Chicoutimi, bocaux de macération" },
      ],
    },
    {
      type: 'rangeLineup',
      id: 's-gamme',
      section: { eyebrow: 'Gamme · 01', title: 'Quatre pièces, un seul ornement' },
      pieces: [
        { name: 'Sérum visage', format: 'Flacon 30 ml', note: 'Verre ambré, pipette noire. Baie rouge sur le corps.' },
        { name: 'Crème de jour', format: 'Pot 50 ml', note: 'Grès blanc, couvercle noir. Baie centrée sur la façade.' },
        { name: 'Crème mains — sorbe & avoine', format: 'Tube 75 ml', note: 'Aluminium pincé, étiquette verticale.' },
        { name: 'Huile corps', format: 'Flacon 100 ml', note: 'Même bouteille, bouchon doseur en bois.' },
      ],
    },
    {
      type: 'quote',
      id: 's-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "« Une cliente m'a dit qu'elle gardait le pot vide sur sa commode. C'est la meilleure preuve que l'emballage est réussi. »",
      author: 'Anne-Sophie Tremblay',
      role: 'fondatrice, Maison Sorbier',
    },
    {
      type: 'figure',
      id: 's-rayon',
      placeholder: 'Photo — la gamme sur une étagère en boutique, 21:9',
      ratio: '21/9',
      caption: 'La gamme en boutique indépendante, Québec — le rouge de la baie en rayon',
    },
    {
      type: 'text',
      id: 's-res',
      title: 'Résultat',
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "En un an, la gamme est passée de deux points de vente à vingt-deux boutiques indépendantes, et la boutique en ligne représente aujourd'hui la moitié des ventes. Les commandes ont triplé, sans changer les contenants.",
        "La maison a repris l'identité pour deux produits supplémentaires sans me consulter : un baume pour les lèvres et une bougie. C'est le signe que le système est entré dans les habitudes de l'atelier, et c'est ce que je souhaitais.",
      ],
    },
  ],
};
