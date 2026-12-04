# SPEC 04 — Enlaces muertos, CV, redes y prototipo a pantalla completa

> **Status:** Implementado
> **Depends on:** SPEC 01, SPEC 02, SPEC 03
> **Date:** 2026-12-03
> **Objective:** Eliminar todos los `href="#"` que quedan en el sitio dando a cada enlace un destino real, y añadir un script que lo verifique en el build.

## Por qué existe este spec

Tras los SPEC 01–03, los enlaces de proyectos y del Journal ya funcionan. Quedan enlaces sueltos (redes, CV, distinciones, prototipo, miniaturas de Parcours, correo en Legal) que no pertenecen a ninguna de esas áreas. Este spec los cierra y añade una comprobación automática para que no vuelvan a aparecer.

## Scope

**In:**

- Redes sociales: URLs ficticias en `SITE.social` (`src/config/site.ts`), abiertas en pestaña nueva.
- CV: archivo `public/cv-daniel-alvarez.pdf` de una página con datos ficticios, y botón de descarga real en `a-propos` y `parcours`.
- Distinctions: dos enlaces externos ficticios ("Voir la captation", "Écouter") con URLs de dominio reservado.
- Prototipo de Vériane: página a pantalla completa `/projets/veriane/prototype` y enlace "Plein écran" real.
- Parcours: las miniaturas abren la galería en la pieza correcta (`/galerie?i=N`).
- Legal: el correo pasa a `mailto:`.
- Script `scripts/check-links.mjs` y comando `npm run check:links`.

**Out of scope (para specs futuros):**

- Perfiles sociales y CV reales (los aporta Daniel).
- Prototipo interactivo de 12 pantallas: la página muestra el mismo mockup ampliado.
- El enlace EN de "Lire en" en los artículos del Journal (SPEC 07).
- Enlaces de proyectos y de Journal (SPEC 01–03).
- Metadatos SEO y Open Graph (SPEC 05).
- Backend del formulario (SPEC 06).

## Data model

```ts
// src/config/site.ts — cambios
export const SITE = {
  // …
  social: [
    // PLACEHOLDER: URLs ficticias, reemplazar por las reales.
    { label: 'Instagram', href: 'https://www.instagram.com/danielalvarez.design' },
    { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/danielalvarez-design' },
    { label: 'Behance',   href: 'https://www.behance.net/danielalvarez' },
  ],
  cv: { href: '/cv-daniel-alvarez.pdf', label: 'PDF · 0 Ko' },   // el tamaño real se escribe en el paso 2
} as const;
```

```ts
// src/config/distinctions.ts (nuevo; las URLs salen de la página, no de otro sitio)
export const DISTINCTION_LINKS = {
  captation: 'https://example.com/captation-forme-et-fonction',   // PLACEHOLDER
  balado:    'https://example.com/balado-marges-episode-12',      // PLACEHOLDER
} as const;
```

Convenciones:

- Todo enlace externo lleva `target="_blank" rel="noopener noreferrer"` y un texto accesible que indica "(nouvel onglet)".
- Los dominios `example.com` están reservados y nunca apuntan a un tercero. Las URLs de redes usan dominios reales y pueden coincidir con cuentas ajenas: se marcan `PLACEHOLDER`.
- `/galerie?i=N` usa el parámetro `i` que `src/scripts/lightbox.ts` ya lee (índice 1-based en `GALLERY`).
- La página `/projets/veriane/prototype` usa el layout `bare` y se genera desde los casos que tengan un bloque `prototype`, no para un slug fijo.
- El script de comprobación ignora una excepción explícita: `a[lang="en"][href="#"]` dentro de `src/content/journal` (SPEC 07).

## Implementation plan

1. Actualizar `SITE.social` con las URLs ficticias y añadir `rel`/`target` en `Footer.astro` y `contact.astro`.
2. Generar `public/cv-daniel-alvarez.pdf` (1 página, con los datos de `parcours.astro` y la marca "Ejemplo — datos ficticios") y escribir su tamaño real en `SITE.cv.label`. Prueba: abrir el PDF desde `npm run dev`.
3. Reemplazar `href="#"` por `SITE.cv.href` en `a-propos.astro` y `parcours.astro`, con atributo `download`, y mostrar `SITE.cv.label`.
4. Crear `src/config/distinctions.ts` y usar sus URLs en `distinctions.astro`, con `target="_blank"` y "(nouvel onglet)".
5. En `legal.astro`, cambiar el enlace del correo a `mailto:${SITE.email}`.
6. Corregir las miniaturas de `parcours.astro`: cada una enlaza a `/galerie?i=N` según su posición en `GALLERY`. La miniatura "présentation client" no tiene pieza en la galería: se convierte en figura sin enlace.
7. Crear `src/pages/projets/[slug]/prototype.astro` con `getStaticPaths()` sobre los casos con bloque `prototype` (hoy solo Vériane): layout `bare`, mockup ampliado, enlace "Fermer" de vuelta a `/projets/<slug>`. Probar en 375 px y 1440 px.
8. En `Prototype.astro`, apuntar "Plein écran ↗" a `/projets/<slug>/prototype`. El componente recibe `slug` por prop.
9. Escribir `scripts/check-links.mjs`: recorre `dist/**/*.html`, falla si encuentra `href="#"` (excepto la excepción documentada), si un enlace interno no tiene archivo en `dist/`, o si un ancla `#id` no existe en la misma página. Añadir `"check:links": "node scripts/check-links.mjs"` a `package.json`.
10. Ejecutar `npm run build && npm run check:links`. Corregir cualquier enlace que el script detecte y que este spec no haya cubierto.
11. Actualizar `CLAUDE.md` con el comando `npm run check:links`.

## Acceptance criteria

- [x] `npm run build && npm run check:links` termina con código 0.
- [x] `grep -rn 'href="#"' dist` no devuelve resultados, salvo el enlace EN de "Lire en".
- [x] Footer y Contact muestran las tres redes con `target="_blank"` y `rel="noopener noreferrer"`.
- [x] `SITE.social` lleva el comentario `PLACEHOLDER`.
- [x] `public/cv-daniel-alvarez.pdf` existe, tiene 1 página y se descarga desde A propos y desde Parcours.
- [x] La etiqueta de tamaño del botón del CV coincide con el tamaño real del archivo (±1 Ko).
- [x] "Voir la captation" y "Écouter" apuntan a URLs `example.com` y abren en pestaña nueva.
- [x] El correo de `legal` es un enlace `mailto:` a `SITE.email`.
- [x] Cada miniatura de Parcours que tiene pieza en la galería abre `/galerie?i=N` mostrando esa pieza.
- [x] La miniatura "présentation client" no es un enlace.
- [x] `/projets/veriane/prototype/` existe, usa el layout `bare` y tiene un enlace de cierre a `/projets/veriane`.
- [x] "Plein écran ↗" de Vériane enlaza a `/projets/veriane/prototype`.
- [x] `check-links` falla si se añade a una página un enlace interno a una ruta inexistente.
- [x] `check-links` falla si se añade `href="#"`.
- [x] `check-links` falla si se añade un enlace `#id` sin elemento con ese `id` en la misma página.

## Decisions

- **Yes:** URLs ficticias para las redes, marcadas `PLACEHOLDER`. Mantiene el diseño completo; el riesgo de que coincidan con cuentas reales queda anotado.
- **No:** ocultar las redes. Se pierde una parte del diseño.
- **Yes:** PDF placeholder de 1 página en `public/`. El botón descarga un archivo real y se prueba de extremo a extremo.
- **No:** ocultar el botón o enviarlo a `/contact`. Cambia la función del diseño.
- **Yes:** `example.com` para los enlaces de Distinctions. Es un dominio reservado que nunca apunta a un tercero.
- **Yes:** página de prototipo a pantalla completa, con el mismo mockup ampliado. Cumple el enlace sin inventar 12 pantallas.
- **No:** prototipo de 12 pantallas. Es diseño nuevo, otro spec.
- **Yes:** `/galerie?i=N` para las miniaturas. El lightbox ya lee ese parámetro; no hay que tocar `lightbox.ts`.
- **Yes:** `scripts/check-links.mjs` y `npm run check:links`. Sin comprobación automática, los `#` reaparecen.
- **No:** añadir un linter o una dependencia para esto. Un script de Node sin dependencias basta.
- **Yes:** excepción documentada para el enlace EN de "Lire en". Pertenece al SPEC 07.

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| Una URL de red inventada coincide con una cuenta real de un tercero | Comentario `PLACEHOLDER` en `SITE.social` y aviso en el resumen del spec; se reemplazan con las reales antes de publicar. |
| El PDF ficticio se publica como si fuera el CV real | Marca visible "Ejemplo — datos ficticios" en el propio PDF. |
| `check-links` da falsos positivos con anclas generadas por JavaScript | Solo valida `id` presentes en el HTML estático; documentar la limitación en el script. |
| La página de prototipo duplica el CSS del componente | Reutilizar el mismo SVG del componente en lugar de copiarlo. |
| Las miniaturas de Parcours apuntan al índice equivocado si `GALLERY` cambia de orden | Calcular el índice a partir de `GALLERY.findIndex` en lugar de números fijos. |

## What is **not** in this spec

- Perfiles sociales y CV reales.
- Prototipo interactivo de 12 pantallas.
- El enlace EN de "Lire en" (SPEC 07).
- Enlaces de proyectos y del Journal (SPEC 01–03).
- SEO, formulario, EN/ES.
