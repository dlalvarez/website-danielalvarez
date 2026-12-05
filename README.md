# Portafolio de diseño

Sitio web para publicar el portafolio personal de un diseñador de branding, identidad y otros tipos de diseño.

## Objetivo

- Prototipo del portafolio. El contenido es ficticio, solo de ejemplo.
- Páginas, estructura y dirección visual vienen de diseños elaborados previamente con Claude Design.
- Sitio multi idioma.

## Stack

- [Astro](https://docs.astro.build) 7, TypeScript estricto.
- [Tailwind CSS](https://tailwindcss.com) v4, integrado con `@tailwindcss/vite`. Estilos globales en `src/styles/global.css`.
- Node >= 22.23.4.

## Estructura

```text
/
├── public/
├── src
│   ├── components
│   ├── layouts
│   ├── pages
│   └── styles
└── package.json
```

Más abajo, en "Filesystem a implementar", están las carpetas previstas.

## Marca y favicon

Marca **provisional**: monograma «Da.» (Instrument Serif, convertido a trazos). Se sustituye cuando exista la identidad definitiva; basta con reemplazar los archivos manteniendo los nombres.

- `public/`: `favicon.ico` (16/32/48), `favicon.svg`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `site.webmanifest`.
- `public/img/`: `logo-da-positif.svg` y `logo-da-inverse.svg` (fondo transparente, web e impresión).
- Etiquetas `<head>` en `src/layouts/Layout.astro` (plantilla única de todas las páginas, FR/EN/ES); `theme-color` `#F7F5F0`.
- Cabeceras en `vercel.json`: `site.webmanifest` como `application/manifest+json` y caché larga (`max-age=31536000, immutable`) para los iconos. Si cambia la marca sin cambiar los nombres, la caché del navegador puede mostrar la antigua hasta un año: renombrar los archivos o quitar `immutable`.
- Archivo fuente: `favicon-da.zip` (no versionado). Colores: tinta `#161616`, papel `#F7F5F0`, acento `#2F4858`, acento sobre tinta `#8FB3C6`.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Filesystem a implementar

src
- pages ok
- components ok
- layouts ok
- styles ok
- scripts ok
- types ok
- utils ok
- config ok
