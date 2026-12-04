// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, programme et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const nuitOblique: CaseStudy = {
  slug: 'nuit-oblique',
  title: 'Nuit Oblique',
  tagline: "A digital arts festival where everything leans fourteen degrees.",
  taglineEm: "leans",
  visual: 'nuit',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Festival Nuit Oblique, Montréal',
    year: '2024',
    role: "Art direction, graphic design",
    disciplines: "Art direction · Poster · Signage · Motion",
    // PLACEHOLDER
    team: "Festival team (6) · Louis-Philippe Roy (motion)",
  },
  blocks: [
    {
      type: 'text',
      id: 'n-ctx',
      title: "Context",
      paragraphs: [
        "Every autumn, Nuit Oblique brings together digital artists, musicians and light architects for four nights, in eleven places across the city: a hangar, a schoolyard, a car park, a disused chapel. For its eleventh edition, the team wanted an image that crosses all these spaces without making them uniform.",
        "The previous editions all shared the same weakness: a different poster every year, with no memory from one edition to the next. The audience remembered the party, not the festival. I was asked to build an identity able to last beyond the eleventh, and to stay legible on a phone screen as well as on a three-storey façade.",
        "From the very first meeting I asked a simple question: what is oblique in a city at night? The answer came from everywhere, from the shadows of street lamps to reflections in shop windows, and I already had my angle.",
      ],
    },
    {
      type: 'text',
      id: 'n-def',
      title: "Challenge",
      paragraphs: [
        "Find a single visual rule, strong enough to hold on posters, banners, screens and floor plans, and simple enough for the team to apply on its own from one year to the next, on a reduced production budget.",
      ],
    },
    {
      type: 'text',
      id: 'n-pro',
      title: "Process",
      paragraphs: [
        "I tested about ten angles on the same poster, from 3 to 30 degrees. Below ten, the tilt passed for a mistake; above twenty, the text became painful to read. At fourteen degrees, the title leaned frankly while remaining readable from twenty metres. I fixed the rule: everything is tilted by fourteen degrees, without exception.",
        "The palette fits in four colours: a night violet, a sign orange, a neon pink and a paper cream. The typography is a heavy grotesque, tightened to the edge of collision. For the signage, we applied the same tilt to the arrows and room numbers, which gave the route a physical identity, almost a direction of travel. The volunteer teams found their bearings in one evening, without a map, simply by following the slope of the arrows from one room to the next, and without anyone having to explain the system to them.",
      ],
    },
    {
      type: 'gallery',
      id: 'n-pro-galerie',
      columns: 3,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — angle tests on proofs, 4:5", ratio: '4/5', caption: "Ten angles tested, from 3 to 30 degrees" },
        { placeholder: "Photo — façade banner in place, 4:5", ratio: '4/5', caption: "Three-storey banner, Hangar 14" },
        { placeholder: "Photo — tilted signage in a room, 4:5", ratio: '4/5', caption: "Arrows and room numbers, same angle" },
      ],
    },
    {
      type: 'tiltGrid',
      id: 'n-programme',
      section: { eyebrow: "Programme · 01", title: "The tilted grid — four nights, eleven venues" },
      angle: 14,
      days: [
        { day: "Thursday 18", items: ["7 pm — Opening, Hangar 14", "9 pm — Audiovisual concert, Cour des Remparts", "11 pm — Façade projection, rue Saint-Ferréol"] },
        { day: "Friday 19", items: ["6 pm — Light workshop, École Notre-Dame", "8 pm — Interactive installations, Parking 6", "10 pm — Performance, Chapelle Sainte-Anne"] },
        { day: "Saturday 20", items: ["5 pm — Guided tour, eleven venues", "9 pm — Grand projection, Hangar 14", "12 am — Electronic night, Chapelle Sainte-Anne"] },
        { day: "Sunday 21", items: ["3 pm — Round table, Café Oblique", "6 pm — Final concert, Cour des Remparts", "8 pm — Closing and collective switch-off"] },
      ],
    },
    {
      type: 'quote',
      id: 'n-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "“We finally have an image people recognise from afar. People say ‘the tilted posters’ before they say the name of the festival.”",
      author: 'Marie-Ève Gosselin',
      role: "co-director, Nuit Oblique",
    },
    {
      type: 'figure',
      id: 'n-facade',
      placeholder: "Photo — Hangar 14 façade during the projection, 16:9",
      ratio: '16/9',
      caption: "Hangar 14, Saturday night — the tilted title projected at the scale of the building",
    },
    {
      type: 'text',
      id: 'n-res',
      title: "Result",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "The eleventh edition drew nearly twelve thousand visitors over four nights, a third more than the year before. The posters sold individually during the festival and the site’s shop sold out its first print runs in two days.",
        "The system has now been applied in-house, without me, for two editions. It fits on one page: one angle, four colours, one typeface. It is exactly what I wanted: a rule simple enough to be forgotten, and strong enough to be recognised.",
      ],
    },
  ],
};
