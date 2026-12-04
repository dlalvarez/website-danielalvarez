// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const lisiere: CaseStudy = {
  slug: 'lisiere',
  title: 'Galerie Lisière',
  tagline: "Una identidad que vive en la frontera entre el negro y el blanco.",
  taglineEm: "frontera",
  visual: 'lisiere',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Galerie Lisière, Montréal',
    year: '2024',
    role: "Dirección de arte, diseño gráfico",
    disciplines: "Identidad visual · Carteles · Edición",
    // PLACEHOLDER
    team: "Atelier Sérigraf (impresión) · Aiko Tremblay-Sato (artista invitada)",
  },
  blocks: [
    {
      type: 'text',
      id: 'l-ctx',
      title: "Contexto",
      paragraphs: [
        "La Galerie Lisière se instaló en un antiguo almacén del Mile-Ex, entre un taller de carpintería y una vía de tren. Su directora quería un espacio de arte contemporáneo que no pareciera ni un cubo blanco ni un loft decorado: un lugar al que se entra sin haber sido invitado.",
        "Cuando la conocí, la galería ya tenía un nombre, cuatro exposiciones programadas y ninguna imagen. Todo estaba por dibujar, con un presupuesto de impresión ajustado y una restricción asumida: cada exposición tendría su propio cartel, producido en tirada corta, sin perder nunca el aire de familia de la casa.",
        "Mi primera visita decidió lo que vino después. Una línea de luz atravesaba el suelo al mediodía y cortaba la sala grande en dos: un lado en sombra, el otro al sol. Eso ya era el nombre del lugar. El resto del proyecto fue solo el intento de darle una forma imprimible, sobre papel.",
      ],
    },
    {
      type: 'text',
      id: 'l-def',
      title: "Desafío",
      paragraphs: [
        "Diseñar un sistema lo bastante estricto para que cuatro exposiciones muy distintas se reconozcan de un vistazo, y lo bastante abierto para dejar respirar a cada artista. Todo a dos colores, porque la galería imprime ella misma sus carteles en el taller vecino.",
      ],
    },
    {
      type: 'text',
      id: 'l-pro',
      title: "Proceso",
      paragraphs: [
        "Empecé por la línea: un corte horizontal que divide todo cartel en dos campos, uno negro, otro blanco. El nombre de la galería lo atraviesa y cambia de color al cruzarlo, como un texto leído a través de una ventana medio oscura. Hicieron falta unas treinta pruebas de contraste, a escala real, para que la palabra siguiera siendo legible a ambos lados.",
        "En tipografía, una serif de alto contraste para los títulos de las exposiciones y una grotesca discreta para la información. En producción, elegimos la serigrafía para el cartel grande y la risografía para las tiradas complementarias, para mantener el mismo corte de una técnica a otra. Aiko Tremblay-Sato prestó sus negativos para las primeras pruebas de tinta: su exposición, «Hors champ», sirvió de modelo. También insistió en que conserváramos los accidentes de impresión: un ligero desfase entre las dos pasadas forma ahora parte de la firma de la galería.",
      ],
    },
    {
      type: 'gallery',
      id: 'l-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Foto — pruebas de serigrafía en el taller, 3:2", ratio: '3/2', caption: "Pruebas de pasadas en negro y blanco sobre papel gris" },
        { placeholder: "Foto — mesa de montaje de los carteles, 3:2", ratio: '3/2', caption: "Mesa de montaje — el corte a 490 px, siempre" },
      ],
    },
    {
      type: 'posterSeries',
      id: 'l-affiches',
      section: { eyebrow: "Carteles · 01", title: "La serie «Hors champ» — tres formatos, un mismo corte" },
      posters: [
        { visual: 'lisiere', label: "Hors champ", format: "60 × 90 cm", technique: "Serigrafía a dos pasadas" },
        { label: "Zona gris", format: "50 × 70 cm", technique: "Risografía, negro sobre papel gris" },
        { label: "Contraluz", format: "A3", technique: "Offset, barniz selectivo" },
      ],
    },
    {
      type: 'quote',
      id: 'l-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "«Los carteles no decoran la pared de la galería: prolongan la exposición en la calle.»",
      author: 'Judith Lévesque',
      role: "directora, Galerie Lisière",
    },
    {
      type: 'figure',
      id: 'l-vernissage',
      placeholder: "Foto — inauguración de la exposición Hors champ, 21:9",
      ratio: '21/9',
      caption: "Inauguración de «Hors champ» — el cartel pegado en el escaparate, del lado de la calle",
    },
    {
      type: 'text',
      id: 'l-res',
      title: "Resultado",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "Cuatro exposiciones después, el sistema se sostiene. La galería imprime ella misma sus carteles, en un día, a partir de plantillas que preparé. El número de visitantes en la inauguración se duplicó entre la primera y la cuarta exposición.",
        "Varios carteles han salido de los muros de la calle para entrar en colecciones privadas. Nunca diseñé para eso, pero es la mejor prueba de que el corte funciona: se reconoce la galería antes de haber leído su nombre.",
      ],
    },
  ],
};
