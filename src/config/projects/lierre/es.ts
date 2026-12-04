// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
import type { CaseStudy } from '../../../types';

// PLACEHOLDER : client, équipe, citation, déclinaisons et résultats sont fictifs. À remplacer par les données réelles de Daniel.
export const lierre: CaseStudy = {
  slug: 'lierre',
  title: 'Coop Habitat Lierre',
  tagline: "El logotipo de una cooperativa de vivienda, pensado para trepar.",
  taglineEm: "trepar",
  visual: 'lierre',
  heroSplit: 8,
  facts: {
    // PLACEHOLDER
    client: 'Coop Habitat Lierre, Montréal',
    year: '2021',
    role: "Identidad visual, señalética del edificio",
    disciplines: "Identidad visual · Logotipo · Señalética",
    // PLACEHOLDER
    team: "Comité de identidad de la cooperativa (5) · Atelier Façade (herrería)",
  },
  blocks: [
    {
      type: 'text',
      id: 'li-ctx',
      title: "Contexto",
      paragraphs: [
        "La cooperativa Lierre reúne a veinticuatro hogares en un edificio de cuatro pisos del Plateau, recuperado colectivamente tras diez años de gestiones. Los residentes lo habían hecho todo ellos mismos: los estatutos, la renovación, hasta el huerto en la azotea. Les faltaba una imagen que dijera lo que habían construido juntos.",
        "El nombre ya estaba ahí, elegido en asamblea porque la hiedra cubría la fachada trasera mucho antes de la compra. El comité de identidad, formado por cinco vecinos entre ellos una antigua maestra y un carpintero, quería un logotipo simple, barato de fabricar y que cada vecino pudiera reproducir sin formación.",
        "Trabajé en taller con ellos durante tres noches, alrededor de una larga mesa de cocina común, con hojas de papel y carboncillo. Las mejores ideas vinieron de los niños, que dibujaban la hoja sin hacerse preguntas. Uno de ellos incluso dibujó la hoja de un solo trazo continuo, que se convirtió en la regla de construcción del logotipo.",
      ],
    },
    {
      type: 'text',
      id: 'li-def',
      title: "Desafío",
      paragraphs: [
        "Crear un logotipo que veinticuatro hogares hagan suyo, que se decline del buzón al rótulo del edificio y que siga siendo legible en un solo color, porque la cooperativa no tiene presupuesto de impresión ni departamento de comunicación.",
      ],
    },
    {
      type: 'text',
      id: 'li-pro',
      title: "Proceso",
      paragraphs: [
        "Descartamos de entrada las representaciones demasiado literales: la hoja realista, la casa, el apretón de manos. Hacía falta un signo más simple, que se pudiera hacer a mano. Partí de la hoja de hiedra vista de perfil, reducida a una gota puntiaguda y luego a una curva cerrada sobre sí misma: una forma que se puede trazar de un solo gesto, con pincel, con plantilla o con sierra.",
        "Del taller salieron tres versiones del logotipo: una principal, con el nombre, para la fachada y los documentos; una compacta, la hoja sola dentro de un círculo, para los buzones y las redes; y una monocroma, negro sobre blanco, para las fotocopias y los formularios. Cada versión tiene un tamaño mínimo y una regla de uso escritos en blanco y negro en una guía de cuatro páginas. El comité la releyó línea por línea, tachando todo lo que sonaba a jerga de diseñador.",
      ],
    },
    {
      type: 'gallery',
      id: 'li-pro-galerie',
      columns: 2,
      joinPrev: 56,
      items: [
        { placeholder: "Foto — taller de dibujo alrededor de la mesa común, 3:2", ratio: '3/2', caption: "Taller del comité alrededor de la mesa común" },
        { placeholder: "Foto — pruebas de hojas a carboncillo, 3:2", ratio: '3/2', caption: "Pruebas de hojas a carboncillo, dibujadas por los niños" },
      ],
    },
    {
      type: 'logoLockups',
      id: 'li-logos',
      section: { eyebrow: "Identidad · 01", title: "Tres versiones del logotipo" },
      lockups: [
        { name: "Versión principal", usage: "Fachada, documentos oficiales, sitio web. Verde hiedra sobre fondo crema.", minSize: '28 mm' },
        { name: "Versión compacta", usage: "Buzones, avatares, sellos. La hoja sola dentro de un círculo.", minSize: '12 mm' },
        { name: "Versión monocroma", usage: "Fotocopias, formularios, fax. Negro sobre blanco, sin planos de color.", minSize: '24 mm' },
      ],
    },
    {
      type: 'quote',
      id: 'li-citation',
      size: 'lg',
      // PLACEHOLDER
      text: "«Por primera vez tenemos un signo que todo el mundo sabe dibujar. Hasta mi hijo de ocho años lo hace con plantilla.»",
      author: 'Sylvie Gendron',
      role: "presidenta, Coop Habitat Lierre",
    },
    {
      type: 'figure',
      id: 'li-facade',
      placeholder: "Foto — rótulo de la cooperativa en la fachada, 21:9",
      ratio: '21/9',
      caption: "El rótulo de acero recortado, colocado por los vecinos un sábado de junio",
    },
    {
      type: 'text',
      id: 'li-res',
      title: "Resultado",
      paragraphs: [
        // PLACEHOLDER : chiffres fictifs
        "La identidad se desplegó en un mes: rótulo, buzones, formularios, carné de socio y página web, casi enteramente fabricados por los vecinos. El coste total se mantuvo por debajo de mil quinientos dólares, herrería incluida.",
        "Tres años después, otras cooperativas del barrio pidieron usar el principio. La hoja se ha convertido en una especie de signo de unión: es la prueba de que un logotipo puede pertenecer a quienes lo usan.",
      ],
    },
  ],
};
