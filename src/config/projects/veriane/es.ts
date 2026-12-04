// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

export const veriane: CaseStudy = {
  slug: 'veriane',
  title: 'Vériane',
  metaTitle: "Vériane — cas d'étude UX/UI",
  tagline: "Hacer legible el consumo de energía de 40 000 hogares quebequenses.",
  taglineEm: "legible",
  visual: 'veriane',
  heroSplit: 7,
  facts: {
    client: 'Vériane, Montréal',
    year: '2025',
    role: "Identidad y diseño de producto",
    disciplines: "Identidad visual · UX/UI · Design system",
    team: "Equipo de producto de Vériane (4) · Clara Nguyen (investigación)",
  },
  blocks: [
    {
      type: 'text',
      id: 'v-ctx',
      title: "Contexto",
      paragraphs: [
        "Vériane ayuda a los hogares a entender su factura de electricidad. Su aplicación existía, pero parecía una hoja de cálculo: lecturas por hora, tarifas, alertas rojas. Los usuarios la instalaban y luego la olvidaban.",
      ],
    },
    {
      type: 'text',
      id: 'v-def',
      title: "Desafío",
      paragraphs: [
        "Pasar de una herramienta de medición a un compañero del día a día, sin infantilizar ni culpabilizar. Y crear al mismo tiempo una marca lo bastante serena para hablar de dinero y de energía.",
      ],
    },
    {
      type: 'text',
      id: 'v-pro',
      title: "Proceso",
      paragraphs: [
        "Doce entrevistas a domicilio, un taller de codiseño con el equipo de atención al cliente y tres ciclos de prototipos probados con 40 hogares piloto.",
        "Una decisión lo cambió todo: mostrar primero lo que se ha <em>ahorrado</em> y solo después lo que se ha consumido.",
      ],
    },
    {
      type: 'gallery',
      id: 'v-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Foto — taller de codiseño, 3:2", ratio: '3/2', caption: "Taller con atención al cliente — mapa de las llamadas" },
        { placeholder: "Foto — prueba en un hogar, manos sobre el teléfono, 3:2", ratio: '3/2', caption: "Pruebas en hogares, tercer ciclo" },
      ],
    },
    { type: 'beforeAfter', id: 'v-ap', section: { eyebrow: "UX/UI · 01", title: "Antes / después — el panel de control" } },
    { type: 'prototype', id: 'v-proto', section: { eyebrow: "UX/UI · 02", title: "Prototipo — el recorrido del primer mes" } },
    {
      type: 'figure',
      id: 'v-identite',
      visual: 'veriane',
      ratio: '21/9',
      caption: "Identidad de Vériane — logotipo, paleta Noche / Menta / Arena y pantalla de inicio",
    },
    {
      type: 'text',
      id: 'v-res',
      title: "Resultado",
      paragraphs: [
        "Lanzada en marzo de 2025, la nueva aplicación fue adoptada por todos los clientes en cuatro meses. El design system —64 componentes documentados— lo mantiene ahora el equipo de producto.",
      ],
    },
    { type: 'metrics', id: 'v-metrics', joinPrev: 56 },
    {
      type: 'quote',
      id: 'v-citation',
      size: 'md',
      joinPrev: 96,
      text: "«Un interlocutor poco común: riguroso con el sistema, generoso con las ideas.»",
      author: 'Sami Bouchard',
      role: "cofundador, Vériane",
    },
  ],
};
