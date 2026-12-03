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

export type BlockType =
  | 'text' | 'figure' | 'gallery' | 'quote' | 'video'
  | 'logo' | 'palette' | 'specimen' | 'applications'
  | 'metrics' | 'beforeAfter' | 'prototype';

export interface CaseSection {
  eyebrow?: string;
  title: string;
}

export type Block =
  | { type: 'text'; id: string; title: string; paragraphs: string[]; link?: { href: string; label: string } }
  | { type: 'figure'; id: string; visual?: VisualId; placeholder?: string; ratio: string; caption?: string }
  | { type: 'gallery'; id: string; columns: 2 | 3; items: Array<{ visual?: VisualId; placeholder?: string; ratio: string; caption: string; href?: string }> }
  | { type: 'quote'; id: string; text: string; author: string; role: string }
  | { type: 'video'; id: string; placeholder: string; ratio: string; caption: string }
  | { type: 'logo' | 'palette' | 'specimen' | 'applications' | 'metrics' | 'beforeAfter' | 'prototype'; id: string; section?: CaseSection };

export interface CaseStudy {
  slug: string;
  title: string;
  metaTitle?: string;
  tagline: string;
  taglineEm?: string;
  visual?: VisualId;
  facts: { client: string; year: string; role: string; disciplines: string; team: string };
  blocks: Block[];
}
