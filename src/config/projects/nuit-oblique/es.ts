// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, programme et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const nuitOblique: CaseStudy = {
  slug: 'nuit-oblique',
  title: 'Nuit Oblique',
  tagline: "Un festival de artes digitales donde todo se inclina catorce grados.",
  taglineEm: "inclina",
  visual: 'nuit',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Festival Nuit Oblique, Montréal',
    year: '2024',
    role: "Dirección de arte, diseño gráfico",
    disciplines: "Dirección de arte · Cartel · Señalética · Motion",
    // PLACEHOLDER
    team: "Equipo del festival (6) · Louis-Philippe Roy (motion)",
  },
  blocks: [
    {
      type: 'text',
      id: 'n-ctx',
      title: "Contexto",
      paragraphs: [
        "Cada otoño, Nuit Oblique reúne durante cuatro noches a artistas digitales, músicos y arquitectos de la luz en once lugares de la ciudad: un hangar, un patio escolar, un estacionamiento, una capilla en desuso. Para su undécima edición, el equipo quería una imagen que atravesara todos esos espacios sin uniformarlos.",
        "Las ediciones anteriores tenían todas la misma debilidad: un cartel distinto cada año, sin memoria de una edición a otra. El público recordaba la fiesta, no el festival. Me pidieron construir una identidad capaz de durar más allá de la undécima y de seguir siendo legible tanto en la pantalla de un teléfono como en una fachada de tres pisos.",
        "Desde la primera reunión planteé una pregunta sencilla: ¿qué es oblicuo en una ciudad de noche? La respuesta venía de todas partes, de las sombras de las farolas a los reflejos en los escaparates, y ya tenía mi ángulo.",
      ],
    },
    {
      type: 'text',
      id: 'n-def',
      title: "Desafío",
      paragraphs: [
        "Encontrar una única regla visual, lo bastante fuerte para sostenerse en carteles, banderolas, pantallas y planos de sala, y lo bastante simple para que el equipo la aplique solo de un año a otro, con un presupuesto de producción reducido.",
      ],
    },
    {
      type: 'text',
      id: 'n-pro',
      title: "Proceso",
      paragraphs: [
        "Probé unos diez ángulos sobre el mismo cartel, de 3 a 30 grados. Por debajo de diez, la inclinación parecía un error; por encima de veinte, el texto resultaba penoso de leer. A catorce grados, el título se inclinaba con franqueza y seguía siendo descifrable a veinte metros. Fijé la regla: todo está inclinado catorce grados, sin excepción.",
        "La paleta cabe en cuatro colores: un violeta de noche, un naranja de rótulo, un rosa de neón y un crema de papel. La tipografía es una grotesca pesada, apretada hasta el límite de la colisión. Para la señalética, aplicamos la misma inclinación a las flechas y a los números de sala, lo que dio al recorrido una identidad física, casi un sentido de circulación. Los equipos de voluntarios encontraron sus referencias en una noche, sin plano, simplemente siguiendo la pendiente de las flechas de una sala a otra, y sin que nadie tuviera que explicarles el sistema.",
      ],
    },
    {
      type: 'gallery',
      id: 'n-pro-galerie',
      columns: 3,
      joinPrev: 56,
      items: [
        { placeholder: "Foto — pruebas de ángulos sobre pruebas de imprenta, 4:5", ratio: '4/5', caption: "Diez ángulos probados, de 3 a 30 grados" },
        { placeholder: "Foto — banderola de fachada colocada, 4:5", ratio: '4/5', caption: "Banderola de tres pisos, Hangar 14" },
        { placeholder: "Foto — señalética inclinada en una sala, 4:5", ratio: '4/5', caption: "Flechas y números de sala, mismo ángulo" },
      ],
    },
    {
      type: 'tiltGrid',
      id: 'n-programme',
      section: { eyebrow: "Programa · 01", title: "La retícula inclinada — cuatro noches, once lugares" },
      angle: 14,
      days: [
        { day: "Jueves 18", items: ["19 h — Apertura, Hangar 14", "21 h — Concierto audiovisual, Cour des Remparts", "23 h — Proyección en fachada, rue Saint-Ferréol"] },
        { day: "Viernes 19", items: ["18 h — Taller de luz, École Notre-Dame", "20 h — Instalaciones interactivas, Estacionamiento 6", "22 h — Performance, Chapelle Sainte-Anne"] },
        { day: "Sábado 20", items: ["17 h — Recorrido guiado, once lugares", "21 h — Gran proyección, Hangar 14", "00 h — Noche electrónica, Chapelle Sainte-Anne"] },
        { day: "Domingo 21", items: ["15 h — Mesa redonda, Café Oblique", "18 h — Último concierto, Cour des Remparts", "20 h — Clausura y apagón colectivo"] },
      ],
    },
    {
      type: 'quote',
      id: 'n-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "«Por fin tenemos una imagen que se reconoce de lejos. La gente dice “los carteles inclinados” antes de decir el nombre del festival.»",
      author: 'Marie-Ève Gosselin',
      role: "codirectora, Nuit Oblique",
    },
    {
      type: 'figure',
      id: 'n-facade',
      placeholder: "Foto — fachada del Hangar 14 durante la proyección, 16:9",
      ratio: '16/9',
      caption: "Hangar 14, sábado por la noche — el título inclinado proyectado a la escala del edificio",
    },
    {
      type: 'text',
      id: 'n-res',
      title: "Resultado",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "La undécima edición atrajo a casi doce mil visitantes en cuatro noches, un tercio más que el año anterior. Los carteles se vendieron por unidades durante el festival y la tienda del sitio agotó las primeras tiradas en dos días.",
        "El sistema se aplica ahora internamente, sin mí, desde hace dos ediciones. Cabe en una página: un ángulo, cuatro colores, una tipografía. Es exactamente lo que quería: una regla lo bastante simple para poder olvidarla y lo bastante fuerte para que se la reconozca.",
      ],
    },
  ],
};
