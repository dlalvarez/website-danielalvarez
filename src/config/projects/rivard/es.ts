// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, plan et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const rivard: CaseStudy = {
  slug: 'rivard',
  title: 'Fonderie Rivard',
  tagline: "Una señalética de taller que muestra el camino del metal.",
  taglineEm: "camino",
  visual: 'rivard',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Fonderie Rivard, Trois-Rivières',
    year: '2022',
    role: "Diseño gráfico, diseño de la señalética",
    disciplines: "Diseño gráfico · Señalética · Pictogramas",
    // PLACEHOLDER
    team: "Dirección de seguridad (2) · Atelier Émaillerie Mauricie (fabricación)",
  },
  blocks: [
    {
      type: 'text',
      id: 'r-ctx',
      title: "Contexto",
      paragraphs: [
        "La Fonderie Rivard cuela metal en Trois-Rivières desde 1948. El taller creció por partes: un hangar, luego una ampliación, luego un patio cubierto. A lo largo de las décadas, la señalética se fue acumulando de la misma manera, con paneles de colores y tamaños distintos, colocados según las necesidades y los accidentes.",
        "En 2022, la dirección lanzó una renovación completa de la seguridad. Una auditoría había revelado un problema preciso: los nuevos empleados tardaban varias semanas en entender el sentido de circulación, y los visitantes, técnicos o clientes, se perdían con regularidad entre la recepción y el hangar.",
        "Fui a pasar dos días al taller, con casco, siguiendo el metal desde su recepción hasta el despacho. Anoté cada lugar donde alguien dudaba. Había cuarenta y dos, casi todos en una intersección, frente a una puerta idéntica a otras diez, o al pie de una escalera sin ninguna indicación de destino.",
      ],
    },
    {
      type: 'text',
      id: 'r-def',
      title: "Desafío",
      paragraphs: [
        "Diseñar una señalética legible en un entorno ruidoso, polvoriento y mal iluminado en algunos puntos, tanto para obreros que conocen el lugar como para visitantes que nunca han estado. Con una restricción de fabricación: acero esmaltado, duradero, en solo tres formatos.",
      ],
    },
    {
      type: 'text',
      id: 'r-pro',
      title: "Proceso",
      paragraphs: [
        "Primero cartografié el recorrido real del metal y definí cinco puntos de paso obligatorios, de la recepción al despacho. Cada punto recibe un número, siempre el mismo, visible de lejos. El número es la clave del sistema: se le puede decir «ve al tres» a alguien que nunca ha puesto un pie en el taller, y lo encuentra.",
        "En cuanto a la materia, una paleta reducida: un negro de fundición, un ocre de señal y un blanco hueso, elegidos para mantenerse sobre el esmalte sin amarillear. La tipografía es una grotesca gruesa, espaciada, legible a siete metros. Los pictogramas están dibujados sobre una retícula de ocho unidades, con trazos lo bastante gruesos para sobrevivir a las salpicaduras. Colocamos prototipos durante un mes, retocándolos tras cada puesto. Los obreros más veteranos fueron los críticos más útiles: me decían en dos palabras lo que los visitantes tardaban un día en entender.",
      ],
    },
    {
      type: 'gallery',
      id: 'r-pro-galerie',
      columns: 3,
      joinPrev: 56,
      items: [
        { placeholder: "Foto — reconocimiento del recorrido en la fundición, 4:3", ratio: '4/3', caption: "Reconocimiento: cinco puestos, un único sentido de circulación" },
        { placeholder: "Foto — prototipos de placas en el taller, 4:3", ratio: '4/3', caption: "Prototipos colocados durante un mes, retocados por puesto" },
        { placeholder: "Foto — pictogramas esmaltados durante la cocción, 4:3", ratio: '4/3', caption: "Pictogramas esmaltados, a la salida del horno" },
      ],
    },
    {
      type: 'wayfindingMap',
      id: 'r-plan',
      section: { eyebrow: "Señalética · 01", title: "El plano — cinco puntos, un único sentido de circulación" },
      points: [
        { n: 1, x: 12, y: 74, label: "Recepción del metal" },
        { n: 2, x: 30, y: 34, label: "Colada" },
        { n: 3, x: 50, y: 66, label: "Enfriamiento" },
        { n: 4, x: 74, y: 34, label: "Acabado y control" },
        { n: 5, x: 88, y: 76, label: "Despacho" },
      ],
    },
    {
      type: 'quote',
      id: 'r-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "«Un recién llegado ya no necesita a nadie para encontrar la colada. Sigue los números, y basta.»",
      author: 'Gilles Bellemare',
      role: "capataz, Fonderie Rivard",
    },
    {
      type: 'figure',
      id: 'r-poste',
      placeholder: "Foto — placa del puesto 2, colada, 21:9",
      ratio: '21/9',
      caption: "Puesto 2, colada — la placa esmaltada legible a siete metros",
    },
    {
      type: 'text',
      id: 'r-res',
      title: "Resultado",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "En el año siguiente a la instalación, el tiempo de integración de los nuevos empleados pasó de tres semanas a una. Los incidentes ligados a los desplazamientos se redujeron a la mitad, y los técnicos de visita encuentran solos el puesto que buscan.",
        "El taller extendió el sistema a su nueva nave sin consultarme: bastaba con añadir números. Es la prueba que esperaba de una señalética: que pueda crecer sin su autor.",
      ],
    },
  ],
};
