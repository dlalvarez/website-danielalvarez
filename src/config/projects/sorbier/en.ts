// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, produits et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const sorbier: CaseStudy = {
  slug: 'sorbier',
  title: 'Maison Sorbier',
  tagline: "A skincare range whose only ornament is a berry.",
  taglineEm: "berry",
  visual: 'sorbier',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Maison Sorbier, Saguenay',
    year: '2025',
    role: "Creative direction, packaging",
    disciplines: "Visual identity · Packaging · Labels",
    // PLACEHOLDER
    team: "Atelier Verrerie du Nord (bottling) · Camille Dufour (formulation)",
  },
  blocks: [
    {
      type: 'text',
      id: 's-ctx',
      title: "Context",
      paragraphs: [
        "Maison Sorbier makes skincare from plants picked around Lac Saint-Jean: rowan, oat, wild chamomile. The products had existed for five years and sold well at the Chicoutimi market, in reclaimed containers and labels printed at home.",
        "The founder was preparing her move into independent shops and online. She knew what she did not want: a “natural” pack full of leaves and green, the same as her competitors. She wanted something more restrained, more precise, that looks like her laboratory rather than a postcard.",
        "I went up to the Saguenay to spend a day in the workshop. Between two macerations, I mostly looked at one thing: the rowan berry, that small red dot hanging on the branch, the only vivid element in a landscape of firs and snow. It became the starting point of all the work, even before the choice of containers.",
      ],
    },
    {
      type: 'text',
      id: 's-def',
      title: "Challenge",
      paragraphs: [
        "Build an identity recognisable at the scale of a thirty-millilitre bottle, across three container formats, with a single ornament and a limited glassware budget: standard pieces, no custom shapes.",
      ],
    },
    {
      type: 'text',
      id: 's-pro',
      title: "Process",
      paragraphs: [
        "The drawing of the berry came last. I started with the structure: a label reduced to the strict minimum, the name of the house in spaced letters, the product name in serif, a line for the size. Then I looked for the ornament that could replace any illustration. About ten berry variants, from realistic silhouette to a simple dot, up to the chosen version: a red circle set on a short stem.",
        "For the containers, we chose three catalogue pieces in amber glass and stoneware, for the bottle, the jar and the tube. The same label adapts to each simply by changing scale. The red of the berry is the only vivid tone in the whole range, which gives it a real presence on the shelf. The white of the label lets the amber glass breathe, and the black of the caps gives the range a laboratory restraint rather than a country-shop feel.",
      ],
    },
    {
      type: 'gallery',
      id: 's-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — berry variants on paper, 3:2", ratio: '3/2', caption: "Ten variants of the berry, from realism to a simple dot" },
        { placeholder: "Photo — the maceration workshop, 3:2", ratio: '3/2', caption: "The Chicoutimi workshop, maceration jars" },
      ],
    },
    {
      type: 'rangeLineup',
      id: 's-gamme',
      section: { eyebrow: "Range · 01", title: "Four pieces, a single ornament" },
      pieces: [
        { name: "Face serum", format: "30 ml bottle", note: "Amber glass, black pipette. Red berry on the body." },
        { name: "Day cream", format: "50 ml jar", note: "White stoneware, black lid. Berry centred on the front." },
        { name: "Hand cream — rowan & oat", format: "75 ml tube", note: "Crimped aluminium, vertical label." },
        { name: "Body oil", format: "100 ml bottle", note: "Same bottle, wooden dosing cap." },
      ],
    },
    {
      type: 'quote',
      id: 's-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "“A customer told me she keeps the empty jar on her dresser. It is the best proof that the packaging works.”",
      author: 'Anne-Sophie Tremblay',
      role: "founder, Maison Sorbier",
    },
    {
      type: 'figure',
      id: 's-rayon',
      placeholder: "Photo — the range on a shop shelf, 21:9",
      ratio: '21/9',
      caption: "The range in an independent shop, Québec City — the red of the berry on the shelf",
    },
    {
      type: 'text',
      id: 's-res',
      title: "Result",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "In one year, the range went from two points of sale to twenty-two independent shops, and the online shop now accounts for half of sales. Orders have tripled, without changing the containers.",
        "The house reused the identity for two additional products without consulting me: a lip balm and a candle. It is the sign that the system has entered the workshop’s habits, and it is what I wished for.",
      ],
    },
  ],
};
