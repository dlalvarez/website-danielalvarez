# Page d'attente « Bientôt » — danielalvarez.ca

Página estática (HTML + CSS + JS vanilla, sin framework ni build obligatorio) traducida del
lienzo de Claude Design (`project/Bientot.dc.html` y `project/Bientot-m.dc.html`).
Trilingüe: `/` (FR), `/en/`, `/es/`.

```
coming-soon/
├── site/                     ← lo que se publica (raíz del servidor web)
│   ├── index.html            FR
│   ├── en/index.html         EN
│   ├── es/index.html         ES
│   ├── assets/css/bientot.css
│   ├── assets/js/texts.js    textos FR/EN/ES + configuración (endpoint, URL del sitio)
│   ├── assets/js/guides.js   medición de las guías con canvas.measureText()
│   ├── assets/js/bientot.js  idioma, formulario, hora de Montréal
│   ├── assets/fonts/         Instrument Serif 400 (+ itálica), Inter 400/500/600 en WOFF2 + licencias OFL
│   └── img/                  favicon.svg, favicon-32.png, apple-touch-icon.png, og-{fr,en,es}.png
└── tools/
    ├── build.mjs             regenera los 3 HTML desde texts.js (opcional)
    ├── metrics.json          medidas de las guías tomadas en el navegador con la fuente real
    ├── serve.mjs             servidor local + webhook simulado + cabeceras CSP
    └── og.html/.css/.js      plantilla de las imágenes Open Graph 1200×630
```

Los HTML generados están versionados: para publicar basta con copiar `site/`.
Las rutas de los assets son absolutas (`/assets/...`), así que `site/` debe servirse en la raíz del dominio.

## Servir en local

```sh
node coming-soon/tools/serve.mjs          # http://localhost:8080/  (webhook simulado: responde 200)
MOCK=fail node coming-soon/tools/serve.mjs   # simula un error del webhook (estado «error de red»)
```

`serve.mjs` envía la misma CSP que el ejemplo de Nginx, así que también sirve para comprobar que nada
inline queda bloqueado. Cualquier servidor estático sirve (`python3 -m http.server -d coming-soon/site 8080`),
pero entonces el POST del formulario devuelve error porque no hay webhook.

## Endpoint del formulario

Por defecto el formulario envía a **`/webhook/bientot`** (mismo origen; Nginx lo pasa a n8n, ver más abajo).
Así `connect-src 'self'` y `form-action 'self'` bastan en la CSP.

Para cambiarlo:

1. Edita `ENDPOINT` en `site/assets/js/texts.js`.
2. Ejecuta `node coming-soon/tools/build.mjs`, que reescribe `action` y `data-endpoint` en los 3 HTML.
   Sin Node, cambia a mano `action="…"` y `data-endpoint="…"` en los tres `index.html`.

Si el webhook vive en otro dominio, añádelo a `connect-src` y `form-action` en la CSP y activa CORS en n8n.

### Lo que recibe el webhook de n8n

**Con JavaScript** (caso normal): `POST`, `Content-Type: application/json`

```json
{ "email": "nom@exemple.ca", "lang": "fr" }
```

- `lang` vale `fr`, `en` o `es`.
- La página trata cualquier respuesta 2xx como éxito; cualquier otra respuesta, un fallo de red o 10 s sin
  respuesta muestran el mensaje de error, y el botón sirve para reintentar.
- Si el honeypot está relleno, el navegador no envía nada y muestra un éxito simulado.

**Sin JavaScript**: `POST` nativo, `Content-Type: application/x-www-form-urlencoded`

```
email=nom%40exemple.ca&lang=fr&website=
```

- `website` es el honeypot: **descarta la petición si no está vacío**.
- Responde con una redirección `303` a la página del idioma con `#ok`
  (`Location: /#ok`, `/en/#ok` o `/es/#ok`). La página muestra entonces el mensaje de éxito solo con CSS
  (`:target`).

Flujo n8n sugerido: *Webhook* (POST, `Respond: Using 'Respond to Webhook' node`) → *IF* `website` no vacío
→ responder sin guardar → si no, validar el email con el mismo regex (`^[^@\s]+@[^@\s]+\.[^@\s]{2,}$`),
guardar → *IF* `{{$json.headers["content-type"]}}` empieza por `application/json` → *Respond to Webhook*
200 JSON `{ "ok": true }`; si no → *Respond to Webhook* con código 303 y cabecera
`Location: {{ {fr:'/',en:'/en/',es:'/es/'}[$json.body.lang] || '/' }}#ok`.

## Nginx

```nginx
limit_req_zone $binary_remote_addr zone=bientot:10m rate=5r/m;

server {
    listen 443 ssl;
    http2 on;
    server_name danielalvarez.ca;
    # ssl_certificate / ssl_certificate_key …

    root /var/www/danielalvarez.ca/site;
    index index.html;
    charset utf-8;

    gzip on;
    gzip_comp_level 6;
    gzip_types text/css application/javascript text/javascript image/svg+xml application/json;

    add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

    location / {
        try_files $uri $uri/ =404;
        add_header Cache-Control "no-cache" always;
        # add_header en un location sustituye a los del server: se repiten
        add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'" always;
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        add_header X-Content-Type-Options "nosniff" always;
    }

    # Las fuentes no cambian de nombre: caché larga
    location /assets/fonts/ {
        add_header Cache-Control "public, max-age=31536000, immutable" always;
        add_header X-Content-Type-Options "nosniff" always;
    }

    # CSS/JS/imagenes sin hash en el nombre: caché de 7 días + revalidación
    location ~* ^/(assets/(css|js)|img)/ {
        add_header Cache-Control "public, max-age=604800, must-revalidate" always;
        add_header X-Content-Type-Options "nosniff" always;
    }

    # Webhook n8n en el mismo origen
    location = /webhook/bientot {
        limit_except POST { deny all; }
        limit_req zone=bientot burst=3 nodelay;
        client_max_body_size 2k;
        proxy_pass http://127.0.0.1:5678/webhook/bientot;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

server {
    listen 80;
    server_name danielalvarez.ca;
    return 301 https://$host$request_uri;
}
```

Si cambias el nombre de `bientot.css` o de los `.js` en cada versión (o añades `?v=`), puedes pasarlos
también a `immutable`.

## Mantenimiento

- **Textos:** `site/assets/js/texts.js` → `node coming-soon/tools/build.mjs`.
- **Guías sin JS:** cada HTML lleva las guías ya medidas (`tools/metrics.json` y un bloque generado al final
  de `bientot.css`); con JS se vuelven a medir tras `document.fonts.load()`. Si cambias la palabra o la
  fuente, vuelve a medir: con `serve.mjs` en marcha, en la consola del navegador ejecuta
  `const {mesure,fontReady}=await import('/assets/js/guides.js');const {T}=await import('/assets/js/texts.js');await fontReady();copy(JSON.stringify(Object.fromEntries(['fr','en','es'].map(l=>[l,mesure(T[l].mot)]))))`,
  pega el resultado en `tools/metrics.json` y ejecuta `build.mjs`.
- **Imágenes OG:** abre `http://localhost:8080/tools/og.html?lang=fr` (y `en`, `es`) a 1200×630 y captura.
- **Fuentes:** subset Latin-1 + Œ/œ + puntuación tipográfica (’ « » — … €) generado con `pyftsubset`
  a partir de `@fontsource/instrument-serif` y `@fontsource/inter`. Licencias en `site/assets/fonts/OFL-*.txt`.

## Pendiente de validar

- `envoi` y `reseau` (estado «enviando» y error de red) no existen en el tablero. `envoi` FR viene de
  Componentes («Envoi en cours…»); el resto de esos textos es nuevo (`texts.js`).
- Enlaces de Instagram y LinkedIn: el tablero los deja en `#` (constante `LINKS` en `tools/build.mjs`).
- `og:locale` ES = `es_ES` (supuesto).
