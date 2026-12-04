// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

export const veriane: CaseStudy = {
  slug: 'veriane',
  title: 'Vériane',
  metaTitle: "Vériane — cas d'étude UX/UI",
  tagline: "Making energy consumption readable for 40,000 Québec households.",
  taglineEm: "readable",
  visual: 'veriane',
  heroSplit: 7,
  facts: {
    client: 'Vériane, Montréal',
    year: '2025',
    role: "Identity and product design",
    disciplines: "Visual identity · UX/UI · Design system",
    team: "Vériane product team (4) · Clara Nguyen (research)",
  },
  blocks: [
    {
      type: 'text',
      id: 'v-ctx',
      title: "Context",
      paragraphs: [
        "Vériane helps households understand their electricity bill. Its app existed, but looked like a spreadsheet: hourly readings, rates, red alerts. Users installed it, then forgot it.",
      ],
    },
    {
      type: 'text',
      id: 'v-def',
      title: "Challenge",
      paragraphs: [
        "Move from a measuring tool to an everyday companion, without talking down or guilt-tripping. And create at the same time a brand calm enough to talk about money and energy.",
      ],
    },
    {
      type: 'text',
      id: 'v-pro',
      title: "Process",
      paragraphs: [
        "Twelve home interviews, a co-design workshop with the customer-service team, then three cycles of prototypes tested with 40 pilot households.",
        "One decision changed everything: show first what was <em>saved</em>, and only then what was consumed.",
      ],
    },
    {
      type: 'gallery',
      id: 'v-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — co-design workshop, 3:2", ratio: '3/2', caption: "Workshop with customer service — mapping the calls" },
        { placeholder: "Photo — in-home test, hands on phone, 3:2", ratio: '3/2', caption: "In-home tests, third cycle" },
      ],
    },
    { type: 'beforeAfter', id: 'v-ap', section: { eyebrow: "UX/UI · 01", title: "Before / after — the dashboard" } },
    { type: 'prototype', id: 'v-proto', section: { eyebrow: "UX/UI · 02", title: "Prototype — the first-month journey" } },
    {
      type: 'figure',
      id: 'v-identite',
      visual: 'veriane',
      ratio: '21/9',
      caption: "Vériane identity — logotype, Night / Mint / Sand palette and home screen",
    },
    {
      type: 'text',
      id: 'v-res',
      title: "Result",
      paragraphs: [
        "Launched in March 2025, the new app was adopted by all customers within four months. The design system — 64 documented components — is now maintained by the product team.",
      ],
    },
    { type: 'metrics', id: 'v-metrics', joinPrev: 56 },
    {
      type: 'quote',
      id: 'v-citation',
      size: 'md',
      joinPrev: 96,
      text: "“A rare partner: rigorous about the system, generous with ideas.”",
      author: 'Sami Bouchard',
      role: "co-founder, Vériane",
    },
  ],
};
