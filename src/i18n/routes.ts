import type { LocaleCode } from '../types';

/** Identité d'une page et son URL par langue (sans slash initial ni final). */
export type RouteId = 'home' | 'projects' | 'career' | 'awards' | 'about' | 'gallery' | 'contact' | 'legal' | 'journal';

export const ROUTES: Record<RouteId, Record<LocaleCode, string>> = {
  home: { fr: '', en: '', es: '' },
  projects: { fr: 'projets', en: 'projects', es: 'proyectos' },
  career: { fr: 'parcours', en: 'career', es: 'trayectoria' },
  awards: { fr: 'distinctions', en: 'awards', es: 'distinciones' },
  about: { fr: 'a-propos', en: 'about', es: 'acerca' },
  gallery: { fr: 'galerie', en: 'gallery', es: 'galeria' },
  contact: { fr: 'contact', en: 'contact', es: 'contacto' },
  legal: { fr: 'legal', en: 'legal', es: 'aviso-legal' },
  journal: { fr: 'journal', en: 'journal', es: 'diario' },
};

/** Segments fixes à l'intérieur des routes. */
export const SEGMENTS = {
  page: { fr: 'page', en: 'page', es: 'pagina' },
  category: { fr: 'categorie', en: 'category', es: 'categoria' },
  prototype: { fr: 'prototype', en: 'prototype', es: 'prototipo' },
} as const;
