# SPEC 02 — Seis casos de estudio nuevos con componente a medida

> **Status:** Aprobado
> **Depends on:** SPEC 01
> **Date:** 2026-12-03
> **Objective:** Publicar los casos completos de Galerie Lisière, Nuit Oblique, Éditions Basse-Ville, Maison Sorbier, Fonderie Rivard y Coop Habitat Lierre sobre la arquitectura de bloques, cada uno con un componente visual propio.

## Por qué existe este spec

Seis tarjetas de `/projets`, de la home y de la galería apuntan hoy a `#`. Este spec cierra esa brecha con contenido ficticio de la misma profundidad que ombelle y veriane. El texto, los clientes y las cifras son placeholders y se reemplazan cuando Daniel aporte los datos reales (ver `PRODUCT.md`).

## Scope

**In:**

- Seis archivos de contenido `src/config/projects/<slug>.ts` con slugs: `lisiere`, `nuit-oblique`, `basse-ville`, `sorbier`, `rivard`, `lierre`.
- Seis componentes a medida en `src/components/case/<slug>/`, registrados en `blockRegistry`:
  - `lisiere`: `PosterSeries` (serie de afiches con formato y técnica).
  - `nuit-oblique`: `TiltGrid` (rejilla inclinada 14° con programación del festival).
  - `basse-ville`: `CoverSystem` (tres portadas sobre una rejilla común, un color por género).
  - `sorbier`: `RangeLineup` (gama de productos alineada con ficha por pieza).
  - `rivard`: `WayfindingMap` (plano de señalética con puntos numerados).
  - `lierre`: `LogoLockups` (versiones del logotipo: principal, compacta, monocroma).
- Dos visuales SVG nuevos en `src/components/Visuel.astro`: `rivard` y `lierre`.
- Actualizar `src/config/projects.ts`: `href` real para los seis proyectos y `visual` en lugar de `placeholder` para Rivard y Lierre.
- Enlazar a los seis casos las tarjetas e índice de la home (`src/pages/index.astro`) y la tarjeta de `src/pages/404.astro`.
- Entrada de cada caso en `GALLERY` solo para Rivard y Lierre (los otros cuatro ya existen).

**Out of scope (para specs futuros):**

- Fotografía real, vídeo real y datos reales: siguen como placeholders.
- Cambios en `[slug].astro`, en los bloques genéricos o en ombelle y veriane.
- Metadatos SEO, Open Graph y sitemap (SPEC 05).
- Otros enlaces `#` fuera de los proyectos (SPEC 04).
- Traducciones EN/ES (SPEC 07).
- Nuevos casos más allá de los ocho.

## Data model

```ts
// src/types/index.ts — ampliaciones
export type VisualId =
  | 'ombelle' | 'lisiere' | 'veriane' | 'nuit' | 'basseville' | 'sorbier'
  | 'rivard' | 'lierre';                                   // nuevos

export type BlockType =                                    // se suman a los de SPEC 01
  | 'posterSeries' | 'tiltGrid' | 'coverSystem'
  | 'rangeLineup' | 'wayfindingMap' | 'logoLockups';

// Bloques con datos propios (el componente no tiene contenido fijo)
export type CustomBlock =
  | { type: 'posterSeries'; id: string; section?: CaseSection;
      posters: Array<{ visual?: VisualId; label: string; format: string; technique: string }> }
  | { type: 'tiltGrid'; id: string; section?: CaseSection;
      angle: number; days: Array<{ day: string; items: string[] }> }
  | { type: 'coverSystem'; id: string; section?: CaseSection;
      covers: Array<{ genre: string; title: string; author: string; color: string }> }
  | { type: 'rangeLineup'; id: string; section?: CaseSection;
      pieces: Array<{ name: string; format: string; note: string }> }
  | { type: 'wayfindingMap'; id: string; section?: CaseSection;
      points: Array<{ n: number; x: number; y: number; label: string }> }
  | { type: 'logoLockups'; id: string; section?: CaseSection;
      lockups: Array<{ name: string; usage: string; minSize: string }> };
```

Convenciones:

- `Block` de SPEC 01 pasa a incluir `CustomBlock`.
- `slug` de URL y archivo coinciden: `/projets/nuit-oblique` → `src/config/projects/nuit-oblique.ts`.
- `PROJECTS[].href` pasa a `/projets/<slug>` para los seis.
- `CaseStudy.visual` de Rivard y Lierre es `rivard` y `lierre`.
- Estructura de cada caso, en este orden: ficha, contexto, desafío, proceso (texto + galería), 1 o 2 secciones numeradas con el componente a medida, cita, figura o galería de aplicaciones, resultado. El vídeo es opcional.
- Cada caso tiene 150–250 palabras de texto por sección larga, en voz de Daniel (primera persona, francés), con datos ficticios.
- Las medidas de los componentes de datos (`x`, `y` del plano) son porcentajes 0–100 del lienzo SVG.

## Implementation plan

1. Ampliar `VisualId`, `BlockType` y `Block` en `src/types/index.ts` con los tipos de la sección anterior.
2. Añadir los SVG `rivard` y `lierre` a `src/components/Visuel.astro`. Prueba manual: renderizar ambos en una página temporal y comprobar que respetan el `viewBox` y el estilo de los otros seis.
3. Caso `lisiere`: crear `src/components/case/lisiere/PosterSeries.astro`, registrarlo en `blockRegistry`, escribir `src/config/projects/lisiere.ts`, añadirlo a `CASES`. Prueba: `npm run build` genera `/projets/lisiere/index.html`.
4. Caso `nuit-oblique`: `TiltGrid.astro` + `nuit-oblique.ts` + registro.
5. Caso `basse-ville`: `CoverSystem.astro` + `basse-ville.ts` + registro.
6. Caso `sorbier`: `RangeLineup.astro` + `sorbier.ts` + registro.
7. Caso `rivard`: `WayfindingMap.astro` + `rivard.ts` + registro, usando el visual `rivard`.
8. Caso `lierre`: `LogoLockups.astro` + `lierre.ts` + registro, usando el visual `lierre`.
9. Actualizar `src/config/projects.ts`: `href` de los seis, `visual` en Rivard y Lierre, y quitar `placeholder` de ambos. Añadir las dos entradas nuevas a `GALLERY`.
10. Enlazar la home (`src/pages/index.astro`: tarjetas 02, 04, 05, 06 e índice 02, 04–08) y la tarjeta de `src/pages/404.astro` a los casos.
11. Verificar la cadena de "Proyecto siguiente" completa (01 → 02 → … → 08 → 01) y que `/projets` filtra y enlaza los ocho.

## Acceptance criteria

- [ ] `npm run build` termina sin errores y genera 8 páginas bajo `/projets/<slug>/`.
- [ ] Las rutas `/projets/lisiere`, `nuit-oblique`, `basse-ville`, `sorbier`, `rivard` y `lierre` existen.
- [ ] Ningún proyecto de `PROJECTS` tiene `href: '#'`.
- [ ] Cada caso nuevo tiene ficha técnica, contexto, desafío, proceso, resultado y al menos un bloque a medida.
- [ ] Cada caso nuevo usa su componente propio (`PosterSeries`, `TiltGrid`, `CoverSystem`, `RangeLineup`, `WayfindingMap`, `LogoLockups`) a través de `blockRegistry`.
- [ ] `Visuel` renderiza `rivard` y `lierre` sin error, y ninguna tarjeta de `/projets` muestra ya "Photo — …" para Rivard o Lierre.
- [ ] "Proyecto siguiente" recorre los ocho proyectos en el orden de `PROJECTS` y vuelve del 08 al 01.
- [ ] Las tarjetas e índice de la home enlazan a las páginas de los seis proyectos nuevos.
- [ ] La tarjeta de Galerie Lisière en la 404 enlaza a `/projets/lisiere`.
- [ ] `grep -rn 'href: .#.' src/config/projects.ts` no devuelve resultados.
- [ ] `[slug].astro`, los bloques genéricos y los archivos de ombelle y veriane no cambian en este spec (`git diff` sin cambios en esas rutas).
- [ ] Los seis casos no mencionan clientes, premios o cifras como hechos reales: todo texto de proof está marcado como placeholder en el archivo de contenido con un comentario `// PLACEHOLDER`.

## Decisions

- **Yes:** un componente a medida por caso. Da a cada proyecto una pieza visual propia y diferencia los casos.
- **No:** solo bloques genéricos. Los casos se verían iguales entre sí.
- **Yes:** los componentes nuevos reciben datos por props en vez de llevar el contenido fijo, como ocurre con `Logo` o `Palette`. Así el contenido se edita en `src/config/projects/` sin tocar el componente.
- **Yes:** reutilizar y ampliar `Visuel` para Rivard y Lierre. Mantiene coherencia sin depender de fotos que no existen.
- **No:** imágenes rasterizadas. Añaden peso y assets inexistentes.
- **Yes:** casos "completos" con la estructura de ombelle y veriane. Acordado en la definición.
- **Yes:** marcar proof ficticio con `// PLACEHOLDER` en cada archivo. Cumple el principio de `PRODUCT.md` de no presentar datos inventados como reales.
- **Yes:** enlazar home y 404 en este spec. Esos enlaces solo se pueden activar cuando existen las páginas.
- **No:** corregir los demás `#` aquí. Pertenecen al SPEC 04.
- **Yes:** un paso por caso. Cada paso deja el sitio construible y commiteable.

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| Seis componentes a medida inflan el spec y el tiempo de implementación | Un paso por caso, cada uno commiteable por separado. Se puede parar tras cualquier paso. |
| Los componentes nuevos rompen en móvil (rejilla inclinada, plano) | Probar en 375 px, 768 px y 1440 px durante cada paso; respetar `prefers-reduced-motion`. |
| Los SVG de Rivard y Lierre desentonan con los seis existentes | Reutilizar la paleta de `DESIGN.md` y comparar lado a lado en `/galerie`. |
| Las entradas de `GALLERY` nuevas alteran el diseño del lightbox | Probar el lightbox con las ocho piezas. |
| `uid` aleatorio de `Visuel` provoca diferencias en builds repetidos | No afecta a funcionalidad. Ignorarlo en cualquier comparación de HTML. |

## What is **not** in this spec

- Fotografía, vídeo o datos reales.
- Cambios en la arquitectura de bloques o en ombelle y veriane.
- SEO, sitemap y Open Graph.
- Enlaces `#` que no sean de proyectos.
- EN/ES.
