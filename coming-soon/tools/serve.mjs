// Serveur local : fichiers de site/ + faux webhook n8n sur POST /webhook/bientot.
// Envoie les mêmes en-têtes de sécurité que l'exemple Nginx (CSP sans inline).
// Usage : node coming-soon/tools/serve.mjs [port]   (MOCK=fail pour simuler une erreur)

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize, extname } from 'node:path';

const tools = dirname(fileURLToPath(import.meta.url));
const root = join(tools, '..', 'site');
const port = Number(process.argv[2] || 8080);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };
const SECURITY = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/webhook/bientot') {
    if (req.method !== 'POST') { res.writeHead(405).end(); return; }
    let body = '';
    for await (const chunk of req) body += chunk;
    console.log('[webhook]', req.headers['content-type'], body);
    if (process.env.MOCK === 'fail') { res.writeHead(500, { 'Content-Type': 'application/json' }).end('{"ok":false}'); return; }
    if ((req.headers['content-type'] || '').startsWith('application/x-www-form-urlencoded')) {
      const lang = new URLSearchParams(body).get('lang');
      const path = { en: '/en/', es: '/es/' }[lang] || '/';
      res.writeHead(303, { Location: path + '#ok' }).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"ok":true}');
    return;
  }
  let path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  if (path.endsWith('/')) path += 'index.html';
  const base = path.startsWith('/tools/') ? join(tools, '..') : root; // gabarits OG et favicon
  const file = join(base, path);
  try {
    if (!file.startsWith(base) || !(await stat(file)).isFile()) throw new Error();
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', ...SECURITY }).end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain', ...SECURITY }).end('404');
  }
}).listen(port, () => console.log(`http://localhost:${port}/`));
