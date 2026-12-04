#!/usr/bin/env node
// Comprueba la coherencia trilingüe del código fuente (SPEC 07). Sin dependencias.
//  - casos: mismos ids y tipos de bloque en fr/en/es, para cada proyecto
//  - artículos: mismo translationKey, categoría, fecha y encabezados (##) en fr/en/es
//  - diccionarios: mismas claves en fr.ts, en.ts y es.ts; sin <script ni atributos on*
//  - marca REVIEW en cada archivo traducido y presencia en docs/i18n-review.md
//  - ningún rastro de "non traduit" ni TRANSLATED_LOCALES en src/
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const SRC = join(ROOT, 'src');
const LANGS = ['fr', 'en', 'es'];
const TRANSLATED = ['en', 'es'];
const errors = [];
const docPath = join(ROOT, 'docs', 'i18n-review.md');
const docText = existsSync(docPath) ? readFileSync(docPath, 'utf8') : '';
// La marca REVIEW es obligatoria mientras el archivo figure como «Pendiente» en docs/i18n-review.md.
const needsReview = (f) => new RegExp('`' + rel(f).split('\\').join('/').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '` \\| Pendiente').test(docText);
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const rel = (f) => relative(ROOT, f);
const read = (f) => readFileSync(f, 'utf8');

// --- Casos de estudio ------------------------------------------------------
const casesDir = join(SRC, 'config', 'projects');
const blockSig = (src) => [...src.matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]).join(',') + '|' + [...src.matchAll(/\btype:\s*'([^']+)'/g)].map((m) => m[1]).join(',');
const slugs = readdirSync(casesDir).filter((n) => statSync(join(casesDir, n)).isDirectory());
for (const slug of slugs) {
  const sigs = {};
  for (const l of LANGS) {
    const f = join(casesDir, slug, `${l}.ts`);
    if (!existsSync(f)) { errors.push(`caso ${slug}: falta ${l}.ts`); continue; }
    sigs[l] = blockSig(read(f));
    if (TRANSLATED.includes(l) && needsReview(f) && !/REVIEW:/.test(read(f))) errors.push(`${rel(f)}: falta la marca REVIEW`);
  }
  for (const l of TRANSLATED) if (sigs.fr && sigs[l] && sigs[l] !== sigs.fr) errors.push(`caso ${slug}: ids/tipos de bloque de ${l} difieren de fr`);
}

// --- Artículos -------------------------------------------------------------
const jDir = join(SRC, 'content', 'journal');
const front = (src, k) => src.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1]?.trim();
const headings = (src) => (src.match(/^## /gm) ?? []).length;
const byKey = {};
for (const l of LANGS) {
  const d = join(jDir, l);
  if (!existsSync(d)) { errors.push(`journal: falta la carpeta ${l}/`); continue; }
  for (const f of readdirSync(d).filter((n) => n.endsWith('.md'))) {
    const src = read(join(d, f));
    const key = front(src, 'translationKey');
    if (!key) { errors.push(`journal/${l}/${f}: falta translationKey`); continue; }
    (byKey[key] ??= {})[l] = { f, date: front(src, 'date'), category: front(src, 'category'), h: headings(src), minutes: front(src, 'readingMinutes') };
    if (TRANSLATED.includes(l) && needsReview(join(d, f)) && !/REVIEW:/.test(src)) errors.push(`journal/${l}/${f}: falta la marca REVIEW`);
  }
}
for (const [key, v] of Object.entries(byKey)) {
  for (const l of LANGS) if (!v[l]) errors.push(`journal: "${key}" no existe en ${l}`);
  for (const l of TRANSLATED) {
    if (!v.fr || !v[l]) continue;
    for (const k of ['date', 'category', 'minutes', 'h']) if (v[l][k] !== v.fr[k]) errors.push(`journal: "${key}" (${l}) difiere de fr en ${k} (${v[l][k]} vs ${v.fr[k]})`);
  }
}

// --- Diccionarios ------------------------------------------------------------
// Claves aplanadas por análisis léxico simple del literal de objeto.
function keysOf(src) {
  const out = [];
  const stack = [];
  const re = /([A-Za-z_][\w]*|"[^"]+"|'[^']+')\s*:\s*(\{|\[|)/g;
  let m;
  let depth = 0;
  // Recorre token a token: abre/cierra llaves para mantener la ruta.
  const tokens = src.matchAll(/([A-Za-z_]\w*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')\s*:\s*|[{}\[\]]|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g);
  const path = [];
  const kinds = [];
  let pendingKey = null;
  for (const t of tokens) {
    const s = t[0];
    if (t[1] !== undefined) { pendingKey = t[1].replace(/^["']|["']$/g, ''); continue; }
    if (s === '{' || s === '[') {
      if (pendingKey !== null) { path.push(pendingKey); kinds.push(s); out.push(path.join('.') + (s === '[' ? '[]' : '')); pendingKey = null; }
      else kinds.push(null);
    } else if (s === '}' || s === ']') {
      const k = kinds.pop();
      if (k !== null && k !== undefined) path.pop();
    } else if (pendingKey !== null) {
      out.push([...path, pendingKey].join('.'));
      pendingKey = null;
    }
  }
  return out.sort();
}
const dict = {};
for (const l of LANGS) {
  const f = join(SRC, 'i18n', 'ui', `${l}.ts`);
  const src = read(f);
  dict[l] = keysOf(src.slice(src.indexOf('{', src.indexOf('= {'))));
  if (TRANSLATED.includes(l) && needsReview(f) && !/REVIEW:/.test(src)) errors.push(`${rel(f)}: falta la marca REVIEW`);
  if (/<script/i.test(src) || /\son\w+\s*=/i.test(src)) errors.push(`${rel(f)}: contiene <script o atributos on*`);
}
for (const l of TRANSLATED) {
  const a = new Set(dict.fr), b = new Set(dict[l]);
  for (const k of a) if (!b.has(k)) errors.push(`diccionario ${l}: falta la clave ${k}`);
  for (const k of b) if (!a.has(k)) errors.push(`diccionario ${l}: clave sobrante ${k}`);
}

// --- Restos prohibidos -------------------------------------------------------
for (const f of walk(SRC).filter((f) => /\.(astro|ts|md)$/.test(f))) {
  const src = read(f);
  if (/non traduit/i.test(src) || /TRANSLATED_LOCALES/.test(src)) errors.push(`${rel(f)}: rastro de "non traduit" / TRANSLATED_LOCALES`);
}

// --- docs/i18n-review.md -----------------------------------------------------
const docF = join(ROOT, 'docs', 'i18n-review.md');
if (!existsSync(docF)) errors.push('docs/i18n-review.md no existe');
else {
  const doc = read(docF);
  const translated = walk(SRC).filter((f) => {
    const r = rel(f).split('\\').join('/');
    return /^src\/(config\/projects\/[^/]+\/(en|es)\.ts|content\/journal\/(en|es)\/.+\.md|i18n\/ui\/(en|es)\.ts)$/.test(r);
  });
  for (const f of translated) if (!doc.includes(rel(f).split('\\').join('/'))) errors.push(`docs/i18n-review.md no lista ${rel(f)}`);
}

if (errors.length) {
  console.error(`check-i18n: ${errors.length} problema(s)\n` + errors.map((e) => `  ✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`check-i18n: OK (${slugs.length} casos, ${Object.keys(byKey).length} artículos, ${dict.fr.length} claves)`);
