# Revisión de traducciones (SPEC 07)

Todo el texto en inglés y en español fue redactado por Claude a partir del francés. Daniel debe revisarlo antes de publicar.

## Qué revisar

- **Registro y sentido:** tono directo en primera persona, sin calcos del francés.
- **Variante del español:** se usó español neutro con `es_LA` en `og:locale`. Cambiar a `es_ES` si corresponde.
- **Inglés:** ortografía canadiense (`colour`, `neighbourhood`, `centre`).
- **`src/views/Legal` (clave `legal` en los diccionarios):** sin revisión jurídica. Las versiones EN y ES indican que la versión francesa prevalece. Hace falta una revisión jurídica antes de publicar.
- **Texto de la página legal sobre el «témoin technique»:** la página afirma que el sitio usa un solo témoin para recordar el idioma, pero hoy no se guarda ningún témoin de idioma (no hay redirección por idioma ni cookie). Corregir en los tres idiomas.
- **Datos ficticios:** los textos con `PLACEHOLDER` siguen siendo ficticios en los tres idiomas.

## Cómo marcar un archivo como revisado

Cuando Daniel termina un archivo, cambiar «Pendiente» por «Revisado (fecha)» y borrar su comentario `REVIEW:` de cabecera. El script `npm run check:i18n` exige la marca `REVIEW` mientras el archivo siga en esta lista como pendiente; al marcar un archivo como revisado, quitar también la marca del archivo.

## Archivos traducidos

| Archivo | Estado |
| --- | --- |
| `src/config/projects/basse-ville/en.ts` | Pendiente |
| `src/config/projects/basse-ville/es.ts` | Pendiente |
| `src/config/projects/lierre/en.ts` | Pendiente |
| `src/config/projects/lierre/es.ts` | Pendiente |
| `src/config/projects/lisiere/en.ts` | Pendiente |
| `src/config/projects/lisiere/es.ts` | Pendiente |
| `src/config/projects/nuit-oblique/en.ts` | Pendiente |
| `src/config/projects/nuit-oblique/es.ts` | Pendiente |
| `src/config/projects/ombelle/en.ts` | Pendiente |
| `src/config/projects/ombelle/es.ts` | Pendiente |
| `src/config/projects/rivard/en.ts` | Pendiente |
| `src/config/projects/rivard/es.ts` | Pendiente |
| `src/config/projects/sorbier/en.ts` | Pendiente |
| `src/config/projects/sorbier/es.ts` | Pendiente |
| `src/config/projects/veriane/en.ts` | Pendiente |
| `src/config/projects/veriane/es.ts` | Pendiente |
| `src/content/journal/en/a-palette-is-not-chosen.md` | Pendiente |
| `src/content/journal/en/five-questions-before-every-brief.md` | Pendiente |
| `src/content/journal/en/three-days-on-a-jury.md` | Pendiente |
| `src/content/journal/en/typesetting-in-three-languages.md` | Pendiente |
| `src/content/journal/en/what-paper-teaches-me-about-screens.md` | Pendiente |
| `src/content/journal/en/why-a-logo-is-never-finished.md` | Pendiente |
| `src/content/journal/es/cinco-preguntas-antes-de-cada-brief.md` | Pendiente |
| `src/content/journal/es/componer-en-tres-idiomas.md` | Pendiente |
| `src/content/journal/es/lo-que-el-papel-me-ensena-sobre-la-pantalla.md` | Pendiente |
| `src/content/journal/es/por-que-un-logo-nunca-esta-terminado.md` | Pendiente |
| `src/content/journal/es/tres-dias-en-un-jurado.md` | Pendiente |
| `src/content/journal/es/una-paleta-no-se-elige.md` | Pendiente |
| `src/i18n/ui/en.ts` | Pendiente |
| `src/i18n/ui/es.ts` | Pendiente |
