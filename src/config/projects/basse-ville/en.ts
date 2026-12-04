// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, titres, auteurs et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const basseVille: CaseStudy = {
  slug: 'basse-ville',
  title: 'Éditions Basse-Ville',
  tagline: "A book collection where each genre takes its own colour.",
  taglineEm: "colour",
  visual: 'basseville',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Éditions Basse-Ville, Québec',
    year: '2023',
    role: "Art direction, collection design",
    disciplines: "Publishing · Graphic design · Typography",
    // PLACEHOLDER
    team: "Editorial team (3) · Imprimerie Saint-Roch (printing)",
  },
  blocks: [
    {
      type: 'text',
      id: 'b-ctx',
      title: "Context",
      paragraphs: [
        "Éditions Basse-Ville publish a dozen titles a year from a small bookshop in the Saint-Roch district. Novels, poetry, essays: until now every book had its own cover, drawn one at a time by a different illustrator. The catalogue was rich, but on a bookshop table nothing said they belonged to the same house.",
        "The publishers were preparing the launch of a new collection, Rive, devoted to contemporary voices from Québec. It was the chance to rethink the whole: a system strong enough for the house to be recognised from afar, flexible enough that the novel does not look like the poetry collection.",
        "I spent a week at the bookshop, watching how people pick up a book: they read the spine, turn the volume over, look for the author’s name before the publisher’s. From that I drew the first rules of the system. These half-second gestures decided the order of the elements on the cover, long before colour or typography.",
      ],
    },
    {
      type: 'text',
      id: 'b-def',
      title: "Challenge",
      paragraphs: [
        "Design a collection that stays consistent across twelve titles a year, without ever repeating itself, on a small printing budget: two colours maximum per cover, a single paper, no commissioned illustration.",
      ],
    },
    {
      type: 'text',
      id: 'b-pro',
      title: "Process",
      paragraphs: [
        "I drew the grid first, before any colour: a fixed margin of sixteen pixels at mock-up scale, a mark in the top left, the title anchored in the lower third, a rule, then the author and the genre. Everything sits in the same place from one book to the next. The background colour makes the difference: a forest green for the novel, a terracotta for poetry, an almost pure black for the essay.",
        "The typography pairs a reading serif for titles, roman or italic depending on the genre, with a narrow grotesque for names. We printed about twenty proofs before settling the three starting colours, testing each on the final paper and under the light of a shop window. A cover that holds up under the neon of a neighbourhood shop also holds up on a phone screen, which helped us with the digital version of the catalogue.",
      ],
    },
    {
      type: 'gallery',
      id: 'b-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — colour proofs on final paper, 3:2", ratio: '3/2', caption: "Colour proofs on the collection’s paper" },
        { placeholder: "Photo — cover grid on a worktable, 3:2", ratio: '3/2', caption: "The shared grid, pencil marks" },
      ],
    },
    {
      type: 'coverSystem',
      id: 'b-couvertures',
      section: { eyebrow: "Collection · 01", title: "Rive — three covers, one shared grid" },
      covers: [
        { genre: "Novel", title: "The Patience of Rivers", author: "Mireille Gagnon-Ouellet", color: '#2F4A3A' },
        { genre: "Poetry", title: "Inventory of Windows", author: "Jonas Pelletier", color: '#B4532A' },
        { genre: "Essay", title: "What Remains of Winter", author: "Nour Haddad", color: '#1E1E1E' },
      ],
    },
    {
      type: 'quote',
      id: 'b-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "“On the table, the three books recognise each other without anyone reading the name of the house. That is exactly what we were after.”",
      author: 'Étienne Beaulieu',
      role: "publisher, Éditions Basse-Ville",
    },
    {
      type: 'gallery',
      id: 'b-applications',
      columns: 3,
      label: "Collection in use",
      items: [
        { placeholder: "Photo — bookshop table, 4:5", ratio: '4/5', caption: "Bookshop table, Rive launch" },
        { placeholder: "Photo — spines on a library shelf, 4:5", ratio: '4/5', caption: "The spines, three colours on the shelf" },
        { placeholder: "Photo — shop-window poster, 4:5", ratio: '4/5', caption: "Shop-window poster, same grid" },
      ],
    },
    {
      type: 'text',
      id: 'b-res',
      title: "Result",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "Rive now has six titles, all built on the same grid. Booksellers say they shelve the collection as a single block, by colour, which was the intended effect. First-half sales exceeded those of the previous collection by half.",
        "The editorial team prepares new covers itself from a template and an eight-page guide. I am no longer in the loop, and it is the best result I could hope for from a system.",
      ],
    },
  ],
};
