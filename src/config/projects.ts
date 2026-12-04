import { ombelle } from './projects/ombelle';
import { veriane } from './projects/veriane';
import { lisiere } from './projects/lisiere';
import { nuitOblique } from './projects/nuit-oblique';
import { basseVille } from './projects/basse-ville';
import { sorbier } from './projects/sorbier';
import { rivard } from './projects/rivard';
import { lierre } from './projects/lierre';
import type { CaseStudy, Discipline, GalleryItem, LocaleCode, Project, VisualId } from '../types';

export const DISCIPLINES: Array<'Tous' | Discipline> = [
  'Tous',
  'Identité visuelle',
  'Design graphique',
  'Direction artistique',
  'Édition',
  'UX/UI',
];

export const PROJECTS: Project[] = [
  { num: '01', title: 'Brûlerie Ombelle', disciplines: ['Identité visuelle', 'Design graphique'], category: 'Identité visuelle · Packaging', year: '2025', visual: 'ombelle', href: '/projets/ombelle' },
  { num: '02', title: 'Galerie Lisière', disciplines: ['Identité visuelle', 'Design graphique'], category: 'Identité visuelle · Affiches', year: '2024', visual: 'lisiere', href: '/projets/lisiere' },
  { num: '03', title: 'Vériane', disciplines: ['Identité visuelle', 'UX/UI'], category: 'Identité visuelle · UX/UI', year: '2025', visual: 'veriane', href: '/projets/veriane' },
  { num: '04', title: 'Nuit Oblique', disciplines: ['Direction artistique', 'Design graphique'], category: 'Direction artistique · Festival', year: '2024', visual: 'nuit', href: '/projets/nuit-oblique' },
  { num: '05', title: 'Éditions Basse-Ville', disciplines: ['Édition', 'Design graphique'], category: 'Édition · Collection Rive', year: '2023', visual: 'basseville', href: '/projets/basse-ville' },
  { num: '06', title: 'Maison Sorbier', disciplines: ['Identité visuelle'], category: 'Identité visuelle · Packaging', year: '2025', visual: 'sorbier', href: '/projets/sorbier' },
  { num: '07', title: 'Fonderie Rivard', disciplines: ['Design graphique'], category: 'Design graphique · Signalétique', year: '2022', visual: 'rivard', href: '/projets/rivard' },
  { num: '08', title: 'Coop Habitat Lierre', disciplines: ['Identité visuelle'], category: 'Identité visuelle', year: '2021', visual: 'lierre', href: '/projets/lierre' },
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
  const slugOf = (href: string) => (href.startsWith('/projets/') ? href.slice('/projets/'.length) : undefined);
  const start = PROJECTS.findIndex((p) => slugOf(p.href) === slug);
  if (start < 0) return undefined;
  for (let i = 1; i < PROJECTS.length; i++) {
    const p = PROJECTS[(start + i) % PROJECTS.length];
    const s = slugOf(p.href);
    if (s && s !== slug && CASES[s]) return { title: p.title, slug: s, visual: p.visual };
  }
  return undefined;
}
