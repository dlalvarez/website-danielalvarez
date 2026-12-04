// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const lisiere: CaseStudy = {
  slug: 'lisiere',
  title: 'Galerie Lisière',
  tagline: "An identity that lives on the border between black and white.",
  taglineEm: "border",
  visual: 'lisiere',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Galerie Lisière, Montréal',
    year: '2024',
    role: "Art direction, graphic design",
    disciplines: "Visual identity · Posters · Publishing",
    // PLACEHOLDER
    team: "Atelier Sérigraf (printing) · Aiko Tremblay-Sato (guest artist)",
  },
  blocks: [
    {
      type: 'text',
      id: 'l-ctx',
      title: "Context",
      paragraphs: [
        "Galerie Lisière moved into a former warehouse in Mile-Ex, between a carpentry workshop and a railway line. Its director wanted a contemporary art space that looks neither like a white cube nor like a decorated loft: a place you walk into without having been invited.",
        "When I met her, the gallery already had a name, four exhibitions scheduled and no image at all. Everything remained to be drawn, with a tight printing budget and one accepted constraint: each exhibition would have its own poster, produced in a small run, without ever losing the family resemblance of the house.",
        "My first visit decided what followed. A line of light crossed the floor at noon, cutting the main room in two: one side in shadow, the other in sun. That was already the name of the place. The rest of the project was only the attempt to give it a printable form, on paper.",
      ],
    },
    {
      type: 'text',
      id: 'l-def',
      title: "Challenge",
      paragraphs: [
        "Design a system strict enough for four very different exhibitions to recognise each other at a glance, and open enough to let each artist breathe. All in two colours, because the gallery prints its own posters at the neighbouring workshop.",
      ],
    },
    {
      type: 'text',
      id: 'l-pro',
      title: "Process",
      paragraphs: [
        "I started with the line: a horizontal cut that divides every poster into two fields, one black, the other white. The gallery’s name crosses it and changes colour as it crosses, like text read through a half-darkened window. It took about thirty contrast tests, at real scale, for the word to stay legible on both sides.",
        "For typography, a high-contrast serif for exhibition titles and a discreet grotesque for the information. For production, we chose screen printing for the large poster and risography for the extra runs, to keep the same cut from one technique to the next. Aiko Tremblay-Sato lent her negatives for the first ink tests: her exhibition, “Hors champ”, served as the model. She also insisted that we keep the printing accidents: a slight offset between the two passes is now part of the gallery’s signature.",
      ],
    },
    {
      type: 'gallery',
      id: 'l-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — screen-printing tests at the workshop, 3:2", ratio: '3/2', caption: "Black and white pass tests on grey paper" },
        { placeholder: "Photo — poster layout table, 3:2", ratio: '3/2', caption: "Layout table — the cut at 490 px, always" },
      ],
    },
    {
      type: 'posterSeries',
      id: 'l-affiches',
      section: { eyebrow: "Posters · 01", title: "The “Hors champ” series — three formats, one cut" },
      posters: [
        { visual: 'lisiere', label: "Hors champ", format: "60 × 90 cm", technique: "Two-pass screen print" },
        { label: "Grey zone", format: "50 × 70 cm", technique: "Risograph, black on grey paper" },
        { label: "Backlight", format: "A3", technique: "Offset, spot varnish" },
      ],
    },
    {
      type: 'quote',
      id: 'l-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "“The posters don’t decorate the gallery wall: they extend the exhibition into the street.”",
      author: 'Judith Lévesque',
      role: "director, Galerie Lisière",
    },
    {
      type: 'figure',
      id: 'l-vernissage',
      placeholder: "Photo — opening of the Hors champ exhibition, 21:9",
      ratio: '21/9',
      caption: "Opening of “Hors champ” — the poster pasted in the window, street side",
    },
    {
      type: 'text',
      id: 'l-res',
      title: "Result",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "Four exhibitions later, the system holds. The gallery prints its posters itself, in a day, from templates I prepared. Attendance at the opening doubled between the first and the fourth exhibition.",
        "Several posters have left the street walls to enter private collections. I never designed for that, but it is the best proof that the cut works: you recognise the gallery before having read its name.",
      ],
    },
  ],
};
