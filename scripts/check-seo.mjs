#!/usr/bin/env node
// Vérifie les métadonnées SEO du site construit (dist/). Sans dépendances.
// Contrôle par page : <title>, description (70–160 car., unique), canonique absolue,
// og:title/description/type/url/image (image absolue), twitter:card, robots,
// cohérence robots ↔ sitemap. Avec NODE_ENV=production, échoue si une canonique pointe vers localhost.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = join(process.cwd(), 'dist', 'client');
if (!existsSync(DIST)) {
  console.error("check-seo: dist/client/ introuvable. Lancer `npm run build` d'abord.");
  process.exit(2);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function metaContent(html, attr, name) {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const a = tag.match(new RegExp(`\\s${attr}\\s*=\\s*"([^"]*)"`, 'i'));
    if (a && a[1] === name) {
      const c = tag.match(/\scontent\s*=\s*"([^"]*)"/i);
      return c ? decode(c[1]) : '';
    }
  }
  return undefined;
}

const isAbsolute = (u) => /^https?:\/\/[^/]+/i.test(u ?? '');
const normalize = (u) => (u.endsWith('/') || /\.[a-z0-9]+$/i.test(u) ? u : `${u}/`);

// URLs présentes dans le sitemap.
const inSitemap = new Set();
for (const f of walk(DIST).filter((f) => /sitemap-\d+\.xml$/.test(f))) {
  for (const [, loc] of readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) inSitemap.add(normalize(decode(loc)));
}
if (!inSitemap.size) console.warn('check-seo: aucun sitemap-N.xml trouvé dans dist/client/.');

const errors = [];
const seenDescriptions = new Map();
const prod = process.env.NODE_ENV === 'production';

for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const rel = relative(DIST, file).split(sep).join('/');
  const html = readFileSync(file, 'utf8');
  const fail = (msg) => errors.push(`${rel}: ${msg}`);

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
  if (!title) fail('<title> manquant');

  const description = metaContent(html, 'name', 'description');
  if (!description) fail('meta description manquante');
  else {
    if (description.length < 70 || description.length > 160) fail(`description de ${description.length} car. (attendu 70–160)`);
    if (seenDescriptions.has(description)) fail(`description répétée (aussi dans ${seenDescriptions.get(description)})`);
    else seenDescriptions.set(description, rel);
  }

  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*>/i)?.[0]?.match(/href="([^"]*)"/i)?.[1];
  if (!canonical) fail('link canonical manquant');
  else {
    if (!isAbsolute(canonical)) fail(`canonique non absolue : ${canonical}`);
    if (prod && /localhost/.test(canonical)) fail(`canonique vers localhost en production : ${canonical} (définir SITE_URL)`);
  }

  for (const p of ['og:title', 'og:description', 'og:type', 'og:url', 'og:image']) {
    if (!metaContent(html, 'property', p)) fail(`${p} manquant`);
  }
  const ogUrl = metaContent(html, 'property', 'og:url');
  if (ogUrl && canonical && ogUrl !== canonical) fail(`og:url (${ogUrl}) différent de la canonique (${canonical})`);
  const ogImage = metaContent(html, 'property', 'og:image');
  if (ogImage && !isAbsolute(ogImage)) fail(`og:image non absolue : ${ogImage}`);
  if (!metaContent(html, 'name', 'twitter:card')) fail('twitter:card manquant');

  const robots = metaContent(html, 'name', 'robots');
  if (!robots) fail('meta robots manquante');
  else if (canonical && inSitemap.size) {
    const noindex = /noindex/i.test(robots);
    const listed = inSitemap.has(normalize(canonical));
    if (noindex && listed) fail('noindex mais présente dans le sitemap');
    if (!noindex && !listed) fail('indexable mais absente du sitemap');
  }
}

if (errors.length) {
  console.error(`check-seo: ${errors.length} problème(s)\n` + errors.map((e) => `  ✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`check-seo: OK (${seenDescriptions.size} pages)`);
