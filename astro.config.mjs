// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';
import { loadEnv } from 'vite';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// URL publique du site (canoniques, Open Graph, sitemap). À définir au déploiement.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

/**
 * Ajoute au sitemap les alternatives de langue (xhtml:link) en lisant les <link rel="alternate" hreflang>
 * de chaque page construite : les URLs sont traduites par langue, donc l'appariement automatique de
 * @astrojs/sitemap (même chemin sous un préfixe de langue) ne les relierait pas.
 */
/** @returns {import('astro').AstroIntegration} */
const sitemapAlternates = () => ({
  name: 'sitemap-alternates',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      /** @type {(d: string) => string[]} */
      const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
      const files = walk(root);
      /** @type {Map<string, Array<{ lang: string; href: string }>>} */
      const alternates = new Map();
      for (const f of files.filter((f) => f.endsWith('.html'))) {
        const html = readFileSync(f, 'utf8');
        const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/)?.[1];
        const links = [...html.matchAll(/<link[^>]*rel="alternate"[^>]*hreflang="([^"]*)"[^>]*href="([^"]*)"/g)].map((m) => ({ lang: m[1], href: m[2] }));
        if (canonical && links.length) alternates.set(canonical, links);
      }
      for (const f of files.filter((f) => /sitemap-\d+\.xml$/.test(f))) {
        let xml = readFileSync(f, 'utf8');
        if (!xml.includes('xmlns:xhtml')) xml = xml.replace('<urlset ', '<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml" ');
        xml = xml.replace(/<url><loc>([^<]+)<\/loc>/g, (m, loc) => {
          const links = alternates.get(loc);
          if (!links) return m;
          return m + links.map((l) => `<xhtml:link rel="alternate" hreflang="${l.lang}" href="${l.href}"/>`).join('');
        });
        writeFileSync(f, xml);
      }
    },
  },
});

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || SITE_URL || 'http://localhost:4321',
  // Site prérendu ; seule la route /api/contact s'exécute à la demande (serveur Node).
  adapter: node({ mode: 'standalone' }),
  integrations: [
    sitemap({
      // La 404 est déjà exclue par Astro ; on écarte aussi la galerie, les prototypes et les pages 2..N du Journal (noindex).
      filter: (page) => !/\/(galerie|gallery|galeria)\/?$/.test(page) && !/\/(prototype|prototipo)\/?$/.test(page) && !/\/(journal|diario)\/(page|pagina)\/\d+\/?$/.test(page),
    }),
    sitemapAlternates(),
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
