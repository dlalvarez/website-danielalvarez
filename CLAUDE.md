# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Portfolio website built on the Astro "basics" starter (Astro 7, Node >=22.23.4, strict TypeScript via `astro/tsconfigs/strict`). Still near-starter state: `src/pages/index.astro` renders `src/components/Welcome.astro` inside `src/layouts/Layout.astro`. No tests, linter, or formatter configured. Integrations: `@astrojs/sitemap`; adapter `@astrojs/node` (`standalone`).

## Commands

- `npm run dev` — dev server at `localhost:4321`
- `npm run build` — production build to `./dist/`
- `npm run preview` — serve the built site
- Build output is `dist/client` (static, what the check scripts read) and `dist/server`. Production: `HOST=0.0.0.0 PORT=4321 node dist/server/entry.mjs`.
- `docker compose up --build` — container on `localhost:4321` (see `docs/deploy-synology.md`)
- `npm run check:links` — after `npm run build`, fail on `href="#"`, internal links with no file in `dist/`, and `#id` anchors missing on the same page (documented exception: the EN link in journal articles, SPEC 07)
- `npm run check` — `astro check` type check (must stay at 0 errors)
- `npm run check:seo` — after `npm run build`, validates every `dist/**/*.html`: title, unique description of 70–160 chars, absolute canonical, `og:*`, `twitter:card`, robots vs sitemap. With `NODE_ENV=production` it also fails on `localhost` canonicals.

Per `AGENTS.md`, start the dev server in background mode: `astro dev --background`. Manage it with `astro dev stop`, `astro dev status`, `astro dev logs`.

## Architecture

Standard Astro layout: file-based routing in `src/pages/`, shared page shell in `src/layouts/Layout.astro`, reusable components in `src/components/`, bundled assets in `src/assets/`, static pass-through files in `public/`.

### Case studies (`/projets/<slug>`)

One dynamic route, `src/pages/projets/[slug].astro`, renders every case study. It is the only case template: never add a per-project `.astro` page. `src/pages/projets/[slug]/prototype.astro` renders the full-screen prototype (`bare` layout) for every case with a `prototype` block.

- **Content:** one `CaseStudy` per project in `src/config/projects/<slug>.ts` (types in `src/types/index.ts`: `CaseStudy`, `Block`, `CaseSection`). Register it in `CASES` in `src/config/projects.ts`; `getStaticPaths()` builds pages from `CASES`. `slug` must match the `PROJECTS` entry (`href: '/projets/<slug>'`).
- **Blocks:** `CaseStudy.blocks` is an ordered list of typed blocks. `src/components/case/blockRegistry.ts` maps each `type` to a component and `BlockRenderer.astro` renders it. An unregistered `type` fails the build, naming the case `slug` and block `id`.
- **Generic blocks** (`src/components/case/blocks/`): `text`, `figure`, `gallery`, `quote`, `video`, plus `CaseHero`, `CaseFacts`, `SectionHeader`, `BlockShell`, `NextProject`. **Custom blocks** (`case/ombelle/`, `case/veriane/`; the only prop is `slug`, passed by `BlockRenderer`) are registered with `shell: true` and rendered inside `BlockShell` (section + numbered header from `section`).
- **New block type:** add the component, add the type to `BlockType`/`Block`, register it in `blockRegistry`. Case components are imported only from `blockRegistry`, never from a page.
- **Layout:** `joinPrev` (px) glues a block to the previous one (`tight` is computed in `[slug].astro`); `quote.size` is `'lg' | 'md'`; `CaseStudy.heroSplit` sets the hero title columns (default 8); `metaTitle` overrides the tab title.
- **Styles:** shared case styles live in `src/styles/case.css`, imported only by `[slug].astro` (`.cap`, `.ph`, `.next` clash with other pages, so keep them out of `global.css`).
- **Next project:** `getNextProject(slug)` follows `PROJECTS` order, circular, skipping projects without an entry in `CASES`.

### Journal (`/journal`)

Articles are a content collection, not pages: never add a per-article `.astro` page.

- **Content:** one Markdown file per article in `src/content/journal/<slug>.md`; file name = `id` = URL slug. Frontmatter is validated by the Zod schema in `src/content.config.ts` (`title`, `description`, `date`, `category`, `readingMinutes`, `hero`, optional `note`). An unknown `category` fails the build. Markdown only: `##` subtitle, `>` pull quote, `-` lists. `smartypants` is off in `astro.config.mjs` to keep straight quotes.
- **Categories and paging:** `src/config/journal.ts` (`JOURNAL_CATEGORIES`, `JOURNAL_PAGE_SIZE = 4`). Helpers (sorted by date desc, read-next, links, date format) in `src/utils/journal.ts`.
- **Routes:** `journal/index.astro` (page 1, newest article featured), `journal/page/[page].astro` (pages 2..N, manual `slice`, no `paginate()` because it clashes with `[slug]`), `journal/categorie/[categorie].astro`, `journal/[slug].astro` (article, "À lire ensuite" = next two by date, circular).
- **Components** (`src/components/journal/`): `JournalVisual` (6 `hero.kind` visuals, `card` or `header` variant), `ArticleCard`, `CategoryNav`, `Pagination`, `JournalList` (shared listing layout).
- **Styles:** `.prose` (article body, Markdown output) lives in `src/styles/global.css`.
- New articles with invented text start with `<!-- PLACEHOLDER: texte fictif -->`.

### Contact form (SPEC 06)

- `output` stays `'static'`; only `src/pages/api/contact.ts` (`prerender = false`, POST) runs on demand under the Node adapter. Never add other on-demand routes without a reason.
- Shared validation: `src/utils/contact-validation.ts` (client + server), options and limits in `src/config/contact.ts`. The endpoint checks `Origin` vs `Host` (403), body size (413), honeypot `website` and `elapsedMs` (silent 200), per-IP limit via `src/utils/rate-limit.ts` (429, first `X-Forwarded-For` address), then sends through Resend with `fetch`. Env vars are read from `process.env` at runtime (`RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, optional `RESEND_API_URL` for a local mock). Missing vars → 500 `unavailable`, never says which.
- Client `src/scripts/contact-form.ts` reads `PUBLIC_CONTACT_ENDPOINT` at build time. Unset → demo mode (simulated success + "Mode démo" notice, no network). The Dockerfile defaults it to `/api/contact`.
- Test the endpoint with a mock Resend server (`RESEND_API_URL=http://localhost:PORT/...`); never use a real key in versioned files.

### SEO (SPEC 05)

- `SITE_URL` env var (see `.env.example`) sets `site` in `astro.config.mjs`; default `http://localhost:4321`. Canonicals, `og:url`/`og:image` and the sitemap derive from it. Set it at deploy time.
- `Layout.astro` props `title`, `description` (default `SITE.defaultDescription`), `image`, `type`, `noindex`, `jsonLd` feed `src/components/Seo.astro`. Every page needs its own description (70–160 chars). `noindex` on 404, `/galerie`, prototypes and Journal pages 2..N; the sitemap filter in `astro.config.mjs` excludes the same pages.
- Fonts are self-hosted (`@fontsource/instrument-serif`, `@fontsource/inter`, imported in `Layout.astro`); never add Google Fonts back.

Docs: https://docs.astro.build (routing, components, content collections, styling, i18n guides linked from `AGENTS.md`).
