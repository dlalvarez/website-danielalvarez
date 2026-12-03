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
