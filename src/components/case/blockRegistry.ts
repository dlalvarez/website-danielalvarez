import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { Block, BlockType } from '../../types';

import TextBlock from './blocks/TextBlock.astro';
import FigureBlock from './blocks/FigureBlock.astro';
import GalleryBlock from './blocks/GalleryBlock.astro';
import QuoteBlock from './blocks/QuoteBlock.astro';
import VideoBlock from './blocks/VideoBlock.astro';

import Logo from './ombelle/Logo.astro';
import Palette from './ombelle/Palette.astro';
import Specimen from './ombelle/Specimen.astro';
import Applications from './ombelle/Applications.astro';

import Metrics from './veriane/Metrics.astro';
import BeforeAfter from './veriane/BeforeAfter.astro';
import Prototype from './veriane/Prototype.astro';

import PosterSeries from './lisiere/PosterSeries.astro';
import TiltGrid from './nuit-oblique/TiltGrid.astro';
import CoverSystem from './basse-ville/CoverSystem.astro';
import RangeLineup from './sorbier/RangeLineup.astro';
import WayfindingMap from './rivard/WayfindingMap.astro';
import LogoLockups from './lierre/LogoLockups.astro';

export interface BlockEntry {
  component: AstroComponentFactory;
  /** true : composant à medida sans props, rendu dans un `BlockShell` (section + en-tête numéroté). */
  shell?: boolean;
}

export const blockRegistry: Record<BlockType, BlockEntry> = {
  text: { component: TextBlock },
  figure: { component: FigureBlock },
  gallery: { component: GalleryBlock },
  quote: { component: QuoteBlock },
  video: { component: VideoBlock },

  logo: { component: Logo, shell: true },
  palette: { component: Palette, shell: true },
  specimen: { component: Specimen, shell: true },
  applications: { component: Applications, shell: true },

  metrics: { component: Metrics, shell: true },
  beforeAfter: { component: BeforeAfter, shell: true },
  prototype: { component: Prototype, shell: true },

  posterSeries: { component: PosterSeries, shell: true },
  tiltGrid: { component: TiltGrid, shell: true },
  coverSystem: { component: CoverSystem, shell: true },
  rangeLineup: { component: RangeLineup, shell: true },
  wayfindingMap: { component: WayfindingMap, shell: true },
  logoLockups: { component: LogoLockups, shell: true },
};

/** Résout l'entrée du registre ; échoue le build en nommant le cas et le bloc si le type est inconnu. */
export function resolveBlock(slug: string, block: Block): BlockEntry {
  const entry = (blockRegistry as Partial<Record<string, BlockEntry>>)[block.type];
  if (!entry) {
    throw new Error(`Type de bloc non enregistré « ${block.type} » (cas « ${slug} », bloc « ${block.id} »)`);
  }
  return entry;
}
