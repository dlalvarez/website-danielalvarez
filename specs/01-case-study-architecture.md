# SPEC 01 — Arquitectura de casos de estudio por bloques

> **Status:** Implementado
> **Depends on:** —
> **Date:** 2026-12-03
> **Objective:** Reemplazar las páginas a medida `ombelle.astro` y `veriane.astro` por una ruta dinámica `/projets/[slug]` que renderiza una lista de bloques tipados definida por proyecto, sin cambio visual.

## Por qué existe este spec

Hoy cada caso es una página `.astro` con estilos inline y CSS duplicados. Faltan 6 casos más (SPEC 02). Copiar el patrón seis veces multiplicaría el código y haría inconsistente el sitio. Este spec fija la arquitectura y la prueba con los dos casos existentes antes de crear contenido nuevo.

## Scope

**In:**

- Ruta dinámica `src/pages/projets/[slug].astro` con `getStaticPaths()`.
- Modelo de datos `CaseStudy` y `Block` (tipos TypeScript).
- Un archivo de contenido por proyecto en `src/config/projects/`.
- Registro `blockRegistry` que asocia cada `type` de bloque a un componente.
- Bloques genéricos extraídos de las páginas actuales (cabecera, ficha, texto, figura, galería, cita, vídeo, proyecto siguiente).
- Registro de los componentes existentes como bloques: `Logo`, `Palette`, `Specimen`, `Applications` (ombelle) y `Metrics`, `BeforeAfter`, `Prototype` (veriane).
- Migración de ombelle y veriane a archivos de contenido.
- Regla de "proyecto siguiente": siguiente en `PROJECTS`, circular.
- Eliminación de `src/pages/projets/ombelle.astro` y `veriane.astro`.
- `BlockRenderer` (elige el componente del registro y lo renderiza) y `BlockShell` (sección y encabezado numerado para los 7 componentes a medida sin props).
- Estilos compartidos de los casos en `src/styles/case.css`, importado solo por `[slug].astro`.
- Un `VisualId` nuevo, `ombelle-grille`, en `Visuel.astro`: la grilla de construcción de ombelle, que era un SVG inline dentro de la galería.

**Out of scope (para specs futuros):**

- Los 6 casos nuevos y sus componentes a medida (SPEC 02).
- Los 2 SVG nuevos en `Visuel.astro` (SPEC 02).
- Corregir enlaces `#` fuera de los casos (SPEC 04).
- Metadatos SEO por proyecto (SPEC 05).
- Traducciones EN/ES.
- Rediseño visual de los casos existentes.

## Data model

```ts
// src/types/index.ts
export type VisualId =
  | 'ombelle' | 'lisiere' | 'veriane' | 'nuit' | 'basseville' | 'sorbier'
  | 'ombelle-grille';                                  // grilla de construcción de ombelle

export type BlockType =
  | 'text' | 'figure' | 'gallery' | 'quote' | 'video'
  | 'logo' | 'palette' | 'specimen' | 'applications'   // ombelle
  | 'metrics' | 'beforeAfter' | 'prototype';           // veriane

export interface CaseSection {          // encabezado numerado opcional ("Identité · 01")
  eyebrow?: string;
  title: string;
}

interface BlockBase {
  id: string;
  joinPrev?: number;                    // pega el bloque al anterior: margen superior en px, sin el espaciado de sección
}

export interface GalleryBlockItem {
  visual?: VisualId;
  placeholder?: string;
  ratio: string;
  caption: string;
  href?: string;
  alt?: string;                         // aria-label del enlace: "Agrandir : <alt>"
}

export type Block =
  | (BlockBase & { type: 'text'; title: string; paragraphs: string[]; link?: { href: string; label: string } })
  | (BlockBase & { type: 'figure'; visual?: VisualId; placeholder?: string; ratio: string; caption?: string })
  | (BlockBase & { type: 'gallery'; columns: 2 | 3; items: GalleryBlockItem[]; label?: string })
  | (BlockBase & { type: 'quote'; text: string; author: string; role: string; size?: 'lg' | 'md' })
  | (BlockBase & { type: 'video'; placeholder: string; ratio: string; caption: string; playLabel?: string; background?: string })
  | (BlockBase & { type: 'logo' | 'palette' | 'specimen' | 'applications' | 'metrics' | 'beforeAfter' | 'prototype'; section?: CaseSection });

export interface CaseStudy {
  slug: string;                 // 'ombelle' | 'veriane' | ...
  title: string;
  metaTitle?: string;           // título de la pestaña; por defecto "<title> — cas d'étude"
  tagline: string;
  taglineEm?: string;           // palabra de `tagline` que se muestra en cursiva
  visual?: VisualId;
  heroSplit?: number;           // columnas del título en la cabecera (el resto, para la bajada). Por defecto 8
  facts: { client: string; year: string; role: string; disciplines: string; team: string };
  blocks: Block[];
}
```

Convenciones:

- `CaseStudy.slug` coincide con el segmento de URL y con la entrada de `PROJECTS` (`href: '/projets/<slug>'`).
- Los componentes a medida de `src/components/case/ombelle/` y `veriane/` se importan solo desde `blockRegistry`, nunca desde una página. `[slug].astro` solo importa `BlockRenderer` y los componentes genéricos de cabecera, ficha y proyecto siguiente.
- `blockRegistry` es `Record<BlockType, { component, shell? }>`. Con `shell: true`, `BlockRenderer` envuelve el componente (sin props) en `BlockShell`: sección, encabezado numerado según `section` y `aria-labelledby` con el `id` del bloque. `resolveBlock(slug, block)` lanza el error de tipo no registrado.
- `tagline` es el texto completo; `taglineEm` es la palabra que se pone en cursiva. Los `paragraphs` de un bloque `text` aceptan `<em>` (se renderizan con `set:html`; el contenido es propio del repo).
- `joinPrev`: el bloque queda pegado al anterior. `[slug].astro` calcula `tight` en el bloque anterior (sin `padding-bottom`) y el bloque con `joinPrev` recibe `margin-top`. Permite reproducir secciones que mezclan texto, galería, métricas y cita sin cambiar el espaciado.
- `quote.size`: `'lg'` (por defecto, 52 px) o `'md'` (44 px).
- `gallery`: con algún `href` se renderiza como `<ul>` con enlaces y `label` es el `aria-label` de la lista; sin `href`, como `<figure>` en rejilla y `label` es el `aria-label` de la sección.
- `video.playLabel` es el `aria-label` del botón de lectura (por defecto "Lire la vidéo"). `video.background` es el color de fondo del contenedor.
- Los estilos compartidos están en `src/styles/case.css`, no en `global.css`: `.cap`, `.ph` y `.next` ya existen con otro significado en `galerie`, `legal` y `journal`. `case.css` se carga antes que `global.css`, así que cualquier regla que compita con `.wrap` necesita mayor especificidad (p. ej. `.cap.wrap`). Las reglas responsive de `.g12` van en el `<style>` de cada bloque para no afectar al `Footer`.
- `getNextProject(slug)` está en `src/config/projects.ts`.
- El título de la pestaña es `"<title> — cas d'étude"`; el de veriane conserva `"Vériane — cas d'étude UX/UI"` mediante un campo opcional `metaTitle`.
- `src/config/projects/<slug>.ts` exporta un `CaseStudy`. `src/config/projects.ts` conserva `PROJECTS` y `DISCIPLINES` y expone `CASES: Record<string, CaseStudy>`.

## Implementation plan

1. Antes de tocar nada, guardar una copia del HTML construido de `dist/projets/ombelle/index.html` y `dist/projets/veriane/index.html` fuera del repo, como referencia.
2. Añadir los tipos `Block`, `CaseSection` y `CaseStudy` a `src/types/index.ts`.
3. Crear `src/components/case/blocks/` con los componentes genéricos `CaseHero`, `CaseFacts`, `TextBlock`, `FigureBlock`, `GalleryBlock`, `QuoteBlock`, `VideoBlock`, `NextProject` y un `SectionHeader` compartido. Los estilos comunes pasan a `src/styles/case.css` (ver Convenciones) y a estilos del bloque.
4. Crear `src/components/case/blockRegistry.ts` con el mapa `type → componente`, incluyendo los 7 componentes existentes, más `BlockShell` y `BlockRenderer`.
5. Crear `src/pages/projets/[slug].astro` con `getStaticPaths()` basado en `CASES`. Renderiza hero, ficha, cada bloque en orden y `NextProject`.
6. Escribir `src/config/projects/ombelle.ts` con el contenido actual de la página, bloque por bloque, y exportarlo en `CASES`.
7. Eliminar `src/pages/projets/ombelle.astro`. Ejecutar `npm run build` y comparar con la referencia del paso 1.
8. Repetir 6 y 7 para `veriane` (`src/config/projects/veriane.ts`, eliminar `veriane.astro`).
9. Calcular el proyecto siguiente en `NextProject` a partir del orden de `PROJECTS` (circular). Mientras SPEC 02 no exista, el siguiente de ombelle es `lisiere` y el de veriane es `nuit`, que aún no tienen página: `NextProject` salta al siguiente proyecto con `CASES[slug]` definido. Cuando SPEC 02 cierre, la regla se aplica sin cambios.
10. Actualizar `CLAUDE.md` y `PRODUCT.md` con la nueva arquitectura (ruta dinámica y bloques).

## Acceptance criteria

- [ ] `npm run build` termina sin errores y genera `/projets/ombelle/index.html` y `/projets/veriane/index.html`.
- [ ] No existen `src/pages/projets/ombelle.astro` ni `src/pages/projets/veriane.astro`.
- [ ] Existe `src/pages/projets/[slug].astro` y es la única plantilla de casos.
- [ ] El HTML de ombelle y veriane coincide con la referencia del paso 1, salvo los identificadores aleatorios de `Visuel` (`uid`) y los espacios en blanco.
- [ ] El texto visible de ambas páginas es idéntico al actual (comparación de `textContent`).
- [ ] Las URLs `/projets/ombelle` y `/projets/veriane` no cambian.
- [ ] Los 7 componentes existentes se renderizan solo a través de `blockRegistry`; ninguna página los importa directamente.
- [ ] Añadir un `CaseStudy` nuevo a `CASES` con solo bloques genéricos produce una página válida sin tocar `[slug].astro`.
- [ ] "Proyecto siguiente" de ombelle apunta a `/projets/veriane` y el de veriane a `/projets/ombelle` mientras solo existan esos dos casos.
- [ ] El `view-transition-name` `projet-<slug>` se conserva en la imagen principal.
- [ ] Un `type` de bloque no registrado hace fallar el build con un mensaje que nombra el `slug` y el `id` del bloque.
- [ ] `CLAUDE.md` describe la ruta dinámica y el registro de bloques.

## Decisions

- **Yes:** ruta dinámica + datos en config. Una plantilla evita copiar 8 veces 100 líneas de marcado y CSS.
- **No:** una página `.astro` por proyecto. Duplica estilos y deja los casos inconsistentes.
- **No:** content collections de Astro. Añaden una capa nueva (esquema, loader) para 8 documentos.
- **Yes:** lista de bloques tipados. Permite casos con estructuras distintas sin páginas a medida.
- **No:** campos fijos + un slot. Todos los casos acabarían con la misma forma.
- **Yes:** un archivo por proyecto en `src/config/projects/`. Con 8 casos completos, un solo archivo superaría las 1000 líneas.
- **Yes:** registrar los componentes existentes como tipos de bloque. Quedan reutilizables y los componentes a medida del SPEC 02 se registran igual.
- **Yes:** "siguiente" por orden de `PROJECTS`, circular. Cero mantenimiento manual y sin enlaces rotos.
- **Yes:** migrar sin cambio visual. Hace la refactorización verificable por comparación.
- **Yes:** `heroSplit` opcional por caso. Ombelle usa 8/4 columnas en la cabecera y veriane 7/5; sin el campo habría cambio visual.
- **Yes:** `ombelle-grille` como `VisualId` en `Visuel.astro`. El SVG de la grilla entra en el modelo de galería sin añadir un campo `svg`.
- **Yes:** `joinPrev` y `quote.size`. Reproducen el espaciado y el tamaño de cita actuales sin unir bloques en secciones fijas.
- **Yes:** `src/styles/case.css` en vez de `global.css`, por la colisión de `.cap`, `.ph` y `.next` con otras páginas.
- **Yes:** dividir en dos specs (arquitectura y contenido). El alcance original tocaba arquitectura, migración, 6 casos, 6 componentes y 2 SVG a la vez.

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| Los estilos inline y `<style>` de cada página se pierden al extraer bloques y el diseño cambia | Comparar el HTML y capturas de pantalla de ambas páginas antes y después de cada migración (pasos 7 y 8). |
| `Visuel` genera `uid` aleatorios y estropea la comparación de HTML | Normalizar los `uid` antes de comparar. |
| El `view-transition-name` se pierde en la plantilla genérica | Criterio de aceptación explícito. |
| "Siguiente" apunta a un proyecto sin página hasta cerrar el SPEC 02 | Paso 9: saltar al siguiente con `CASES[slug]` definido. |

## What is **not** in this spec

- Los 6 casos nuevos (Lisière, Nuit Oblique, Basse-Ville, Sorbier, Rivard, Lierre): SPEC 02.
- Componentes a medida nuevos y SVG nuevos en `Visuel`: SPEC 02.
- Enlaces `#` fuera de los casos, SEO, formulario, EN/ES: specs posteriores.
- Cualquier cambio de diseño en ombelle o veriane.
