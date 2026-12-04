import type { Dictionary } from './fr';

// REVIEW: traducción directa del francés, pendiente de revisión por Daniel
export const es: Dictionary = {
  lang: { label: 'Idioma', names: { fr: 'Français', en: 'English', es: 'Español' } },
  nav: { projects: 'Proyectos', career: 'Trayectoria', awards: 'Distinciones', journal: 'Diario', about: 'Acerca', contact: 'Contacto' },
  common: { skip: 'Ir al contenido', newTab: 'nueva pestaña' },
  site: { tagline: 'Diseñador gráfico — identidad visual', availability: 'Disponible — primavera 2027', city: 'Montreal, Quebec', defaultDescription: 'Portafolio de Daniel Alvarez, diseñador gráfico en Montreal — identidad visual, dirección de arte, UX/UI.' },
  header: { home: 'inicio', mainNav: 'Navegación principal', menu: 'Menú', close: 'Cerrar', mobileNav: 'Menú móvil', cityShort: 'Montreal' },
  footer: { write: 'Escribir', elsewhere: 'En otros sitios', studio: 'Estudio', inCity: 'en Montreal', legalNav: 'Enlaces legales', privacy: 'Privacidad', legalNotice: 'Aviso legal', top: 'Subir ↑' },
  langSwitch: { unavailable: 'Esta página aún no está traducida', unavailableSr: ' — no disponible para esta página' },
  options: {
    type: { identity: 'Identidad visual', rebrand: 'Renovación de marca', graphic: 'Diseño gráfico', 'art-direction': 'Dirección de arte', 'ux-ui': 'UX/UI', other: 'Otro' },
    budget: { 'lt-15k': 'Menos de 15 000 $', '15-30k': '15 000 – 30 000 $', '30-60k': '30 000 – 60 000 $', 'gt-60k': 'Más de 60 000 $', tbd: 'A definir juntos' },
    delay: { '3-months': 'En los próximos 3 meses', 'spring-2027': 'Primavera 2027', 'summer-2027-plus': 'Verano 2027 o más tarde', flexible: 'Sin fecha fija' },
  },
  projects: {
    title: 'Proyectos — Daniel Alvarez',
    description: 'Ocho proyectos de identidad visual, cartelería, edición e interfaces: empaques, señalética, sistemas gráficos y aplicaciones, cada uno con su caso de estudio.',
    eyebrow: 'Proyectos · 2018 — 2026',
    h1: 'El trabajo, disciplina por disciplina.',
    filterLabel: 'Filtrar por disciplina',
    countOne: 'proyecto', countMany: 'proyectos', countIn: 'en',
    filters: { all: 'Todos', identity: 'Identidad visual', graphic: 'Diseño gráfico', 'art-direction': 'Dirección de arte', editorial: 'Edición', 'ux-ui': 'UX/UI' },
    categories: {
      ombelle: 'Identidad visual · Empaques', lisiere: 'Identidad visual · Carteles', veriane: 'Identidad visual · UX/UI', 'nuit-oblique': 'Dirección de arte · Festival',
      'basse-ville': 'Edición · Colección Rive', sorbier: 'Identidad visual · Empaques', rivard: 'Diseño gráfico · Señalética', lierre: 'Identidad visual',
    },
  },
};
