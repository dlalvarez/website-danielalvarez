import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, déclinaisons et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const lierre: CaseStudy = {
  slug: 'lierre',
  title: 'Coop Habitat Lierre',
  tagline: "Le logotype d'une coopérative d'habitation, pensé pour grimper.",
  taglineEm: 'grimper',
  visual: 'lierre',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Coop Habitat Lierre, Montréal',
    year: '2021',
    role: 'Identité visuelle, signalétique du bâtiment',
    disciplines: 'Identité visuelle · Logotype · Signalétique',
    // PLACEHOLDER
    team: "Comité d'identité de la coopérative (5) · Atelier Façade (ferronnerie)",
  },
  blocks: [
    {
      type: 'text',
      id: 'li-ctx',
      title: 'Contexte',
      paragraphs: [
        "La coopérative Lierre regroupe vingt-quatre ménages dans un immeuble de quatre étages du Plateau, repris collectivement après dix ans de démarches. Les résidents avaient tout fait eux-mêmes : les statuts, la rénovation, jusqu'au potager sur le toit. Il leur manquait une image qui dise ce qu'ils avaient construit ensemble.",
        "Le nom était déjà là, choisi en assemblée parce que le lierre recouvrait la façade arrière bien avant l'achat. Le comité d'identité, composé de cinq habitants dont une ancienne enseignante et un menuisier, souhaitait un logotype simple, fabricable à peu de frais, et que chaque habitant puisse reproduire sans formation.",
        "J'ai travaillé en atelier avec eux pendant trois soirées, autour d'une longue table de cuisine commune, avec des feuilles de papier et du fusain. Les meilleures idées sont venues des enfants, qui dessinaient la feuille sans se poser de questions. L'une d'elles a même dessiné la feuille d'un seul trait continu, ce qui est devenu la règle de construction du logotype.",
      ],
    },
    {
      type: 'text',
      id: 'li-def',
      title: 'Défi',
      paragraphs: [
        "Créer un logotype que vingt-quatre ménages s'approprient, qui se décline de la boîte aux lettres à l'enseigne du bâtiment, et qui reste lisible en une seule couleur, parce que la coopérative n'a ni budget d'impression ni service de communication.",
      ],
    },
    {
      type: 'text',
      id: 'li-pro',
      title: 'Processus',
      paragraphs: [
        "Nous avons éliminé d'emblée les représentations trop littérales : la feuille réaliste, la maison, la poignée de mains. Il fallait un signe plus simple, fabricable à la main. Je suis parti de la feuille de lierre vue de profil, réduite à une goutte pointue, puis à une courbe fermée sur elle-même : une forme qu'on peut tracer en un seul geste, au pinceau, au pochoir ou à la scie.",
        "Trois versions du logotype sont sorties de l'atelier : une principale, avec le nom, pour la façade et les documents ; une compacte, la feuille seule dans un cercle, pour les boîtes aux lettres et les réseaux ; une monochrome, noir sur blanc, pour les photocopies et les formulaires. Chaque version a une taille minimale et une règle d'usage écrites noir sur blanc dans un guide de quatre pages. Le comité l'a relu ligne par ligne, en rayant tout ce qui ressemblait à du jargon de graphiste.",
      ],
    },
    {
      type: 'gallery',
      id: 'li-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — atelier de dessin autour de la table commune, 3:2", ratio: '3/2', caption: 'Atelier du comité autour de la table commune' },
        { placeholder: 'Photo — essais de feuilles au fusain, 3:2', ratio: '3/2', caption: 'Essais de feuilles au fusain, dessinés par les enfants' },
      ],
    },
    {
      type: 'logoLockups',
      id: 'li-logos',
      section: { eyebrow: 'Identité · 01', title: 'Trois déclinaisons du logotype' },
      lockups: [
        { name: 'Version principale', usage: 'Façade, documents officiels, site. Vert lierre sur fond crème.', minSize: '28 mm' },
        { name: 'Version compacte', usage: 'Boîtes aux lettres, avatars, tampons. La feuille seule dans un cercle.', minSize: '12 mm' },
        { name: 'Version monochrome', usage: 'Photocopies, formulaires, fax. Noir sur blanc, sans aplat.', minSize: '24 mm' },
      ],
    },
    {
      type: 'quote',
      id: 'li-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "« Pour la première fois, on a un signe que tout le monde sait dessiner. Même mon fils de huit ans le fait au pochoir. »",
      author: 'Sylvie Gendron',
      role: "présidente, Coop Habitat Lierre",
    },
    {
      type: 'figure',
      id: 'li-facade',
      placeholder: 'Photo — enseigne de la coopérative sur la façade, 21:9',
      ratio: '21/9',
      caption: "L'enseigne en acier découpé, posée par les habitants un samedi de juin",
    },
    {
      type: 'text',
      id: 'li-res',
      title: 'Résultat',
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "L'identité a été déployée en un mois : enseigne, boîtes aux lettres, formulaires, carte de membre et page web, presque entièrement fabriqués par les habitants. Le coût total est resté sous les mille cinq cents dollars, ferronnerie comprise.",
        "Trois ans plus tard, d'autres coopératives du quartier ont demandé à utiliser le principe. La feuille est devenue une sorte de signe de ralliement : c'est la preuve qu'un logotype peut appartenir à ceux qui l'utilisent.",
      ],
    },
  ],
};
