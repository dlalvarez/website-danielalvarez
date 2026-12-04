// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

export const ombelle: CaseStudy = {
  slug: 'ombelle',
  title: 'Brûlerie Ombelle',
  tagline: "Una identidad de barrio para un tostador que viaja.",
  taglineEm: "viaja",
  visual: 'ombelle',
  heroSplit: 8,
  facts: {
    client: 'Brûlerie Ombelle, Montréal',
    year: '2025',
    role: "Dirección creativa, diseño",
    disciplines: "Identidad visual · Empaques · Señalética",
    team: "Inès Paradis (foto) · Marc-Olivier Têtu (redacción)",
  },
  blocks: [
    {
      type: 'text',
      id: 'ctx',
      title: "Contexto",
      paragraphs: [
        "Fundada en 2006 en la Petite-Patrie, la Brûlerie Ombelle tuesta cada semana una docena de orígenes. Veinte años después, abre un segundo café y lanza la venta en línea, con una imagen que sigue siendo artesanal, dibujada a mano en una esquina del mostrador.",
        "El equipo quería crecer sin perder lo que hace volver a sus clientes habituales: la calidez, el gesto, la conversación.",
      ],
    },
    {
      type: 'figure',
      id: 'photo-comptoir',
      placeholder: "Foto — el mostrador de tostado a primera hora de la mañana, 21:9",
      ratio: '21/9',
    },
    {
      type: 'text',
      id: 'def',
      title: "Desafío",
      paragraphs: [
        "Crear un sistema lo bastante simple para que lo aplique un equipo de baristas, lo bastante rico para distinguir doce orígenes por temporada y lo bastante sólido para pasar de una bolsa de 340 g a un rótulo de fachada.",
      ],
    },
    {
      type: 'text',
      id: 'pro',
      title: "Proceso",
      paragraphs: [
        "Tres semanas de inmersión —tostados, inventarios, conversaciones con los clientes— hicieron surgir una imagen: la umbela, esa flor hecha de rayos que parten de un mismo punto, como los orígenes que convergen en la tostaduría.",
        "El símbolo se construyó sobre una retícula de siete rayos, simplificada a cuatro para los tamaños pequeños. La tipografía combina una mayúscula espaciada para la marca y una serif para contar cada origen.",
      ],
    },
    {
      type: 'gallery',
      id: 'pro-galerie',
      columns: 3,
      joinPrev: 56,
      label: "Galería del proceso",
      items: [
        { placeholder: "Foto — bocetos a lápiz, 1:1", ratio: '1/1', caption: "Primeros bocetos — 40 variantes de rayos", href: '/galerie', alt: "bocetos del símbolo" },
        { visual: 'ombelle-grille', ratio: '1/1', caption: "Retícula de construcción — 7 rayos a 20°", href: '/galerie', alt: "retícula de construcción" },
        { placeholder: "Foto — pruebas de impresión en kraft, 1:1", ratio: '1/1', caption: "Pruebas en papel kraft y tinta al agua", href: '/galerie', alt: "pruebas de impresión" },
      ],
    },
    { type: 'logo', id: 'sys', section: { eyebrow: "Identidad · 01", title: "Sistema de logotipo, sobre fondo claro y oscuro" } },
    { type: 'palette', id: 'pal', section: { eyebrow: "Identidad · 02", title: "Paleta — cinco colores, del grano a la taza" } },
    { type: 'specimen', id: 'typ', section: { eyebrow: "Identidad · 03", title: "Espécimen tipográfico" } },
    {
      type: 'quote',
      id: 'citation',
      size: 'lg',
      text: "«Parece que la marca siempre ha existido. Nuestros clientes nos dicen que no hemos cambiado, solo que por fin se nos lee bien.»",
      author: 'Hélène Marchand-Roy',
      role: "directora general, Brûlerie Ombelle",
    },
    {
      type: 'gallery',
      id: 'packaging',
      columns: 2,
      label: "Empaques",
      items: [
        { visual: 'ombelle', ratio: '4/5', caption: "Bolsas de 340 g y 1 kg — un color de fondo por gama" },
        { placeholder: "Foto — estantería en la tienda, 4:5", ratio: '4/5', caption: "Pared de bolsas en la tienda, rue Beaubien" },
      ],
    },
    { type: 'applications', id: 'app', section: { eyebrow: "Identidad · 04", title: "Aplicaciones" } },
    {
      type: 'video',
      id: 'video',
      placeholder: "Vídeo — un día en la tostaduría, 16:9",
      ratio: '16/9',
      background: '#E2D4BE',
      playLabel: "Reproducir el vídeo (0:48, subtítulos FR/EN)",
      caption: "0:48 · subtítulos FR / EN · se reproduce solo al hacer clic, sin sonido por defecto",
    },
    {
      type: 'text',
      id: 'res',
      title: "Resultado",
      paragraphs: [
        "La identidad se desplegó en seis semanas en 14 referencias de café, las dos tiendas y la tienda en línea. El equipo aplica el sistema por sí mismo gracias a una guía de 32 páginas y plantillas de etiquetas.",
        "El proyecto recibió el Premio Grand Nord de diseño gráfico 2025, categoría Identidad visual.",
      ],
      link: { href: '/distinctions', label: "Ver las distinciones →" },
    },
  ],
};
