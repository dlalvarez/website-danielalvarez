# SPEC 05 — SEO, fuentes autoalojadas y comprobación de tipos

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 02, SPEC 03
> **Date:** 2026-12-03
> **Objective:** Dotar al sitio de metadatos SEO y Open Graph por página, sitemap, robots, fuentes autoalojadas y `astro check` sin errores, con una comprobación automática en el build.

## Por qué existe este spec

Hoy el sitio no tiene `site` configurado, canónicas, Open Graph, sitemap ni `robots.txt`. Todas las páginas comparten la misma descripción por defecto. Las fuentes vienen de Google Fonts, lo que añade peticiones externas incompatibles con el mensaje "aucun témoin publicitaire" del formulario. No hay verificación de tipos. Este spec lo cierra una vez que existen las páginas dinámicas de los SPEC 01–03, porque sus metadatos salen del contenido.

## Scope

**In:**

- `site` en `astro.config.mjs`, leído de la variable de entorno `SITE_URL`.
- Componente `src/components/Seo.astro` con título, descripción, canónica, Open Graph, Twitter Card y `robots`.
- Nuevas props de `src/layouts/Layout.astro`: `image`, `type`, `noindex` (además de `title` y `description`).
- Descripción propia y única para cada página.
- Imagen OG estática `public/og-default.png` (1200×630).
- JSON-LD `Person` en la home y `Article` en los artículos del Journal.
- `@astrojs/sitemap` y `src/pages/robots.txt.ts`.
- Fuentes autoalojadas con `@fontsource/instrument-serif` y `@fontsource/inter`; eliminar Google Fonts.
- `@astrojs/check` y `typescript` como devDependencies, script `check` sin errores.
- Script `scripts/check-seo.mjs` y comando `npm run check:seo`.
- `.env.example` con `SITE_URL`.

**Out of scope (para specs futuros):**

- Imagen OG distinta por proyecto o artículo.
- `hreflang`, `<html lang>` dinámico y metadatos EN/ES (SPEC 07).
- Limpieza del CSS duplicado y de los estilos inline.
- Auditoría de accesibilidad y de rendimiento más allá de las fuentes.
- Analítica, RSS, manifest PWA, despliegue.
- Un dominio de producción real: queda configurable.

## Data model

```ts
// src/config/site.ts — añadidos
export const SITE = {
  // …
  ogImage: '/og-default.png',
  ogLocale: 'fr_CA',
  defaultDescription:
    'Portfolio de Daniel Alvarez, designer graphique à Montréal — identité visuelle, direction artistique, UX/UI.',
} as const;
```

```ts
// src/layouts/Layout.astro — props ampliadas
interface Props {
  title: string;
  description?: string;      // por defecto SITE.defaultDescription
  actif?: NavId;
  esIndispo?: boolean;
  bare?: boolean;
  image?: string;            // ruta absoluta desde la raíz; por defecto SITE.ogImage
  type?: 'website' | 'article';   // por defecto 'website'
  noindex?: boolean;         // por defecto false
  jsonLd?: Record<string, unknown>;
}
```

```js
// astro.config.mjs — lectura de SITE_URL
import { loadEnv } from 'vite';
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
// site: SITE_URL || 'http://localhost:4321'
```

Convenciones:

- Canónica = `new URL(Astro.url.pathname, Astro.site)`. Imagen OG absoluta = `new URL(image, Astro.site)`.
- Descripción: entre 70 y 160 caracteres, única por URL.
- De dónde sale la descripción: casos de estudio = `tagline` (completada); artículos = `description` del frontmatter; categorías = texto generado a partir de `JOURNAL_CATEGORIES`; páginas estáticas = texto escrito a mano en cada página.
- `noindex` en: `404`, `/galerie`, `/projets/<slug>/prototype`, y páginas de Journal con número mayor que 1.
- La página 404 no entra en el sitemap (Astro la excluye) y el filtro del sitemap descarta además `/galerie/` y los `prototype`.
- Las fuentes se importan en `Layout.astro`: Instrument Serif 400 normal y cursiva; Inter 400, 500, 600 y 800. Los nombres de familia siguen siendo `Instrument Serif` e `Inter`, porque las páginas los usan en CSS inline.

## Implementation plan

1. Instalar `@astrojs/sitemap` con `npx astro add sitemap` (o `npm install` y editar a mano). Comprobar que es compatible con la versión instalada de Astro. Añadir `site` leído de `SITE_URL` en `astro.config.mjs` y crear `.env.example` con `SITE_URL=`. Prueba: `npm run build` genera `dist/sitemap-index.xml`.
2. Generar `public/og-default.png` (1200×630, nombre, tagline y paleta de `DESIGN.md`) con cualquier herramienta local. Prueba: abrir el PNG y comprobar el tamaño.
3. Crear `src/components/Seo.astro` con título, descripción, canónica, Open Graph, Twitter Card, `robots` y `application/ld+json` opcional. Importarlo en `Layout.astro` y ampliar sus props.
4. Añadir `description` única a las páginas estáticas: home, `projets/index`, `a-propos`, `parcours`, `distinctions`, `galerie`, `contact`, `legal`, `journal/index`. Marcar `noindex` en `404` y `galerie`.
5. Pasar `description`, `type`, `image` y `noindex` desde las plantillas dinámicas: `projets/[slug]`, `projets/[slug]/prototype`, `journal/[slug]`, `journal/page/[page]`, `journal/categorie/[categorie]`.
6. Añadir JSON-LD `Person` en la home y `Article` en `journal/[slug]`.
7. Crear `src/pages/robots.txt.ts` (permite todo y enlaza `sitemap-index.xml` con `Astro.site`) y configurar el filtro del sitemap para excluir `/galerie/` y los `prototype`.
8. Instalar `@fontsource/instrument-serif` y `@fontsource/inter`, importar los pesos necesarios en `Layout.astro`, y quitar `preconnect` y la hoja de Google Fonts. Prueba: ninguna petición a `fonts.googleapis.com` ni `fonts.gstatic.com` en la pestaña de red.
9. Instalar `@astrojs/check` y `typescript` como devDependencies, añadir `"check": "astro check"` a `package.json` y corregir los errores que aparezcan hasta llegar a 0.
10. Escribir `scripts/check-seo.mjs` y `"check:seo": "node scripts/check-seo.mjs"`: recorre `dist/**/*.html` y comprueba título, descripción única, canónica absoluta, `og:image` absoluta y `robots` coherente. Falla si algo falta o se repite.
11. Actualizar `CLAUDE.md` con `npm run check`, `npm run check:seo` y `SITE_URL`.

## Acceptance criteria

- [x] `npm run build` termina sin errores y genera `dist/sitemap-index.xml` y `dist/robots.txt`.
- [x] `npm run check` (astro check) termina con 0 errores.
- [x] `npm run check:seo` termina con código 0.
- [x] Con `SITE_URL=https://ejemplo.test`, todas las canónicas y `og:url` empiezan por `https://ejemplo.test`.
- [x] Sin `SITE_URL`, el build funciona y usa `http://localhost:4321`.
- [x] Cada página HTML de `dist/` tiene `<title>`, `<meta name="description">` y `<link rel="canonical">`.
- [x] No hay dos páginas con la misma descripción.
- [x] Cada descripción tiene entre 70 y 160 caracteres.
- [x] Cada página tiene `og:title`, `og:description`, `og:type`, `og:url`, `og:image` y `twitter:card`.
- [x] `og:image` apunta a una URL absoluta y `public/og-default.png` mide 1200×630.
- [x] `404.html`, `/galerie/` y `/projets/veriane/prototype/` llevan `noindex` y no aparecen en el sitemap.
- [x] `dist/robots.txt` contiene la línea `Sitemap:` con la URL absoluta del sitemap.
- [x] La home contiene JSON-LD de tipo `Person` y los artículos del Journal de tipo `Article`, ambos con JSON válido.
- [x] `grep -rn 'googleapis\|gstatic' dist` no devuelve resultados.
- [x] El texto se renderiza con Instrument Serif e Inter servidas desde `dist/_astro/`.
- [x] `.env.example` existe y documenta `SITE_URL`.

## Decisions

- **Yes:** `SITE_URL` por variable de entorno. No se inventa un dominio; el valor real se pone al desplegar.
- **No:** fijar `https://danielalvarez.ca`. Es un supuesto no confirmado.
- **Yes:** valor por defecto `http://localhost:4321`. El build y el desarrollo funcionan sin configurar nada.
- **Yes:** imagen OG estática única. Cubre todas las páginas con coste mínimo.
- **No:** imágenes OG generadas por página (por ejemplo con `satori`). Añaden una dependencia y complejidad; pueden ser un spec futuro.
- **Yes:** `@fontsource/inter` por peso, no `@fontsource-variable/inter`. La familia variable se llama `Inter Variable` y rompería los `font: … Inter, sans-serif` que hoy están inline en las páginas.
- **No:** mantener Google Fonts. Peticiones externas y el mensaje de privacidad del formulario.
- **Yes:** `noindex` en `/galerie`, el prototipo y las páginas de Journal con número mayor que 1. Son vistas sin contenido propio o duplicadas.
- **Yes:** script `check:seo` en lugar de revisar a mano. Detecta descripciones repetidas o canónicas rotas en cada build.
- **No:** limpiar el CSS duplicado aquí. Cambio visual de riesgo, otro spec.
- **No:** `hreflang` ni `lang` dinámico. Dependen de las traducciones (SPEC 07).

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| `@astrojs/sitemap` no es compatible con Astro 7 | Comprobarlo en el paso 1 con `npx astro add sitemap`; si falla, generar `sitemap.xml` con `src/pages/sitemap.xml.ts`. |
| Producción se despliega sin `SITE_URL` y emite canónicas a `localhost` | `check:seo` falla si la canónica contiene `localhost` y `NODE_ENV=production`. |
| `astro check` revela muchos errores antiguos | Corregirlos en el paso 9; si son demasiados, repartirlos en commits por carpeta antes de seguir. |
| Cambiar de Google Fonts a `@fontsource` altera el aspecto de la tipografía | Comparar capturas de la home y de un caso antes y después del paso 8. |
| Las descripciones nuevas de 13+ páginas suenan a relleno | Escribirlas en la voz de Daniel y marcarlas como pendientes de revisión en el commit. |

## What is **not** in this spec

- Imagen OG por proyecto o artículo.
- `hreflang`, `<html lang>` dinámico, traducciones (SPEC 07).
- Limpieza de CSS duplicado y estilos inline.
- Accesibilidad completa y rendimiento más allá de las fuentes.
- Analítica, RSS, PWA, despliegue y dominio real.
