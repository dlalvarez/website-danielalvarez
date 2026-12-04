// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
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
