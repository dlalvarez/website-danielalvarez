// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, plan et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const rivard: CaseStudy = {
  slug: 'rivard',
  title: 'Fonderie Rivard',
  tagline: "Workshop signage that shows the way of the metal.",
  taglineEm: "way",
  visual: 'rivard',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Fonderie Rivard, Trois-Rivières',
    year: '2022',
    role: "Graphic design, signage design",
    disciplines: "Graphic design · Signage · Pictograms",
    // PLACEHOLDER
    team: "Safety department (2) · Atelier Émaillerie Mauricie (fabrication)",
  },
  blocks: [
    {
      type: 'text',
      id: 'r-ctx',
      title: "Context",
      paragraphs: [
        "Fonderie Rivard has been pouring metal in Trois-Rivières since 1948. The workshop grew in pieces: a hangar, then an extension, then a covered yard. Over the decades, the signage accumulated the same way, with panels of different colours and sizes, put up as needs and accidents arose.",
        "In 2022, management launched a complete safety overhaul. An audit had revealed a precise problem: new employees took several weeks to understand the traffic flow, and visitors, technicians or customers, regularly got lost between reception and the hangar.",
        "I came to spend two days at the workshop, hard hat on, following the metal from its reception to shipping. I noted every spot where someone hesitated. There were forty-two, almost all at an intersection, in front of a door identical to ten others, or at the foot of a staircase with no indication of destination.",
      ],
    },
    {
      type: 'text',
      id: 'r-def',
      title: "Challenge",
      paragraphs: [
        "Design signage legible in a noisy, dusty, poorly lit environment, for workers who know the place and for visitors who have never been there. With one manufacturing constraint: durable enamelled steel, in only three formats.",
      ],
    },
    {
      type: 'text',
      id: 'r-pro',
      title: "Process",
      paragraphs: [
        "I first mapped the real path of the metal and defined five compulsory waypoints, from reception to shipping. Each point gets a number, always the same, visible from afar. The number is the key to the system: you can tell someone who has never set foot in the workshop “go to three”, and they find it.",
        "As for material, a reduced palette: a cast-iron black, a signal ochre and a bone white, chosen to hold on enamel without yellowing. The typography is a thick, spaced grotesque, legible from seven metres. The pictograms are drawn on an eight-unit grid, with strokes thick enough to survive splashes. We put up prototypes for a month, adjusting them after each station. The oldest workers were the most useful critics: they told me in two words what visitors took a day to understand.",
      ],
    },
    {
      type: 'gallery',
      id: 'r-pro-galerie',
      columns: 3,
      joinPrev: 56,
      items: [
        { placeholder: "Photo — scouting the route in the foundry, 4:3", ratio: '4/3', caption: "Scouting: five stations, one direction of travel" },
        { placeholder: "Photo — plate prototypes in the workshop, 4:3", ratio: '4/3', caption: "Prototypes up for a month, adjusted station by station" },
        { placeholder: "Photo — enamelled pictograms firing, 4:3", ratio: '4/3', caption: "Enamelled pictograms, out of the kiln" },
      ],
    },
    {
      type: 'wayfindingMap',
      id: 'r-plan',
      section: { eyebrow: "Signage · 01", title: "The plan — five points, one direction of travel" },
      points: [
        { n: 1, x: 12, y: 74, label: "Metal reception" },
        { n: 2, x: 30, y: 34, label: "Pouring" },
        { n: 3, x: 50, y: 66, label: "Cooling" },
        { n: 4, x: 74, y: 34, label: "Finishing and inspection" },
        { n: 5, x: 88, y: 76, label: "Shipping" },
      ],
    },
    {
      type: 'quote',
      id: 'r-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "“A newcomer no longer needs anyone to find the pouring. They follow the numbers, and that’s enough.”",
      author: 'Gilles Bellemare',
      role: "foreman, Fonderie Rivard",
    },
    {
      type: 'figure',
      id: 'r-poste',
      placeholder: "Photo — plate for station 2, pouring, 21:9",
      ratio: '21/9',
      caption: "Station 2, pouring — the enamelled plate legible from seven metres",
    },
    {
      type: 'text',
      id: 'r-res',
      title: "Result",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "In the year after installation, the onboarding time for new employees went from three weeks to one. Movement-related incidents were halved, and visiting technicians find the station they are looking for on their own.",
        "The workshop extended the system to its new hall without consulting me: all it took was adding numbers. It is the test I was waiting for with signage: that it can grow without its author.",
      ],
    },
  ],
};
