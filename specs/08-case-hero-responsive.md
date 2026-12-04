# SPEC 08 — Títulos fluidos en el hero y en "Projet suivant" de los casos

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 02
> **Date:** 2026-12-04
> **Objective:** Hacer fluidos el título del hero (`CaseHero`) y el título de "Projet suivant" (`NextProject`) para que los 8 casos no desborden horizontalmente a 320 px, sin cambio visual a partir de 768 px.

## Por qué existe este spec

Al verificar el SPEC 02 se midió un desborde horizontal en pantallas pequeñas. La causa son dos títulos con tamaño fijo en bloques genéricos:

- `src/components/case/blocks/CaseHero.astro`: `h1` a `font-size:136px`.
- `src/components/case/blocks/NextProject.astro`: título a `font-size:88px`.

Mediciones (Chromium con barra de desplazamiento de 15 px, así que el ancho útil es 15 px menor que el de la ventana):

- A 375 px desbordan ombelle, basse-ville y rivard, por el `h1` del hero.
- A 320 px desbordan los 8 casos. Sorbier y lierre desbordan además por "Projet suivant".
- Quitando hero y `NextProject`, a 320 px no queda ningún otro desborde en los 8 casos.

El SPEC 02 declara fuera de alcance cualquier cambio en los bloques genéricos y lo comprueba con `git diff`. Por eso el arreglo va en un spec propio, sobre `main` con el SPEC 02 ya mergeado.

## Scope

**In:**

- `CaseHero.astro`: el `font-size` del `h1` pasa de `136px` a `clamp(56px,18vw,136px)`.
- `NextProject.astro`: el `font-size` del título pasa de `88px` a `clamp(40px,12vw,88px)`.
- Contingencia en `NextProject.astro`: si a 320 px el contenedor sigue desbordando, se añade `flex-wrap:wrap` a su fila flex.
- Línea nueva en `CLAUDE.md` (sección "Case studies") que describe los títulos fluidos.
- Verificación con medición de geometría y de `scrollWidth` en los 8 casos.

**Out of scope (para specs futuros):**

- La bajada del hero (28 px), el `padding` del hero (96 px / 64 px) y el margen del `breadcrumb` (48 px).
- El título principal de la home (`src/pages/index.astro`, 136 px). Ya escala con media queries (136 → 88 → 56 px).
- Escalones por breakpoint como en la home.
- Rediseño del bloque "Projet suivant" en móvil (por ejemplo, apilar la etiqueta sobre el título).
- Cortar palabras a mitad (`overflow-wrap:anywhere`) como solución.
- Otras páginas del sitio no medidas aquí (`/projets`, `à propos`, `journal`, `contact`).
- Otros bloques que puedan desbordar en casos futuros.

## Data model

Este spec no introduce estructuras de datos. Solo cambia dos valores de `font-size` en componentes existentes.

Convenciones:

- El máximo del `clamp` es el tamaño actual (136 px y 88 px), así que el escritorio no cambia.
- El mínimo del hero (56 px) coincide con el de la home en móvil.
- Las unidades `vw` incluyen la barra de desplazamiento: a 1440 px de ventana, `18vw` ya supera 136 px.
- El hero deja de ser exactamente 136 px por debajo de ~756 px (`136 / 0.18`) y `NextProject` deja de ser 88 px por debajo de ~733 px (`88 / 0.12`).

## Implementation plan

1. Guardar la referencia fuera del repo, antes de tocar código. Con Playwright, sobre un build de `main`, registrar en los 8 casos: posición y tamaño del `h1`, de la bajada y de "Projet suivant", más el alto del documento, a 1440 y 768 px. Registrar también `scrollWidth` y `clientWidth` a 320, 375 y 390 px.
2. En `CaseHero.astro`, cambiar `font-size:136px` por `font-size:clamp(56px,18vw,136px)` en el `h1`. Prueba: `npm run build` termina sin errores y `/projets/rivard/` a 375 px ya no desborda por el hero.
3. En `NextProject.astro`, cambiar `font-size:88px` por `font-size:clamp(40px,12vw,88px)` en el título. Si algún caso sigue desbordando a 320 px, añadir `flex-wrap:wrap` a la fila flex del bloque. Prueba: `npm run build` y medir a 320 px.
4. Añadir a `CLAUDE.md` una línea en "Case studies": los títulos de `CaseHero` y `NextProject` son fluidos con `clamp`.

## Acceptance criteria

- [ ] `npm run build` termina sin errores y genera las 8 páginas bajo `/projets/<slug>/`.
- [ ] A 1440, 1100 y 768 px, el `font-size` calculado del `h1` del hero es `136px` y el del título de "Projet suivant" es `88px`, en los 8 casos.
- [ ] A 375 px, el `font-size` calculado del `h1` del hero es `67.5px` y el de "Projet suivant" es `45px`.
- [ ] A 1440 y 768 px, posición, ancho y alto del `h1`, de la bajada y de "Projet suivant", y el alto del documento, son idénticos a la referencia del paso 1, en los 8 casos.
- [ ] A 320, 375 y 390 px, `document.documentElement.scrollWidth <= document.documentElement.clientWidth` en los 8 casos.
- [ ] `git diff` respecto a `main` toca solo `CaseHero.astro`, `NextProject.astro`, `CLAUDE.md` y el propio spec.
- [ ] `src/pages/index.astro`, `[slug].astro` y los archivos de contenido de `src/config/projects/` no cambian.
- [ ] `CLAUDE.md` menciona que los títulos del hero y de "Projet suivant" son fluidos.

## Decisions

- **Yes:** `clamp` fluido en el `h1`. Es lo pedido, no cambia nada a partir de ~756 px y baja suavemente en móvil.
- **No:** escalones como la home (136 → 88 → 56 px). Cambiarían el aspecto en tablet, donde hoy no hay desborde.
- **No:** `overflow-wrap` como solución. Corta nombres como "Brûlerie" a mitad de palabra.
- **Yes:** ancho mínimo de 320 px. Cubre móviles pequeños. La verificación incluye 320, 375, 390, 768 y 1440 px.
- **Yes:** tocar solo el tamaño del `h1`, no la bajada ni los espacios. Evita un rediseño móvil dentro de un arreglo de desborde.
- **Yes:** incluir `NextProject`. A 320 px también desborda (sorbier y lierre hoy). Sin él no se puede cumplir el criterio de 320 px.
- **Yes:** `flex-wrap:wrap` solo como contingencia en `NextProject`. No cambia el escritorio porque ahí la etiqueta y el título caben en una línea.
- **Yes:** un spec aparte y no un cambio en el SPEC 02. Sus criterios exigen que los bloques genéricos no cambien.
- **No:** tocar el título de la home. Ya tiene sus propias media queries.

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| `18vw` y `12vw` cambian el tamaño entre 700 y 756 px respecto de hoy | El criterio compara geometría a 768 px y 1440 px, no a 700 px. Se acepta el cambio por debajo de ~756 px, donde el título ya no cabría igual. |
| Títulos de varias líneas en móvil ("Coop Habitat Lierre" a 67 px) | Se mantiene `line-height:0.95` sin cambios. La medición de `scrollWidth` no detecta problemas de altura: se revisa a ojo una captura a 375 px. |
| La barra de desplazamiento de las pruebas (15 px) falsea el ancho útil | Se mide con `clientWidth`, no con el ancho de la ventana. En móviles reales la barra suele superponerse, así que el margen es mayor. |
| Un caso futuro con otro bloque ancho desborda a 320 px | Fuera de alcance. La medición de `scrollWidth` de este spec se reutiliza para detectarlo. |

## What is **not** in this spec

- Cambios en la bajada del hero, en los espacios del hero o en la home.
- Escalones por breakpoint o rediseño móvil de "Projet suivant".
- Cortar palabras a mitad como arreglo de desborde.
- Revisión de otras páginas del sitio y de bloques de casos futuros.

Cada una de esas cosas, si se hace, va en su propio spec.
