# SPEC 03 — Journal con content collection, categorías y paginación

> **Status:** Implementado
> **Depends on:** —
> **Date:** 2026-12-03
> **Objective:** Convertir el Journal en una content collection de Markdown con 6 artículos, páginas por categoría y paginación real de 4 artículos por página.

## Por qué existe este spec

El índice del Journal enseña 6 artículos, pero solo existe 1 página de artículo. Las otras 5 tarjetas, los 5 filtros de categoría y la paginación ("Page 1 sur 3") apuntan a `#`. Un artículo de texto largo se escribe mejor en Markdown que en un `.astro` con estilos inline, así que este spec introduce content collections, que el proyecto aún no usa.

## Scope

**In:**

- Content collection `journal` en `src/content.config.ts`, con loader `glob` sobre `src/content/journal/*.md` y esquema Zod.
- Seis artículos en Markdown: el existente (migrado) y cinco nuevos con texto ficticio.
- Ruta de artículo `src/pages/journal/[slug].astro`.
- Índice `/journal` y `/journal/page/2` con 4 artículos por página; el más reciente es el destacado de la página 1.
- Páginas de categoría `/journal/categorie/<slug>` para las cinco categorías.
- Componente `src/components/journal/JournalVisual.astro` con los visuales de cabecera y de tarjeta.
- Bloque "À lire ensuite" calculado: los dos artículos siguientes por fecha.
- Ruta del artículo existente sin cambios: `/journal/pourquoi-un-logo-nest-jamais-termine`.
- Eliminar `src/pages/journal/pourquoi-un-logo-nest-jamais-termine.astro`.

**Out of scope (para specs futuros):**

- Traducciones EN/ES de artículos. El selector "Lire en" se deja como está hasta el SPEC 07: FR activo, EN con su enlace actual, ES desactivado.
- MDX y componentes dentro del texto de los artículos.
- Paginación dentro de las páginas de categoría (hoy tienen 1–2 artículos).
- Feed RSS, buscador, etiquetas, comentarios.
- Metadatos SEO y Open Graph (SPEC 05).
- Otros enlaces `#` del sitio (SPEC 04). El enlace EN de "Lire en" queda fuera de SPEC 04 y se resuelve en SPEC 07.

## Data model

```ts
// src/config/journal.ts
export const JOURNAL_CATEGORIES = {
  methode:      { label: 'Méthode' },
  typographie:  { label: 'Typographie' },
  matiere:      { label: 'Matière' },
  couleur:      { label: 'Couleur' },
  coulisses:    { label: 'Coulisses' },
} as const;
export type JournalCategory = keyof typeof JOURNAL_CATEGORIES;
export const JOURNAL_PAGE_SIZE = 4;
```

```ts
// src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),                    // chapô
    date: z.coerce.date(),
    category: z.enum(['methode', 'typographie', 'matiere', 'couleur', 'coulisses']),
    readingMinutes: z.number().int().positive(),
    hero: z.discriminatedUnion('kind', [
      z.object({ kind: z.literal('construction'), caption: z.string() }),
      z.object({ kind: z.literal('specimen'),     caption: z.string() }),
      z.object({ kind: z.literal('questions'),    caption: z.string(), lines: z.array(z.string()) }),
      z.object({ kind: z.literal('palette'),      caption: z.string() }),
      z.object({ kind: z.literal('photo'),        caption: z.string(), label: z.string() }),
      z.object({ kind: z.literal('visuel'),       caption: z.string(), visual: z.string() }),
    ]),
    note: z.string().optional(),                // mention finale en bas d'article
  }),
});
export const collections = { journal };
```

Convenciones:

- `id` del artículo = nombre del archivo sin `.md` = slug de la URL.
- Slugs: `pourquoi-un-logo-nest-jamais-termine`, `composer-en-trois-langues`, `ce-que-le-papier-mapprend-sur-lecran`, `les-cinq-questions-avant-chaque-brief`, `une-palette-ne-se-choisit-pas`, `trois-jours-dans-un-jury`.
- Orden: `date` descendente. El artículo destacado es el de fecha más reciente.
- Páginas: página 1 = artículos 1–4 (el 1 como destacado), página 2 = artículos 5–6. URLs `/journal` y `/journal/page/2`.
- Slugs de categoría: `/journal/categorie/methode`, `typographie`, `matiere`, `couleur`, `coulisses`.
- En el Markdown, `##` = subtítulo, `>` = cita destacada, listas con `-`. Los estilos `.prose`, `.pull` y los guiones de lista se mueven a `src/styles/global.css` o al layout de artículo.
- Cada archivo nuevo empieza con el comentario `<!-- PLACEHOLDER: texto ficticio -->` tras el frontmatter.
- Los visuales de `JournalVisual` reutilizan los SVG y bloques de color ya presentes en `src/pages/journal/index.astro`.

## Implementation plan

1. Crear `src/config/journal.ts` y `src/content.config.ts` con el esquema. Añadir un `src/content/journal/pourquoi-un-logo-nest-jamais-termine.md` mínimo y comprobar que `npm run build` valida el frontmatter.
2. Crear `src/components/journal/JournalVisual.astro` con los 6 `kind`, extrayendo los SVG de `index.astro` y del artículo actual. Prueba: renderizarlo en una página temporal con cada `kind`.
3. Migrar el artículo existente a Markdown completo, con su frontmatter y el estilo `.prose`/`.pull` en el CSS global. El bloque interior con `Visuel` (figura ancha) se elimina; solo se conserva el visual de cabecera (ver Decisions).
4. Crear `src/pages/journal/[slug].astro` con `getStaticPaths()`, `render()` y la cabecera, el selector "Lire en" tal cual, el pie y "À lire ensuite" calculado. Eliminar `src/pages/journal/pourquoi-un-logo-nest-jamais-termine.astro`. Prueba: `/journal/pourquoi-un-logo-nest-jamais-termine` se ve igual en texto.
5. Escribir los cinco artículos nuevos en `src/content/journal/` (800–1000 palabras cada uno, voz de Daniel, francés).
6. Crear `src/components/journal/ArticleCard.astro`, `CategoryNav.astro` y `Pagination.astro`.
7. Reescribir `src/pages/journal/index.astro` para listar la página 1 (destacado + 3 tarjetas) con `CategoryNav` y `Pagination`.
8. Crear `src/pages/journal/page/[page].astro` con `getStaticPaths()` que calcula las páginas 2..N con `slice` (sin `paginate()`, para no chocar con `[slug]`).
9. Crear `src/pages/journal/categorie/[categorie].astro` con `getStaticPaths()` sobre `JOURNAL_CATEGORIES`.
10. Ocultar `Pagination` cuando hay una sola página y desactivar "Plus récents" en la página 1 y "Plus anciens" en la última. Marcar la categoría activa con `aria-current="page"`.
11. Actualizar `CLAUDE.md` y `PRODUCT.md` con la nueva estructura del Journal.

## Acceptance criteria

- [x] `npm run build` termina sin errores y valida los 6 artículos contra el esquema.
- [x] Existen `/journal/<slug>/` para los 6 slugs.
- [x] Existen `/journal/`, `/journal/page/2/` y no existe `/journal/page/3/`.
- [x] La página 1 muestra 4 artículos y la página 2 muestra 2, en orden de fecha descendente.
- [x] El destacado de la página 1 es el artículo del 12 de noviembre de 2026.
- [x] Existen `/journal/categorie/methode/`, `typographie/`, `matiere/`, `couleur/` y `coulisses/`, y cada una lista al menos 1 artículo.
- [x] La página de categoría `methode` lista 2 artículos.
- [x] La barra de categorías marca la categoría actual con `aria-current="page"` y "Tout" en el índice.
- [x] La paginación muestra "Page 1 sur 2" en la página 1 y "Page 2 sur 2" en la 2; "Plus récents" no es un enlace en la 1 y "Plus anciens" no lo es en la 2.
- [x] Ninguna tarjeta, filtro ni enlace de paginación del Journal tiene `href="#"`.
- [x] "À lire ensuite" de cada artículo muestra 2 artículos distintos de él mismo, con enlace real.
- [x] El texto del artículo `pourquoi-un-logo-nest-jamais-termine` coincide con el actual, salvo la figura ancha interior eliminada.
- [x] No existe `src/pages/journal/pourquoi-un-logo-nest-jamais-termine.astro`.
- [x] El enlace de categoría en el fil d'Ariane del artículo apunta a `/journal/categorie/<slug>`.
- [x] Los 5 artículos nuevos contienen el comentario `<!-- PLACEHOLDER: texto ficticio -->`.
- [x] Un frontmatter con categoría inexistente hace fallar el build.

## Decisions

- **Yes:** content collection con Markdown. Es la herramienta natural para texto largo y valida el frontmatter con Zod.
- **No:** archivos `.ts` con bloques como los proyectos. Escribir artículos como objetos TypeScript es incómodo.
- **No:** un `.astro` por artículo. Duplica CSS y marcado, como ya pasa con los casos.
- **No:** MDX. Es una integración nueva solo para meter componentes en el texto; el artículo actual solo necesita una figura.
- **Yes:** eliminar la figura ancha interior del artículo migrado. Markdown simple no puede incrustar `Visuel`. El visual de cabecera se conserva.
- **Yes:** paginación real de 4 por página con `slice` propio. Con 6 artículos da 2 páginas y funciona cuando haya más.
- **No:** `paginate()` de Astro. Una ruta `[...page]` convive mal con `[slug]` en el mismo directorio.
- **Yes:** páginas estáticas por categoría. Dan URL compartible y permiten enlazar desde el artículo.
- **No:** filtrado en cliente. No da URL por categoría.
- **Yes:** dejar "Lire en" como está. EN/ES es el SPEC 07; hoy el EN apunta a `#` y queda excluido de SPEC 04.
- **Yes:** calcular "À lire ensuite" (los dos siguientes por fecha, circular). Así no hay `#` en artículos nuevos, que no tendrían enlaces escritos a mano.
- **Yes:** comentario `PLACEHOLDER` en los 5 artículos nuevos. `PRODUCT.md` prohíbe presentar contenido inventado como hecho.

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| `render()` y los estilos de `.prose` cambian el aspecto del artículo migrado | Comparar capturas antes y después en el paso 4. |
| Las categorías `typographie`, `matiere`, `couleur` y `coulisses` solo tendrán 1 artículo | Aceptado; la página existe y se ve ordenada. |
| La rejilla de tarjetas se rompe con 1 o 2 artículos | Probar `/journal/categorie/couleur` y `/journal/page/2` en 375 px y 1440 px. |
| `src/content.config.ts` usa una API que cambia entre versiones de Astro | Seguir la documentación de la versión instalada (`astro` ^7.4.14) y comprobar con `npm run build` en el paso 1. |
| Los artículos ficticios sobre un jurado o conferencias parecen hechos reales | Marcarlos con `PLACEHOLDER`; sustituir cuando Daniel aporte los reales. |

## What is **not** in this spec

- Traducciones de artículos y el selector "Lire en" definitivo (SPEC 07).
- MDX, RSS, buscador, etiquetas.
- Paginación en categorías.
- SEO y Open Graph.
- Cualquier otro enlace `#` del sitio.
