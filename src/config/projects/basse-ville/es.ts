// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, titres, auteurs et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const basseVille: CaseStudy = {
  slug: 'basse-ville',
  title: 'Éditions Basse-Ville',
  tagline: "Una colección de libros donde cada género toma su color.",
  taglineEm: "color",
  visual: 'basseville',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Éditions Basse-Ville, Québec',
    year: '2023',
    role: "Dirección de arte, diseño de la colección",
    disciplines: "Edición · Diseño gráfico · Tipografía",
    // PLACEHOLDER
    team: "Equipo editorial (3) · Imprimerie Saint-Roch (impresión)",
  },
  blocks: [
    {
      type: 'text',
      id: 'b-ctx',
      title: "Contexto",
      paragraphs: [
        "Las Éditions Basse-Ville publican una docena de títulos al año desde una pequeña librería del barrio Saint-Roch. Novelas, poesía, ensayos: hasta ahora cada libro tenía su propia portada, dibujada a medida por un ilustrador distinto. El catálogo era rico, pero en la mesa de una librería nada decía que pertenecían a la misma casa.",
        "Los editores preparaban el lanzamiento de una nueva colección, Rive, dedicada a las voces contemporáneas de Quebec. Era la ocasión de repensar el conjunto: un sistema lo bastante fuerte para que se reconozca la casa de lejos y lo bastante flexible para que la novela no se parezca al poemario.",
        "Pasé una semana en la librería, mirando cómo la gente coge un libro: lee el lomo, da la vuelta al volumen, busca el nombre del autor antes que el del editor. De ahí saqué las primeras reglas del sistema. Esos gestos de medio segundo decidieron el orden de los elementos de la portada, mucho antes que el color o la tipografía.",
      ],
    },
    {
      type: 'text',
      id: 'b-def',
      title: "Desafío",
      paragraphs: [
        "Diseñar una colección que se mantenga coherente a lo largo de doce títulos al año, sin repetirse nunca, con un presupuesto de impresión pequeño: dos colores como máximo por portada, un único papel, ninguna ilustración encargada.",
      ],
    },
    {
      type: 'text',
      id: 'b-pro',
      title: "Proceso",
      paragraphs: [
        "Dibujé primero la retícula, antes de cualquier color: un margen fijo de dieciséis píxeles a escala de maqueta, una marca arriba a la izquierda, el título anclado en el tercio inferior, un filete, luego el autor y el género. Todo está en el mismo lugar de un libro a otro. Lo que marca la diferencia es el color de fondo: un verde bosque para la novela, un terracota para la poesía, un negro casi puro para el ensayo.",
        "La tipografía combina una serif de lectura para los títulos, en redonda o cursiva según el género, y una grotesca estrecha para los nombres. Imprimimos unas veinte pruebas antes de fijar los tres colores de partida, probando cada uno sobre el papel definitivo y bajo la luz de un escaparate. Una portada que resiste bajo el neón de un comercio de barrio también resiste en la pantalla de un teléfono, lo que nos ayudó con la versión digital del catálogo.",
      ],
    },
    {
      type: 'gallery',
      id: 'b-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Foto — pruebas de color sobre papel definitivo, 3:2", ratio: '3/2', caption: "Pruebas de color sobre el papel de la colección" },
        { placeholder: "Foto — retícula de portada sobre la mesa de trabajo, 3:2", ratio: '3/2', caption: "La retícula común, marcas a lápiz" },
      ],
    },
    {
      type: 'coverSystem',
      id: 'b-couvertures',
      section: { eyebrow: "Colección · 01", title: "Rive — tres portadas, una retícula común" },
      covers: [
        { genre: "Novela", title: "La paciencia de los ríos", author: "Mireille Gagnon-Ouellet", color: '#2F4A3A' },
        { genre: "Poesía", title: "Inventario de ventanas", author: "Jonas Pelletier", color: '#B4532A' },
        { genre: "Ensayo", title: "Lo que queda del invierno", author: "Nour Haddad", color: '#1E1E1E' },
      ],
    },
    {
      type: 'quote',
      id: 'b-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "«En la mesa, los tres libros se reconocen sin que se lea el nombre de la casa. Es exactamente lo que buscábamos.»",
      author: 'Étienne Beaulieu',
      role: "editor, Éditions Basse-Ville",
    },
    {
      type: 'gallery',
      id: 'b-applications',
      columns: 3,
      label: "Aplicaciones de la colección",
      items: [
        { placeholder: "Foto — mesa de librería, 4:5", ratio: '4/5', caption: "Mesa de librería, lanzamiento de Rive" },
        { placeholder: "Foto — lomos en una estantería de biblioteca, 4:5", ratio: '4/5', caption: "Los lomos, tres colores en el estante" },
        { placeholder: "Foto — cartel de escaparate, 4:5", ratio: '4/5', caption: "Cartel de escaparate, misma retícula" },
      ],
    },
    {
      type: 'text',
      id: 'b-res',
      title: "Resultado",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "Rive cuenta hoy con seis títulos, todos construidos sobre la misma retícula. Los libreros dicen que colocan la colección en un solo bloque, por color, que era el efecto buscado. Las ventas del primer semestre superaron en la mitad a las de la colección anterior.",
        "El equipo editorial prepara él mismo las nuevas portadas a partir de una plantilla y una guía de ocho páginas. Ya no estoy en el circuito, y es el mejor resultado que podía esperar de un sistema.",
      ],
    },
  ],
};
