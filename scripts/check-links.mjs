#!/usr/bin/env node
// Vérifie les liens du site construit (dist/). Sans dépendances.
// Échoue si : href="#" (sauf exception), lien interne sans fichier dans dist/,
// ancre #id absente de la même page.
// Limitation : seuls les `id` présents dans le HTML statique comptent ; les ancres
// générées par JavaScript produiraient des faux positifs.
// Exception documentée : <a lang="en" href="#"> dans dist/journal/ (lien EN de « Lire en », SPEC 07).
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = join(process.cwd(), 'dist', 'client');
if (!existsSync(DIST)) {
  console.error('check-links: dist/client/ introuvable. Lancer `npm run build` d\'abord.');
  process.exit(2);
}

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decode(m[1] ?? m[2] ?? m[3]) : undefined;
};

function resolves(pathname) {
  const clean = decodeURI(pathname).replace(/^\//, '');
  const base = join(DIST, clean);
  if (!base.startsWith(DIST)) return false;
  return [base, join(base, 'index.html'), `${base}.html`].some((c) => existsSync(c) && statSync(c).isFile());
}

const errors = [];
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const rel = relative(DIST, file).split(sep).join('/');
  const html = readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => m[1] ?? m[2]));
  const isJournal = rel.startsWith('journal/');

  for (const [tag] of html.matchAll(/<(?:a|area|link)\b[^>]*>/gi)) {
    const href = attr(tag, 'href');
    if (href === undefined) continue;
    const fail = (msg) => errors.push(`${rel}: ${msg} → ${tag.slice(0, 120)}`);

    if (href === '#') {
      if (isJournal && attr(tag, 'lang') === 'en') continue;
      fail('href="#"');
    } else if (href.startsWith('#')) {
      if (!ids.has(decodeURIComponent(href.slice(1)))) fail(`ancre inexistante ${href}`);
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      const pathname = href.split(/[?#]/)[0];
      if (!resolves(pathname)) fail(`lien interne sans fichier ${pathname}`);
    }
  }
}

if (errors.length) {
  console.error(`check-links: ${errors.length} problème(s)\n` + errors.map((e) => `  ✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log('check-links: OK');
