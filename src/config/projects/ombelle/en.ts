// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

export const ombelle: CaseStudy = {
  slug: 'ombelle',
  title: 'Brûlerie Ombelle',
  tagline: "A neighbourhood identity for a roaster who travels.",
  taglineEm: "travels",
  visual: 'ombelle',
  heroSplit: 8,
  facts: {
    client: 'Brûlerie Ombelle, Montréal',
    year: '2025',
    role: "Creative direction, design",
    disciplines: "Visual identity · Packaging · Signage",
    team: "Inès Paradis (photo) · Marc-Olivier Têtu (copywriting)",
  },
  blocks: [
    {
      type: 'text',
      id: 'ctx',
      title: "Context",
      paragraphs: [
        "Founded in 2006 in Petite-Patrie, Brûlerie Ombelle roasts a dozen origins every week. Twenty years later, it is opening a second café and launching online sales — with an image that has stayed artisanal, drawn by hand on the corner of a counter.",
        "The team wanted to grow without losing what keeps its regulars coming back: the warmth, the gesture, the conversation.",
      ],
    },
    {
      type: 'figure',
      id: 'photo-comptoir',
      placeholder: "Photo — the roasting counter at early morning, 21:9",
      ratio: '21/9',
    },
    {
      type: 'text',
      id: 'def',
      title: "Challenge",
      paragraphs: [
        "Create a system simple enough for a team of baristas to apply, rich enough to tell twelve origins apart each season, and solid enough to go from a 340 g bag to a shopfront sign.",
      ],
    },
    {
      type: 'text',
      id: 'pro',
      title: "Process",
      paragraphs: [
        "Three weeks of immersion — roasts, inventories, conversations with customers — brought out an image: the umbel, that flower made of rays leaving a single point, like the origins converging on the roastery.",
        "The symbol was built on a grid of seven rays, simplified to four for small sizes. The typography pairs a spaced capital for the brand with a serif to tell the story of each origin.",
      ],
    },
    {
      type: 'gallery',
      id: 'pro-galerie',
      columns: 3,
      joinPrev: 56,
      label: "Process gallery",
      items: [
        { placeholder: "Photo — pencil sketches, 1:1", ratio: '1/1', caption: "First sketches — 40 ray variations", href: '/galerie', alt: "sketches of the symbol" },
        { visual: 'ombelle-grille', ratio: '1/1', caption: "Construction grid — 7 rays at 20°", href: '/galerie', alt: "construction grid" },
        { placeholder: "Photo — kraft print tests, 1:1", ratio: '1/1', caption: "Tests on kraft paper and water-based ink", href: '/galerie', alt: "print tests" },
      ],
    },
    { type: 'logo', id: 'sys', section: { eyebrow: "Identity · 01", title: "Logo system, on light and dark backgrounds" } },
    { type: 'palette', id: 'pal', section: { eyebrow: "Identity · 02", title: "Palette — five colours, from bean to cup" } },
    { type: 'specimen', id: 'typ', section: { eyebrow: "Identity · 03", title: "Type specimen" } },
    {
      type: 'quote',
      id: 'citation',
      size: 'lg',
      text: "“It feels like the brand has always existed. Our customers tell us we haven’t changed — just that we are finally legible.”",
      author: 'Hélène Marchand-Roy',
      role: "managing director, Brûlerie Ombelle",
    },
    {
      type: 'gallery',
      id: 'packaging',
      columns: 2,
      label: "Packaging",
      items: [
        { visual: 'ombelle', ratio: '4/5', caption: "340 g and 1 kg bags — one background colour per range" },
        { placeholder: "Photo — shop shelf, 4:5", ratio: '4/5', caption: "Wall of bags in the shop, rue Beaubien" },
      ],
    },
    { type: 'applications', id: 'app', section: { eyebrow: "Identity · 04", title: "Applications" } },
    {
      type: 'video',
      id: 'video',
      placeholder: "Video — a day at the roastery, 16:9",
      ratio: '16/9',
      background: '#E2D4BE',
      playLabel: "Play the video (0:48, FR/EN subtitles)",
      caption: "0:48 · FR / EN subtitles · plays only on click, muted by default",
    },
    {
      type: 'text',
      id: 'res',
      title: "Result",
      paragraphs: [
        "The identity was rolled out in six weeks across 14 coffee references, both shops and the online store. The team applies the system itself thanks to a 32-page guide and label templates.",
        "The project received the 2025 Grand Nord Graphic Design Prize, Visual Identity category.",
      ],
      link: { href: '/distinctions', label: "See the awards →" },
    },
  ],
};
