export type LocaleCode = 'fr' | 'en' | 'es';

export type NavId =
  | 'projets'
  | 'parcours'
  | 'distinctions'
  | 'journal'
  | 'apropos'
  | 'contact';

export interface NavItem {
  id: NavId;
  label: string;
  href: string;
}

export type VisualId =
  | 'ombelle'
  | 'lisiere'
  | 'veriane'
  | 'nuit'
  | 'basseville'
  | 'sorbier';

export type Discipline =
  | 'Identité visuelle'
  | 'Design graphique'
  | 'Direction artistique'
  | 'Édition'
  | 'UX/UI';

export interface Project {
  num: string;
  title: string;
  disciplines: Discipline[];
  category: string;
  year: string;
  visual?: VisualId;
  placeholder?: string;
  href: string;
}

export interface GalleryItem {
  visual: VisualId;
  ratio: string;
  project: string;
  title: string;
  description: string;
}
