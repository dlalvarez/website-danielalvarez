// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, déclinaisons et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const lierre: CaseStudy = {
  slug: 'lierre',
  title: 'Coop Habitat Lierre',
  tagline: "The logotype of a housing co-op, designed to climb.",
  taglineEm: "climb",
  visual: 'lierre',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Coop Habitat Lierre, Montréal',
    year: '2021',
    role: "Visual identity, building signage",
    disciplines: "Visual identity · Logotype · Signage",
    // PLACEHOLDER
    team: "Co-op identity committee (5) · Atelier Façade (ironwork)",
  },
  blocks: [
    {
      type: 'text',
      id: 'li-ctx',
      title: "Context",
      paragraphs: [
        "The Lierre co-op brings together twenty-four households in a four-storey building on the Plateau, taken over collectively after ten years of effort. The residents had done everything themselves: the by-laws, the renovation, even the rooftop vegetable garden. What they lacked was an image that says what they had built together.",
        "The name was already there, chosen in assembly because ivy had covered the back façade long before the purchase. The identity committee, made up of five residents including a former teacher and a carpenter, wanted a simple logotype, cheap to make, that every resident could reproduce without training.",
        "I worked in workshop with them for three evenings, around a long shared kitchen table, with sheets of paper and charcoal. The best ideas came from the children, who drew the leaf without asking themselves questions. One of them even drew the leaf in a single continuous stroke, which became the logotype’s construction rule.",
      ],
    },
    {
      type: 'text',
      id: 'li-def',
      title: "Challenge",
      paragraphs: [
        "Create a logotype that twenty-four households make their own, that works from the mailbox to the building sign, and that stays legible in a single colour, because the co-op has neither a printing budget nor a communications department.",
      ],
    },
    {
      type: 'text',
      id: 'li-pro',
      title: "Process",
      paragraphs: [
        "We immediately ruled out representations that were too literal: the realistic leaf, the house, the handshake. We needed a simpler sign, makeable by hand. I started from the ivy leaf seen in profile, reduced to a pointed drop, then to a curve closed on itself: a shape you can trace in a single gesture, with a brush, a stencil or a saw.",
        "Three versions of the logotype came out of the workshop: a main one, with the name, for the façade and documents; a compact one, the leaf alone in a circle, for mailboxes and social media; and a monochrome one, black on white, for photocopies and forms. Each version has a minimum size and a usage rule written in black and white in a four-page guide. The committee reread it line by line, striking out anything that sounded like designer jargon.",
      ],
    },
    {
      type: 'gallery',
      id: 'li-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — drawing workshop around the shared table, 3:2", ratio: '3/2', caption: "Committee workshop around the shared table" },
        { placeholder: "Photo — charcoal leaf tests, 3:2", ratio: '3/2', caption: "Charcoal leaf tests, drawn by the children" },
      ],
    },
    {
      type: 'logoLockups',
      id: 'li-logos',
      section: { eyebrow: "Identity · 01", title: "Three versions of the logotype" },
      lockups: [
        { name: "Main version", usage: "Façade, official documents, website. Ivy green on cream.", minSize: '28 mm' },
        { name: "Compact version", usage: "Mailboxes, avatars, stamps. The leaf alone in a circle.", minSize: '12 mm' },
        { name: "Monochrome version", usage: "Photocopies, forms, fax. Black on white, no solid fills.", minSize: '24 mm' },
      ],
    },
    {
      type: 'quote',
      id: 'li-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "“For the first time, we have a sign that everyone knows how to draw. Even my eight-year-old does it with a stencil.”",
      author: 'Sylvie Gendron',
      role: "president, Coop Habitat Lierre",
    },
    {
      type: 'figure',
      id: 'li-facade',
      placeholder: "Photo — the co-op sign on the façade, 21:9",
      ratio: '21/9',
      caption: "The cut-steel sign, put up by the residents on a Saturday in June",
    },
    {
      type: 'text',
      id: 'li-res',
      title: "Result",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "The identity was rolled out in a month: sign, mailboxes, forms, membership card and web page, almost entirely made by the residents. The total cost stayed under fifteen hundred dollars, ironwork included.",
        "Three years later, other co-ops in the neighbourhood asked to use the principle. The leaf became a kind of rallying sign: proof that a logotype can belong to those who use it.",
      ],
    },
  ],
};
