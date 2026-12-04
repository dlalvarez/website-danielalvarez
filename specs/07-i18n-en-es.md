# SPEC 07 — Sitio trilingüe FR / EN / ES

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 02, SPEC 03, SPEC 04, SPEC 05, SPEC 06
> **Date:** 2026-12-03
> **Objective:** Publicar todo el sitio (interfaz, páginas, 8 casos de estudio y 6 artículos) en francés, inglés y español, con URLs traducidas por idioma, selector de idioma real y `hreflang`.

## Por qué existe este spec

El sitio declara tres idiomas de trabajo (`PRODUCT.md`) pero solo existe el francés. `astro.config.mjs` ya define `i18n` (fr sin prefijo, `en` y `es` con prefijo), `TRANSLATED_LOCALES` solo contiene `fr`, y el selector marca EN y ES como "non traduit". Todo el texto está escrito dentro de las páginas, así que traducir implica antes extraerlo.

## Scope

**In:**

- Tabla de rutas por idioma `src/i18n/routes.ts` con URLs traducidas.
- Diccionarios de interfaz `src/i18n/ui/fr.ts`, `en.ts`, `es.ts`, tipados para que EN y ES no puedan omitir claves.
- Un único router `src/pages/[...path].astro` que genera las tres lenguas, y vistas compartidas en `src/views/`.
- Migración de las páginas actuales a vistas sin cambio visual en francés.
- Traducción de las páginas: home, projets, parcours, distinctions, à propos, galerie, contact, legal, Journal (índice, páginas, categorías), prototipo.
- Casos de estudio: los 8, en EN y ES (`src/config/projects/<slug>/<lang>.ts`).
- Artículos: los 6, en EN y ES (`src/content/journal/<lang>/`).
- `<html lang>` dinámico, `hreflang`, `x-default`, `og:locale` y sitemap con alternativas.
- Selector de idioma que enlaza a la página equivalente en cada idioma.
- Formulario de contacto trilingüe (cliente) y servidor que recibe identificadores, no textos.
- Marca de revisión en todo texto traducido y archivo `docs/i18n-review.md`.
- Script `scripts/check-i18n.mjs` y comando `npm run check:i18n`.

**Out of scope (para specs futuros):**

- Revisión nativa de las traducciones (la hace Daniel antes de publicar).
- Revisión jurídica de `legal` en EN y ES.
- Redirección automática por idioma del navegador o cookie de idioma.
- 404 por idioma (se mantiene una sola 404).
- Otros idiomas, o traducción de correos que recibe Daniel (siguen en francés).
- Imágenes con texto traducido y subtítulos de vídeo reales.
- Limpieza del CSS y de los estilos inline.

## Data model

```ts
// src/i18n/routes.ts — identidad de página y su URL por idioma
export type RouteId =
  | 'home' | 'projects' | 'career' | 'awards' | 'about'
  | 'gallery' | 'contact' | 'legal' | 'journal';

export const ROUTES: Record<RouteId, Record<LocaleCode, string>> = {
  home:     { fr: '',              en: '',          es: '' },
  projects: { fr: 'projets',       en: 'projects',  es: 'proyectos' },
  career:   { fr: 'parcours',      en: 'career',    es: 'trayectoria' },
  awards:   { fr: 'distinctions',  en: 'awards',    es: 'distinciones' },
  about:    { fr: 'a-propos',      en: 'about',     es: 'acerca' },
  gallery:  { fr: 'galerie',       en: 'gallery',   es: 'galeria' },
  contact:  { fr: 'contact',       en: 'contact',   es: 'contacto' },
  legal:    { fr: 'legal',         en: 'legal',     es: 'aviso-legal' },
  journal:  { fr: 'journal',       en: 'journal',   es: 'diario' },
};

export const SEGMENTS = {                         // segmentos fijos dentro de las rutas
  page:     { fr: 'page',      en: 'page',     es: 'pagina' },
  category: { fr: 'categorie', en: 'category', es: 'categoria' },
  prototype:{ fr: 'prototype', en: 'prototype',es: 'prototipo' },
} as const;
```

```ts
// src/i18n/ui/fr.ts — fuente de verdad; en.ts y es.ts hacen `satisfies Dictionary`
export const fr = {
  nav:      { projects: 'Projets', career: 'Parcours', awards: 'Distinctions', journal: 'Journal', about: 'À propos', contact: 'Contact' },
  common:   { skip: 'Aller au contenu', readMore: '…', newTab: 'nouvel onglet' },
  home:     { /* … */ },
  projects: { /* … filtros por id de disciplina */ },
  contact:  { /* … etiquetas, errores, éxito, modo demo, nota de privacidad */ },
  // … una clave por vista
} as const;
export type Dictionary = typeof fr;
```

```ts
// Disciplinas: id estable + etiqueta traducida
export type DisciplineId = 'identity' | 'graphic' | 'art-direction' | 'editorial' | 'ux-ui';
// src/config/projects.ts: PROJECTS[].disciplines pasa de etiquetas francesas a DisciplineId

// Casos: cada idioma exporta un CaseStudy completo con el mismo esquema (SPEC 01)
// src/config/projects/ombelle/{fr,en,es}.ts → export const ombelle: CaseStudy

// Artículos: carpeta por idioma, mismo `translationKey`
// src/content/journal/{fr,en,es}/<slug>.md
//   frontmatter añadido:  translationKey: z.string()   // p. ej. 'logo-never-finished'
//   categoría por id (methode…) con etiqueta y slug por idioma en src/config/journal.ts
```

```ts
// Formulario (SPEC 06): opciones por id; las etiquetas viven en el diccionario
export const CONTACT_TYPE_IDS   = ['identity', 'rebrand', 'graphic', 'art-direction', 'ux-ui', 'other'] as const;
export const CONTACT_BUDGET_IDS = ['lt-15k', '15-30k', '30-60k', 'gt-60k', 'tbd'] as const;
export const CONTACT_DELAY_IDS  = ['3-months', 'spring-2027', 'summer-2027-plus', 'flexible'] as const;
// ContactPayload añade:  lang: LocaleCode
```

Convenciones:

- URL = `/<lang>/<ruta traducida>/…`; el francés no lleva prefijo. Ejemplos: `/projets`, `/en/projects`, `/es/proyectos`; `/en/projects/ombelle`; `/es/diario/page/2`; `/en/journal/category/typography`.
- Los slugs de proyecto son iguales en los tres idiomas (son nombres propios). Los slugs de artículo y de categoría se traducen.
- `x-default` apunta a la versión francesa.
- `og:locale`: `fr_CA`, `en_CA`, `es_LA`.
- Los diccionarios pueden contener HTML mínimo (`<em>`, `<a>`) y se renderizan con `set:html` solo desde archivos del repo; nunca desde datos del visitante.
- Los textos con fecha usan `Intl.DateTimeFormat(lang)`.
- Cada archivo traducido empieza con el comentario `REVIEW: traducción directa del francés, pendiente de revisión por Daniel` (en `.md`, como comentario HTML tras el frontmatter).
- El correo que recibe Daniel sigue en francés e incluye una línea `Langue : <lang>`.
- `TRANSLATED_LOCALES`, `isTranslated` y la prop `esIndispo` desaparecen cuando los tres idiomas están completos.

## Implementation plan

1. Crear `src/i18n/routes.ts` y `src/i18n/utils.ts` (`localizedPath(routeId, lang, params)`, `alternates(routeId, params)`, `t(lang)`). Prueba: tests manuales con `node`/`astro check` sobre los ejemplos de URL de las convenciones.
2. Crear `src/i18n/ui/fr.ts` con la estructura vacía y `Dictionary`; añadir `en.ts` y `es.ts` con las mismas claves vacías para que `astro check` falle si falta alguna.
3. Mover las páginas actuales a `src/views/` (un archivo por vista, con prop `lang`) y crear `src/pages/[...path].astro` con `getStaticPaths()` que genera solo `fr` primero. Eliminar los archivos de `src/pages/` migrados, salvo `404.astro`, `robots.txt.ts` y `api/contact.ts`. Prueba: el HTML francés coincide con el anterior (texto y URLs).
4. Pasar `Layout`, `Header`, `Footer`, `LangSwitch` a recibir `lang` y alternativas: `<html lang>`, enlaces localizados, `hreflang`/`x-default`. Quitar `TRANSLATED_LOCALES`, `isTranslated` y `esIndispo`.
5. Convertir `PROJECTS[].disciplines` a `DisciplineId` y las listas del formulario a ids. Actualizar el filtro de `/projets` y la validación de SPEC 06 para usar ids.
6. Extraer a `fr.ts` el texto de las vistas, una por vez, empezando por la navegación, el pie y la home. Cada extracción deja el HTML francés idéntico.
7. Repetir el paso 6 para el resto de vistas: projets, parcours, distinctions, à propos, galerie, contact, legal, journal, prototipo. Pasar `clock.ts` y el lightbox a leer el idioma.
8. Escribir `en.ts` para todas las claves. Activar `en` en `getStaticPaths()`. Prueba: `/en/projects` y las demás páginas estáticas existen.
9. Escribir `es.ts` para todas las claves y activar `es`.
10. Reorganizar los casos en `src/config/projects/<slug>/fr.ts` y crear `index.ts` que exporta `CASES[lang][slug]`. Sin cambio visual en francés.
11. Casos EN: traducir los 8 casos en `en.ts` por proyecto. Prueba: `/en/projects/<slug>` para los 8.
12. Casos ES: traducir los 8 casos en `es.ts`. Prueba: `/es/proyectos/<slug>` para los 8.
13. Reorganizar `src/content/journal/` en carpetas por idioma, añadir `translationKey` al esquema y las etiquetas y slugs de categoría por idioma en `src/config/journal.ts`. Sin cambio visual en francés.
14. Artículos EN: traducir los 6. Prueba: índice, páginas y categorías de `/en/journal`.
15. Artículos ES: traducir los 6. Prueba: `/es/diario`.
16. Localizar el servidor de SPEC 06: el payload lleva `lang` y ids; el correo a Daniel queda en francés con `Langue`. Localizar mensajes de error y de éxito del cliente.
17. Completar SEO: `og:locale`, `hreflang` recíprocos, `i18n` en `@astrojs/sitemap`, descripciones por idioma y títulos por idioma. Actualizar `check-seo` para verificar reciprocidad.
18. Escribir `scripts/check-i18n.mjs` y `docs/i18n-review.md`. Actualizar `CLAUDE.md` y `PRODUCT.md`.

## Acceptance criteria

- [ ] `npm run build` termina sin errores y `npm run check` (astro check) da 0 errores.
- [ ] `npm run check:i18n`, `check:seo` y `check:links` terminan con código 0.
- [ ] Cada una de las 9 rutas de `ROUTES` existe en los tres idiomas con la URL de la tabla.
- [ ] Existen `/projets/<slug>/`, `/en/projects/<slug>/` y `/es/proyectos/<slug>/` para los 8 proyectos.
- [ ] Existen los 6 artículos en cada idioma, con slug traducido y el mismo `translationKey`.
- [ ] `/journal/`, `/en/journal/` y `/es/diario/` tienen la misma paginación (2 páginas) y las 5 categorías.
- [ ] Cada página tiene `<html lang>` igual a su idioma.
- [ ] Cada página tiene `hreflang` para `fr`, `en`, `es` y `x-default`, y la página destino enlaza de vuelta (reciprocidad).
- [ ] El selector de idioma lleva a la página equivalente: `/en/projects/ombelle` ↔ `/projets/ombelle` ↔ `/es/proyectos/ombelle`.
- [ ] En una página de artículo, el selector lleva al artículo con el mismo `translationKey` y su slug traducido.
- [ ] No queda ninguna cadena "non traduit" ni `TRANSLATED_LOCALES` en `src/`.
- [ ] El HTML francés sigue igual en texto y estructura al previo a este spec.
- [ ] `en.ts` y `es.ts` tienen exactamente las mismas claves que `fr.ts` (lo garantiza `astro check`).
- [ ] Los 8 casos y 6 artículos de EN y ES tienen los mismos `id` y `type` de bloque o los mismos encabezados que en francés (`check:i18n`).
- [ ] Todo archivo traducido contiene el comentario `REVIEW`.
- [ ] `docs/i18n-review.md` lista cada archivo traducido pendiente de revisión.
- [ ] El formulario en `/en/contact` y `/es/contacto` muestra etiquetas, errores y éxito en su idioma, y el servidor acepta el envío con ids.
- [ ] El correo que recibe Daniel está en francés e incluye `Langue : en` o `Langue : es`.
- [ ] El sitemap incluye alternativas `xhtml:link` para cada página en los tres idiomas.
- [ ] Una página en `/en/` o `/es/` sin traducción de alguna clave hace fallar `astro check`.

## Decisions

- **Yes:** todo el contenido en este spec, incluidos casos y artículos. Es la decisión de Daniel, aunque el spec resultante es el más grande. Para limitar el riesgo, los pasos agrupan el trabajo por capa y cada paso deja el sitio construible.
- **No:** infraestructura y páginas estáticas ahora y contenido después. Se propuso y se descartó.
- **Yes:** URLs traducidas por idioma. Mejor lectura y SEO.
- **No:** segmentos franceses en `/en` y `/es`. Más simples pero incoherentes.
- **Yes:** diccionarios y rutas dinámicas con un único router `[...path].astro`. Evita triplicar el marcado.
- **No:** duplicar páginas en `src/pages/en` y `src/pages/es`. Cada cambio futuro habría que repetirlo tres veces.
- **Yes:** `fr.ts` como fuente de verdad y `satisfies Dictionary` en EN y ES. TypeScript detecta traducciones incompletas.
- **Yes:** un archivo de caso por idioma con el mismo esquema (SPEC 01). Más simple que mezclar idiomas en el mismo objeto.
- **Yes:** `translationKey` en artículos y slugs traducidos. Mejor SEO; el selector lo resuelve por clave.
- **Yes:** slugs de proyecto iguales en los tres idiomas. Son nombres propios y evitan un mapa adicional.
- **Yes:** ids estables para disciplinas y opciones del formulario. Las etiquetas visibles ya no sirven de clave.
- **Yes:** correo a Daniel en francés. Es quien lo lee.
- **No:** redirección automática por idioma del navegador. Estropea el SEO y sorprende al visitante.
- **No:** 404 por idioma. Una sola 404 con enlaces a las tres versiones.
- **Yes:** marcar todo con `REVIEW` y registrar en `docs/i18n-review.md`. Las traducciones las redacta Claude y Daniel las revisa antes de publicar.
- **Yes:** `es_LA` en `og:locale`. Daniel no ha indicado variante; se cambia si fuera `es_ES`.

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| El spec es el más grande de la serie (migración de vistas, 3 diccionarios, 8 casos y 6 artículos × 2 idiomas) | Pasos pequeños y commiteables; el sitio funciona en francés tras el paso 3 y cada idioma se activa por separado (pasos 8 y 9). Se puede parar tras cualquier paso. |
| La migración de las páginas a vistas cambia el francés sin querer | Comparar texto y estructura con el HTML previo en cada vista (pasos 3, 6, 7, 10 y 13). |
| El router `[...path]` genera rutas que chocan con `api/contact`, `robots.txt` y la 404 | Dejar esos archivos fuera del router y comprobar con el listado de rutas del build. |
| Traducciones con errores de registro o de sentido | Marca `REVIEW` en todos los archivos; revisión nativa por Daniel antes de publicar. |
| `legal` traducido sin revisión jurídica | Cláusula "la versión francesa prevalece" en EN y ES y revisión jurídica antes de publicar. |
| Diccionarios con HTML mínimo y `set:html` | Solo desde archivos del repo; `check:i18n` rechaza `<script` y atributos `on*`. |
| Los textos más largos en español o inglés rompen maquetas de ancho fijo | Probar cada vista en ES a 375, 768 y 1440 px. |
| El servidor de SPEC 06 queda desalineado con los ids nuevos del formulario | El paso 5 migra validación y listas juntas, y se prueba el `POST` con `curl`. |

## What is **not** in this spec

- Revisión nativa de las traducciones y revisión jurídica de `legal`.
- Redirección automática por idioma y cookie de idioma.
- 404 por idioma.
- Otros idiomas.
- Correos a Daniel traducidos.
- Subtítulos de vídeo e imágenes con texto traducido.
- Limpieza de CSS y estilos inline.
