import { ombelle } from './projects/ombelle';
import { veriane } from './projects/veriane';
import { lisiere } from './projects/lisiere';
import { nuitOblique } from './projects/nuit-oblique';
import { basseVille } from './projects/basse-ville';
import { sorbier } from './projects/sorbier';
import { rivard } from './projects/rivard';
import { lierre } from './projects/lierre';
import type { CaseStudy, DisciplineId, GalleryItem, LocaleCode, Project, VisualId } from '../types';

export const DISCIPLINES: Array<'all' | DisciplineId> = ['all', 'identity', 'graphic', 'art-direction', 'editorial', 'ux-ui'];

export const PROJECTS: Project[] = [
  { num: '01', title: 'Brûlerie Ombelle', disciplines: ['identity', 'graphic'], year: '2025', visual: 'ombelle', slug: 'ombelle' },
  { num: '02', title: 'Galerie Lisière', disciplines: ['identity', 'graphic'], year: '2024', visual: 'lisiere', slug: 'lisiere' },
  { num: '03', title: 'Vériane', disciplines: ['identity', 'ux-ui'], year: '2025', visual: 'veriane', slug: 'veriane' },
  { num: '04', title: 'Nuit Oblique', disciplines: ['art-direction', 'graphic'], year: '2024', visual: 'nuit', slug: 'nuit-oblique' },
  { num: '05', title: 'Éditions Basse-Ville', disciplines: ['editorial', 'graphic'], year: '2023', visual: 'basseville', slug: 'basse-ville' },
  { num: '06', title: 'Maison Sorbier', disciplines: ['identity'], year: '2025', visual: 'sorbier', slug: 'sorbier' },
  { num: '07', title: 'Fonderie Rivard', disciplines: ['graphic'], year: '2022', visual: 'rivard', slug: 'rivard' },
  { num: '08', title: 'Coop Habitat Lierre', disciplines: ['identity'], year: '2021', visual: 'lierre', slug: 'lierre' },
];

export const GALLERY: GalleryItem[] = [
  { visual: 'ombelle', ratio: '4/5', project: 'Brûlerie Ombelle', title: 'Sachets Éthiopie et Colombie', description: 'Papier kraft, impression deux couleurs, étiquette d’origine en serif.' },
  { visual: 'lisiere', ratio: '3/4', project: 'Galerie Lisière', title: 'Affiche « Hors champ »', description: 'Sérigraphie 60 × 90 cm — le nom traverse la lisière entre noir et blanc.' },
  { visual: 'veriane', ratio: '16/10', project: 'Vériane', title: 'Logotype, palette et écran d’accueil', description: 'La lettre V devient un graphique ascendant ; la menthe signale les économies.' },
  { visual: 'nuit', ratio: '4/5', project: 'Nuit Oblique', title: 'Affiche de la 11ᵉ édition', description: 'Une seule contrainte : tout est incliné de 14 degrés.' },
  { visual: 'basseville', ratio: '1/1', project: 'Éditions Basse-Ville', title: 'Collection Rive', description: 'Trois couvertures, une grille commune, une couleur par genre.' },
  { visual: 'sorbier', ratio: '3/2', project: 'Maison Sorbier', title: 'Gamme de soins', description: 'Flacon, pot et tube — la baie de sorbier comme seul ornement.' },
  { visual: 'rivard', ratio: '4/3', project: 'Fonderie Rivard', title: 'Plaques de signalétique', description: 'Acier émaillé, cinq postes numérotés — le parcours du métal, de la réception à l’expédition.' },
  { visual: 'lierre', ratio: '4/5', project: 'Coop Habitat Lierre', title: 'Façade et logotype', description: 'Une feuille de lierre tracée en un seul geste, déclinée de la boîte aux lettres à l’enseigne.' },
];

/** Cas d'étude publiés, par slug. Chaque entrée vit dans `src/config/projects/<slug>.ts`. */
export const CASES: Record<string, CaseStudy> = {
  ombelle,
  veriane,
  lisiere,
  'nuit-oblique': nuitOblique,
  'basse-ville': basseVille,
  sorbier,
  rivard,
  lierre,
};

export function getCase(_lang: LocaleCode, slug: string): CaseStudy {
  return CASES[slug];
}

/** Projet suivant dans l'ordre de PROJECTS (circulaire), en sautant ceux sans cas d'étude. */
export function getNextProject(_lang: LocaleCode, slug: string): { title: string; slug: string; visual?: VisualId } | undefined {
  const start = PROJECTS.findIndex((p) => p.slug === slug);
  if (start < 0) return undefined;
  for (let i = 1; i < PROJECTS.length; i++) {
    const p = PROJECTS[(start + i) % PROJECTS.length];
    if (p.slug !== slug && CASES[p.slug]) return { title: p.title, slug: p.slug, visual: p.visual };
  }
  return undefined;
}
