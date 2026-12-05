// Génère site/index.html, site/en/index.html et site/es/index.html à partir de
// site/assets/js/texts.js et des mesures précalculées de tools/metrics.json.
// Facultatif : les fichiers générés sont versionnés. Usage : node coming-soon/tools/build.mjs

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { T, LANGS, PATHS, ENDPOINT, SITE_URL, description } from '../site/assets/js/texts.js';
import { mesure } from '../site/assets/js/guides.js';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..', 'site');
// metrics.json : mesures relevées dans un navigateur avec la vraie police (voir README).
// Absent : valeurs de repli de mesure(), comme le tableau avant chargement de la police.
let metrics = {};
try { metrics = JSON.parse(await readFile(join(here, 'metrics.json'), 'utf8')); } catch (e) {}
for (const l of LANGS) metrics[l] ??= mesure(T[l].mot);

// Liens du pied de page : à compléter (le tableau les laisse en « # »).
const LINKS = { instagram: '#', linkedin: '#' };
const MAIL = 'hola@danielalvarez.ca';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(lang) {
  const t = T[lang];
  const g = metrics[lang];
  const url = SITE_URL + PATHS[lang];
  const alt = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}${PATHS[l]}">`).join('\n');
  const ogAlt = LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${T[l].meta.locale}">`).join('\n');
  const langLinks = LANGS.map((l) => `<a href="${PATHS[l]}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('');
  const steps = t.etapes.map(([nom, statut, n]) => `<li class="st-${n}"><span class="e-nom">${esc(nom)}</span><span class="e-st"><span class="e-statut">${esc(statut)}</span><span class="e-sq" aria-hidden="true"></span></span></li>`).join('\n');

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(description(lang))}">
<link rel="canonical" href="${url}">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">
<meta name="theme-color" content="#F7F5F0">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Daniel Alvarez">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(description(lang))}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}/img/og-${lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.mot)} — Daniel Alvarez">
<meta property="og:locale" content="${t.meta.locale}">
${ogAlt}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/img/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/instrument-serif-400-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/bientot.css">
<link rel="modulepreload" href="/assets/js/texts.js">
<link rel="modulepreload" href="/assets/js/guides.js">
<script type="module" src="/assets/js/bientot.js"></script>
</head>
<body>
<div class="root">

<svg class="crop crop-tl" aria-hidden="true" viewBox="0 0 20 20"><path d="M0 8 H8 V0"/></svg>
<svg class="crop crop-tr" aria-hidden="true" viewBox="0 0 20 20"><path d="M20 8 H12 V0"/></svg>
<svg class="crop crop-bl" aria-hidden="true" viewBox="0 0 20 20"><path d="M0 12 H8 V20"/></svg>
<svg class="crop crop-br" aria-hidden="true" viewBox="0 0 20 20"><path d="M20 12 H12 V20"/></svg>

<header class="top">
<span class="serif wordmark">Daniel Alvarez</span>
<div class="proof hide-m">
<svg class="reg" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M11 0 V22 M0 11 H22"/><circle class="reg-dot" cx="11" cy="11" r="2.2"/></svg>
<span class="lbl" data-t="epreuve">${esc(t.epreuve)}</span>
</div>
<nav class="lang" aria-label="Langue / Language / Idioma">${langLinks}</nav>
</header>

<main class="cols">
<div class="lead">
<p class="lbl etat fade"><span class="dot" aria-hidden="true"></span><span data-t="etat">${esc(t.etat)}</span></p>
<div class="mot-box">
<svg viewBox="${g.vb}" width="100%" height="100%" role="img" aria-label="${esc(t.mot)}" data-t-label="mot">
<line class="gl d05 g-cap" x1="0" x2="${g.W}" y1="${g.yCap}" y2="${g.yCap}"/>
<line class="gl d15 g-x dash" x1="0" x2="${g.W}" y1="${g.yX}" y2="${g.yX}"/>
<line class="gl d25 g-base" x1="0" x2="${g.W}" y1="${g.y0}" y2="${g.y0}"/>
<line class="gl d35 g-desc dash" x1="0" x2="${g.W}" y1="${g.yD}" y2="${g.yD}"/>
<line class="gv d30 g-start" x1="${g.tx}" x2="${g.tx}" y1="0" y2="${g.H}"/>
<line class="gv d40 g-end" x1="${g.tEnd}" x2="${g.tEnd}" y1="0" y2="${g.H}"/>
<text class="mot" x="${g.tx}" y="${g.y0}" data-t="mot">${esc(t.mot)}</text>
<circle class="fade d140 g-circle" cx="${g.cx}" cy="${g.cy}" r="${g.r}"/>
</svg>
<span class="glab gl d60 l-cap" aria-hidden="true" data-t="cap">${esc(t.cap)}</span>
<span class="glab gl d70 l-x hide-m" aria-hidden="true" data-t="xh">${esc(t.xh)}</span>
<span class="glab gl d80 l-base" aria-hidden="true" data-t="base">${esc(t.base)}</span>
<span class="glab gl d90 l-desc hide-m" aria-hidden="true" data-t="desc">${esc(t.desc)}</span>
<span class="l-note fade d150" data-t="note">${esc(t.note)}</span>
</div>
<h1 class="serif titre fade d90" data-t="titre">${esc(t.titre)}</h1>
<p class="texte fade d100" data-t="texte">${esc(t.texte)}</p>
</div>

<aside class="side">
<div class="stamp">
<span class="stamp-t" data-t="bat">${esc(t.bat)}</span>
<span class="stamp-row"><span><span data-t="visa">${esc(t.visa)}</span> : D.A.</span><span class="stamp-wait"><span class="stamp-box" aria-hidden="true"></span><span data-t="attente">${esc(t.attente)}</span></span></span>
</div>

<section class="progress fade d110" aria-labelledby="av">
<h2 id="av" class="lbl"><span data-t="avancement">${esc(t.avancement)}</span><span class="count">3 / 5</span></h2>
<div class="bar" aria-hidden="true"><span class="gl d130"></span></div>
<ul class="etapes">
${steps}
</ul>
</section>

<section class="notify fade d120" aria-labelledby="pv">
<form class="notify-form" action="${ENDPOINT}" data-endpoint="${ENDPOINT}" method="post">
<label id="pv" for="mail" data-t="prevenir">${esc(t.prevenir)}</label>
<div class="field">
<input id="mail" name="email" class="inp" type="email" autocomplete="email" inputmode="email" placeholder="nom@exemple.ca" required aria-invalid="false" aria-describedby="pvm">
<button type="submit" class="go" aria-busy="false"><span class="go-label">${esc(t.btn)}</span> <span aria-hidden="true">→</span></button>
</div>
<span id="pvm" class="msg" aria-live="polite">${esc(t.aide)}</span>
<input type="hidden" name="lang" value="${lang}">
<div class="hp" aria-hidden="true"><label for="website">Website</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
</form>
<p id="ok" class="ok" role="status" tabindex="-1"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.4 L6.4 11.6 L13 4.6"/></svg><span class="ok-text">${esc(t.ok)}</span></p>
</section>
</aside>
</main>

<footer class="foot">
<div class="colorbar-wrap">
<div class="colorbar" aria-hidden="true"><span class="c1"></span><span class="c2"></span><span class="c3"></span><span class="c4"></span><span class="c5"></span><span class="c6"></span><span class="c7"></span></div>
<span class="mut colorbar-cap" data-t="barre">${esc(t.barre)}</span>
</div>
<nav class="contact" aria-label="Contact">
<a class="mail" href="mailto:${MAIL}">${MAIL}</a>
<a href="${LINKS.instagram}">Instagram</a>
<a href="${LINKS.linkedin}">LinkedIn</a>
<span class="mut">Montréal<span class="clock" hidden> · <time></time></span></span>
</nav>
</footer>
</div>
</body>
</html>
`;
}

for (const lang of LANGS) {
  const dir = join(site, PATHS[lang]);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), page(lang));
}

// Bloc CSS des mesures : sans JS, chaque langue garde des guides exactes.
const cssPath = join(site, 'assets', 'css', 'bientot.css');
const css = await readFile(cssPath, 'utf8');
const block = LANGS.map((l) => {
  const g = metrics[l];
  const s = `html[lang="${l}"]`;
  return `${s} .mot-box{aspect-ratio:${g.ar};--ar:${(g.W / g.H).toFixed(4)}}${s} .l-cap{top:${g.pCap}}${s} .l-x{top:${g.pX}}${s} .l-base{top:${g.pBase}}${s} .l-desc{top:${g.pD}}${s} .l-note{left:${g.pNoteL};top:${g.pNoteT}}`;
}).join('\n');
await writeFile(cssPath, css.replace(/\/\* @metrics:start \*\/[\s\S]*\/\* @metrics:end \*\//, `/* @metrics:start */\n${block}\n/* @metrics:end */`));
console.log('OK:', LANGS.map((l) => PATHS[l]).join(' '));
