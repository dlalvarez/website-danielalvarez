# Modo construcción («Bientôt») / modo producción

El sitio Astro tiene un interruptor, la variable **`SITE_MODE`**:

| Valor | Lo que ve el visitante |
| --- | --- |
| `construction` | La página de espera «Bientôt» en `/`, `/en` y `/es`. Cualquier otra URL lleva a la página de espera de su idioma (`/en/...` → `/en`, `/es/...` → `/es`, resto → `/`). |
| `production` o sin valor | El sitio completo. |

Es el mismo sitio y el mismo código: el valor solo decide qué páginas se generan al construir.

## En Vercel

1. **Settings → Environment Variables** del proyecto.
2. Añade `SITE_MODE` con el valor `construction` o `production`.
   Consejo: márcalo solo para el entorno **Production**. Así las vistas previas (Preview) de cada rama
   siguen mostrando el sitio completo para revisarlo.
3. Para el formulario «Me prévenir», define también (son las mismas del formulario de contacto):
   - `RESEND_API_KEY`: clave de Resend.
   - `CONTACT_FROM`: remitente, p. ej. `Daniel Alvarez <hola@danielalvarez.ca>`. El dominio tiene que estar
     verificado en Resend.
   - `CONTACT_TO`: correo de Daniel, que recibe cada inscripción.
4. **Deployments** → último despliegue → **⋯ → Redeploy**. El valor se lee al construir: sin un nuevo
   despliegue no cambia nada.

Para abrir el sitio: `SITE_MODE=production` y Redeploy. Para volver a la página de espera:
`SITE_MODE=construction` y Redeploy.

## En local

Añade la línea a `.env` (en la raíz del repo, no se versiona):

```sh
SITE_MODE=construction
```

Después reinicia `npm run dev`. `.env` solo se lee al arrancar.

Para probar sin tocar `.env`: `SITE_MODE=construction npm run dev`. Para probar la build:
`SITE_MODE=construction npm run build && npm run preview`.

## Qué pasa cuando alguien deja su correo

1. El visitante escribe su correo y pulsa «Me prévenir».
2. El navegador lo envía a `POST /api/bientot` (`src/pages/api/bientot.ts`).
3. La ruta comprueba el origen, el tamaño, el honeypot, el formato del correo y un límite de 5 envíos por
   hora y por IP.
4. Envía a `CONTACT_TO` un correo de Resend:
   - **Asunto:** «Bientôt — nom@exemple.ca veut être prévenu à l’ouverture».
   - **Contenido:** el correo, el idioma y la fecha (hora de Montréal).
   - **Reply-To:** la persona que se inscribió.
5. El visitante ve el mensaje de éxito. Si falta alguna variable o Resend falla, ve el mensaje de error y
   puede reintentar.

Sin JavaScript, el formulario se envía igual y la página vuelve con el mensaje de éxito (`#ok`).

En modo `production`, `/api/bientot` responde 404.

## Archivos

| Archivo | Papel |
| --- | --- |
| `astro.config.mjs` | Declara `SITE_MODE` (`astro:env`). En Vercel usa `@astrojs/vercel` (las rutas `/api/*` pasan a ser funciones); fuera de Vercel, `@astrojs/node`. En construcción, el sitemap solo lista las 3 páginas. |
| `src/i18n/pages.ts` | En construcción, `allPages()` genera solo la vista `Bientot` en las tres lenguas. |
| `src/views/Bientot.astro` | La página (tablero Claude Design `project/Bientot.dc.html`). |
| `src/i18n/ui/{fr,en,es}.ts` → `bientot` | Textos. |
| `src/scripts/bientot.js`, `src/scripts/bientot-guides.js` | Guías tipográficas medidas con `canvas.measureText()`, idioma recordado, hora de Montréal y formulario. |
| `src/config/bientot-metrics.json` | Medidas de las guías tomadas con la fuente real (se usan antes de que cargue el JS). |
| `src/pages/404.astro` + `src/components/BientotRedirect.astro` | En construcción, redirigen cualquier URL desconocida a la página de espera de su idioma. |
| `src/pages/api/bientot.ts` | Envío del correo por Resend. |
| `public/bientot/og-{fr,en,es}.png` | Imágenes para compartir (Open Graph). |

## Pendiente

- Las URL de Instagram y LinkedIn vienen de `src/config/site.ts`, donde siguen marcadas como provisionales.
- `envoi` y `reseau` (estado «enviando» y error de envío) no existen en el tablero. `envoi` FR viene de
  Componentes; el resto de esos textos es nuevo.
- El favicon del sitio sigue siendo el de Astro; Fundamentos define un monograma «DA».
