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
  | 'sorbier'
  | 'ombelle-grille'
  | 'rivard'
  | 'lierre';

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
  | 'metrics' | 'beforeAfter' | 'prototype'
  | 'posterSeries' | 'tiltGrid' | 'coverSystem'          // SPEC 02 : composants à données
  | 'rangeLineup' | 'wayfindingMap' | 'logoLockups';

export interface CaseSection {
  eyebrow?: string;
  title: string;
}

/** Champs communs : `joinPrev` colle le bloc au précédent (marge haute en px, sans l'espacement de section). */
interface BlockBase {
  id: string;
  joinPrev?: number;
}

export interface GalleryBlockItem {
  visual?: VisualId;
  placeholder?: string;
  ratio: string;
  caption: string;
  href?: string;
  /** Libellé d'accessibilité du lien (« Agrandir : <alt> »). */
  alt?: string;
}

/** Blocs sur mesure dont le contenu vient des données du cas (SPEC 02). */
export type CustomBlock = BlockBase & { section?: CaseSection } & (
  | { type: 'posterSeries'; posters: Array<{ visual?: VisualId; label: string; format: string; technique: string }> }
  | { type: 'tiltGrid'; angle: number; days: Array<{ day: string; items: string[] }> }
  | { type: 'coverSystem'; covers: Array<{ genre: string; title: string; author: string; color: string }> }
  | { type: 'rangeLineup'; pieces: Array<{ name: string; format: string; note: string }> }
  | { type: 'wayfindingMap'; points: Array<{ n: number; x: number; y: number; label: string }> }
  | { type: 'logoLockups'; lockups: Array<{ name: string; usage: string; minSize: string }> }
);

export type Block =
  | (BlockBase & { type: 'text'; title: string; paragraphs: string[]; link?: { href: string; label: string } })
  | (BlockBase & { type: 'figure'; visual?: VisualId; placeholder?: string; ratio: string; caption?: string })
  | (BlockBase & { type: 'gallery'; columns: 2 | 3; items: GalleryBlockItem[]; label?: string })
  | (BlockBase & { type: 'quote'; text: string; author: string; role: string; size?: 'lg' | 'md' })
  | (BlockBase & { type: 'video'; placeholder: string; ratio: string; caption: string; playLabel?: string; background?: string })
  | (BlockBase & { type: 'logo' | 'palette' | 'specimen' | 'applications' | 'metrics' | 'beforeAfter' | 'prototype'; section?: CaseSection })
  | CustomBlock;

export interface CaseStudy {
  slug: string;
  title: string;
  metaTitle?: string;
  tagline: string;
  taglineEm?: string;
  visual?: VisualId;
  /** Colonnes du titre dans l'en-tête (le reste va à l'accroche). Défaut : 8. */
  heroSplit?: number;
  facts: { client: string; year: string; role: string; disciplines: string; team: string };
  blocks: Block[];
}
