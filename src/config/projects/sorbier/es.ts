// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, produits et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const sorbier: CaseStudy = {
  slug: 'sorbier',
  title: 'Maison Sorbier',
  tagline: "Una gama de cuidado cuyo único ornamento es una baya.",
  taglineEm: "baya",
  visual: 'sorbier',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Maison Sorbier, Saguenay',
    year: '2025',
    role: "Dirección creativa, empaques",
    disciplines: "Identidad visual · Empaques · Etiquetas",
    // PLACEHOLDER
    team: "Atelier Verrerie du Nord (envasado) · Camille Dufour (formulación)",
  },
  blocks: [
    {
      type: 'text',
      id: 's-ctx',
      title: "Contexto",
      paragraphs: [
        "Maison Sorbier fabrica cuidados para la piel a partir de plantas recolectadas alrededor del lago Saint-Jean: serbal, avena, manzanilla silvestre. Los productos existían desde hacía cinco años y se vendían bien en el mercado de Chicoutimi, en envases reutilizados y con etiquetas impresas en casa.",
        "La fundadora preparaba su paso a las tiendas independientes y a la venta en línea. Sabía lo que no quería: un empaque «natural» lleno de hojas y de verde, igual que sus competidoras. Quería algo más sobrio, más preciso, que se pareciera a su laboratorio y no a una postal.",
        "Subí al Saguenay para pasar un día en el taller. Entre dos maceraciones, miré sobre todo una cosa: la baya de serbal, ese pequeño punto rojo colgado de la rama, único elemento vivo en un paisaje de abetos y nieve. Se convirtió en el punto de partida de todo el trabajo, incluso antes de elegir los envases.",
      ],
    },
    {
      type: 'text',
      id: 's-def',
      title: "Desafío",
      paragraphs: [
        "Construir una identidad reconocible a la escala de un frasco de treinta mililitros, en tres formatos de envase, con un solo ornamento y un presupuesto de vidrio limitado: piezas estándar, ninguna forma a medida.",
      ],
    },
    {
      type: 'text',
      id: 's-pro',
      title: "Proceso",
      paragraphs: [
        "El dibujo de la baya llegó el último. Empecé por la estructura: una etiqueta reducida a lo estrictamente necesario, el nombre de la casa trazado en letras espaciadas, el nombre del producto en serif, una línea para el formato. Después busqué el ornamento que pudiera sustituir cualquier ilustración. Una decena de variantes de bayas, de la silueta realista al simple punto, hasta la versión elegida: un círculo rojo posado sobre un tallo corto.",
        "Para los envases, elegimos tres piezas de catálogo en vidrio ámbar y gres, para el frasco, el tarro y el tubo. La misma etiqueta se adapta a cada uno simplemente cambiando de escala. El rojo de la baya es el único tono vivo de toda la gama, lo que le da una verdadera presencia en el estante. El blanco de la etiqueta deja respirar el vidrio ámbar, y el negro de los tapones da a la gama una sobriedad de laboratorio más que de tienda rural.",
      ],
    },
    {
      type: 'gallery',
      id: 's-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Foto — variantes de la baya sobre papel, 3:2", ratio: '3/2', caption: "Diez variantes de la baya, del realismo al simple punto" },
        { placeholder: "Foto — el taller de maceración, 3:2", ratio: '3/2', caption: "El taller de Chicoutimi, frascos de maceración" },
      ],
    },
    {
      type: 'rangeLineup',
      id: 's-gamme',
      section: { eyebrow: "Gama · 01", title: "Cuatro piezas, un solo ornamento" },
      pieces: [
        { name: "Sérum facial", format: "Frasco de 30 ml", note: "Vidrio ámbar, pipeta negra. Baya roja en el cuerpo." },
        { name: "Crema de día", format: "Tarro de 50 ml", note: "Gres blanco, tapa negra. Baya centrada en el frente." },
        { name: "Crema de manos — serbal y avena", format: "Tubo de 75 ml", note: "Aluminio plegado, etiqueta vertical." },
        { name: "Aceite corporal", format: "Frasco de 100 ml", note: "La misma botella, tapón dosificador de madera." },
      ],
    },
    {
      type: 'quote',
      id: 's-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "«Una clienta me dijo que guarda el tarro vacío en su cómoda. Es la mejor prueba de que el empaque funciona.»",
      author: 'Anne-Sophie Tremblay',
      role: "fundadora, Maison Sorbier",
    },
    {
      type: 'figure',
      id: 's-rayon',
      placeholder: "Foto — la gama en un estante de tienda, 21:9",
      ratio: '21/9',
      caption: "La gama en una tienda independiente, Quebec — el rojo de la baya en el estante",
    },
    {
      type: 'text',
      id: 's-res',
      title: "Resultado",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "En un año, la gama pasó de dos puntos de venta a veintidós tiendas independientes, y la tienda en línea representa hoy la mitad de las ventas. Los pedidos se han triplicado, sin cambiar los envases.",
        "La casa reutilizó la identidad para dos productos adicionales sin consultarme: un bálsamo labial y una vela. Es la señal de que el sistema ha entrado en los hábitos del taller, y es lo que deseaba.",
      ],
    },
  ],
};
