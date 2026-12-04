// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// URL publique du site (canoniques, Open Graph, sitemap). À définir au déploiement.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || SITE_URL || 'http://localhost:4321',
  integrations: [
    sitemap({
      // La 404 est déjà exclue par Astro ; on écarte aussi la galerie, les prototypes et les pages 2..N du Journal (noindex).
      filter: (page) => !/\/galerie\/?$/.test(page) && !/\/prototype\/?$/.test(page) && !/\/journal\/page\/\d+\/?$/.test(page),
    }),
  ],
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  // Texte du Journal : guillemets et apostrophes droits, comme dans la maquette.
  markdown: { smartypants: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
