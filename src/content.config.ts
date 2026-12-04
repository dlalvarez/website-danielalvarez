import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '**/*.md' }),
  schema: z.object({
    translationKey: z.string(),                 // identique dans les trois langues
    title: z.string(),
    description: z.string(),                    // chapô
    date: z.coerce.date(),
    category: z.enum(['methode', 'typographie', 'matiere', 'couleur', 'coulisses']),
    readingMinutes: z.number().int().positive(),
    hero: z.discriminatedUnion('kind', [
      z.object({ kind: z.literal('construction'), caption: z.string() }),
      z.object({ kind: z.literal('specimen'),     caption: z.string() }),
      z.object({ kind: z.literal('questions'),    caption: z.string(), lines: z.array(z.string()) }),
      z.object({ kind: z.literal('palette'),      caption: z.string() }),
      z.object({ kind: z.literal('photo'),        caption: z.string(), label: z.string() }),
      z.object({ kind: z.literal('visuel'),       caption: z.string(), visual: z.string() }),
    ]),
    note: z.string().optional(),                // mention finale en bas d'article
  }),
});
export const collections = { journal };
