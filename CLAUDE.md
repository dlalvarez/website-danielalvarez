# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Portfolio website built on the Astro "basics" starter (Astro 7, Node >=22.23.4, strict TypeScript via `astro/tsconfigs/strict`). Trilingual (FR default, EN, ES). No tests, linter, or formatter configured. Integrations: `@astrojs/sitemap`; adapter `@astrojs/vercel` when `VERCEL` is set (Vercel builds, hosting for now), otherwise `@astrojs/node` (`standalone`).

## Commands

- `npm run dev` — dev server at `localhost:4321`
- `npm run build` — production build to `./dist/`
- `npm run preview` — serve the built site
- Build output is `dist/client` (static, what the check scripts read) and `dist/server`. Production: `HOST=0.0.0.0 PORT=4321 node dist/server/entry.mjs`.
- `docker compose up --build` — container on `localhost:4321` (see `docs/deploy-synology.md`)
- `SITE_MODE` (`astro:env`, read at build): `construction` or `maintenance` → `allPages()` builds only the `Bientot` view (`src/views/Bientot.astro`, prop `mode`, texts in dictionary keys `bientot` / `maintenance`) at `/`, `/en`, `/es`; `404.astro` redirects any other URL to the page of its language; `POST /api/bientot` emails the visitor's address to `CONTACT_TO` via Resend (subject depends on the mode). Guide metrics per word in `src/config/bientot-metrics.json` (build fails if a `mot` has none). `production` (default) → full site. Vercel: change the env var, then Redeploy. Local: `SITE_MODE=construction` in `.env`, restart dev. See `docs/mode-construction.md`.
- `npm run check:i18n` — source-level trilingual consistency: same case block ids/types, same article `translationKey`/headings, same dictionary keys, `REVIEW` marks, entries in `docs/i18n-review.md`, no `non traduit` leftovers
- `npm run check:links` — after `npm run build`, fail on `href="#"`, internal links with no file in `dist/`, and `#id` anchors missing on the same page
- `npm run check` — `astro check` type check (must stay at 0 errors)
- `npm run check:seo` — after `npm run build`, validates every `dist/**/*.html`: title, unique description of 70–160 chars, absolute canonical, `og:*`, `twitter:card`, robots vs sitemap. With `NODE_ENV=production` it also fails on `localhost` canonicals.

Per `AGENTS.md`, start the dev server in background mode: `astro dev --background`. Manage it with `astro dev stop`, `astro dev status`, `astro dev logs`.

## Architecture

Routing is code, not files: `src/pages/[...path].astro` is the single router; it renders `allPages()` from `src/i18n/pages.ts` (one entry per page per language, each with `urls` = its URL in all three languages). Views live in `src/views/` (one per page type, prop `lang`). Only `404.astro`, `robots.txt.ts` and `api/contact.ts` remain in `src/pages/`. Shared shell: `src/layouts/Layout.astro` (props `lang`, `urls`), components in `src/components/`, static files in `public/`.

### i18n (SPEC 07)

- **URLs:** `src/i18n/routes.ts` (`ROUTES`, `SEGMENTS`: translated paths per language); FR has no prefix, `/en/...`, `/es/...`. Build links with `localizedPath(routeId, lang, ...tail)` from `src/i18n/utils.ts` (also `alternates`, `journalPagePath`, `prototypePath`, `localizeHref` for French paths stored in data, `fmt`).
- **Texts:** `src/i18n/ui/fr.ts` is the source of truth; `en.ts`/`es.ts` are typed `Dictionary` so `astro check` fails on a missing key. Read with `t(lang)`. HTML in dictionaries is rendered with `set:html` only (repo files, never visitor data).
- **Never hardcode copy in a view or component:** add a key to all three dictionaries. Stable ids (disciplines, contact options) are keys; labels are translated.
- **Every translated file** starts with `REVIEW: traducción directa del francés, pendiente de revisión por Daniel` and is listed in `docs/i18n-review.md`.
- hreflang/x-default/og:locale come from `Seo.astro` using `urls`; a build hook in `astro.config.mjs` adds `xhtml:link` alternates to the sitemap.
- Legal page EN/ES carry a "French version prevails" note; no legal review yet.

### Case studies (`/projets/<slug>`, `/en/projects/<slug>`, `/es/proyectos/<slug>`)

One view, `src/views/Case.astro`, renders every case study. It is the only case template: never add a per-project `.astro` page. `src/views/Prototype.astro` renders the full-screen prototype (`bare` layout) for every case with a `prototype` block.

- **Content:** one `CaseStudy` per project and language in `src/config/projects/<slug>/{fr,en,es}.ts` (types in `src/types/index.ts`). `CASES[lang][slug]` is built with `import.meta.glob`; `allPages()` builds pages from it. `slug` is the same in all languages and must match the `PROJECTS` entry. Block ids and types must be identical across languages (`check:i18n`). Internal links in case data are written in French (`/galerie`, `/distinctions`) and localized at render time.
- **Blocks:** `CaseStudy.blocks` is an ordered list of typed blocks. `src/components/case/blockRegistry.ts` maps each `type` to a component and `BlockRenderer.astro` renders it. An unregistered `type` fails the build, naming the case `slug` and block `id`.
- **Generic blocks** (`src/components/case/blocks/`): `text`, `figure`, `gallery`, `quote`, `video`, plus `CaseHero`, `CaseFacts`, `SectionHeader`, `BlockShell`, `NextProject`. **Custom blocks** (`case/ombelle/`, `case/veriane/`; the only prop is `slug`, passed by `BlockRenderer`) are registered with `shell: true` and rendered inside `BlockShell` (section + numbered header from `section`).
- **New block type:** add the component, add the type to `BlockType`/`Block`, register it in `blockRegistry`. Case components are imported only from `blockRegistry`, never from a page.
- **Layout:** `joinPrev` (px) glues a block to the previous one (`tight` is computed in `[slug].astro`); `quote.size` is `'lg' | 'md'`; `CaseStudy.heroSplit` sets the hero title columns (default 8); `metaTitle` overrides the tab title.
- **Fluid titles:** the `CaseHero` `h1` (`clamp(56px,18vw,136px)`) and the `NextProject` title (`clamp(40px,12vw,88px)`) scale with the viewport so no case overflows at 320 px; desktop sizes are unchanged.
- **Styles:** shared case styles live in `src/styles/case.css`, imported only by `[slug].astro` (`.cap`, `.ph`, `.next` clash with other pages, so keep them out of `global.css`).
- **Next project:** `getNextProject(slug)` follows `PROJECTS` order, circular, skipping projects without an entry in `CASES`.

### Journal (`/journal`, `/en/journal`, `/es/diario`)

Articles are a content collection, not pages: never add a per-article `.astro` page.

- **Content:** one Markdown file per article and language in `src/content/journal/<lang>/<slug>.md` (file name = translated URL slug; the three versions share `translationKey`, which the language switcher uses). Frontmatter is validated by the Zod schema in `src/content.config.ts` (`translationKey`, `title`, `description`, `date`, `category`, `readingMinutes`, `hero`, optional `note`). An unknown `category` fails the build. Markdown only: `##` subtitle, `>` pull quote, `-` lists. `smartypants` is off in `astro.config.mjs` to keep straight quotes.
- **Categories and paging:** `src/config/journal.ts` (`JOURNAL_CATEGORIES` with label and slug per language, `JOURNAL_PAGE_SIZE = 4`). Helpers (per-language entries sorted by date desc, read-next, links, date format) in `src/utils/journal.ts`.
- **Routes:** `src/views/JournalIndex.astro` (kinds `index` = page 1 with the newest article featured, `page` = pages 2..N with a manual `slice`, `category`) and `src/views/JournalArticle.astro` ("read next" = next two by date, circular). Generated by `allPages()`.
- **Components** (`src/components/journal/`): `JournalVisual` (6 `hero.kind` visuals, `card` or `header` variant), `ArticleCard`, `CategoryNav`, `Pagination`, `JournalList` (shared listing layout).
- **Styles:** `.prose` (article body, Markdown output) lives in `src/styles/global.css`.
- New articles with invented text start with `<!-- PLACEHOLDER: texte fictif -->`.

### Contact form (SPEC 06)

- `output` stays `'static'`; only `src/pages/api/contact.ts` and `src/pages/api/bientot.ts` (`prerender = false`, POST) run on demand (Vercel Functions on Vercel, Node server elsewhere). Never add other on-demand routes without a reason.
- Shared validation: `src/utils/contact-validation.ts` (client + server), options and limits in `src/config/contact.ts`. The endpoint checks `Origin` vs `Host` (403), body size (413), honeypot `website` and `elapsedMs` (silent 200), per-IP limit via `src/utils/rate-limit.ts` (429, first `X-Forwarded-For` address), then sends through Resend. Both endpoints send with `sendMail()` from `src/utils/resend.ts` (REST `fetch`, explicit `User-Agent` because Resend returns 403 without it, 8 s timeout, `[resend]` server log on failure). Env vars are `astro:env` secrets declared in `astro.config.mjs`, read at runtime (`RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` comma-separated, optional `RESEND_API_URL` for a local mock); never read them from `process.env` (it misses `.env` in dev). Missing vars → 500 `unavailable`, never says which. Setup: `docs/resend.md`.
- Client `src/scripts/contact-form.ts` reads `PUBLIC_CONTACT_ENDPOINT` at build time. Unset → demo mode (simulated success + "Mode démo" notice, no network). The Dockerfile defaults it to `/api/contact`.
- Test the endpoint with a mock Resend server (`RESEND_API_URL=http://localhost:PORT/...`); never use a real key in versioned files.

### SEO (SPEC 05)

- `SITE_URL` env var (see `.env.example`) sets `site` in `astro.config.mjs`; default `http://localhost:4321`. Canonicals, `og:url`/`og:image` and the sitemap derive from it. Set it at deploy time.
- `Layout.astro` props `lang`, `urls`, `title`, `description` (default `t(lang).site.defaultDescription`), `image`, `type`, `noindex`, `jsonLd` feed `src/components/Seo.astro`. Every page needs its own description (70–160 chars). `noindex` on 404, the gallery, prototypes and Journal pages 2..N in every language; the sitemap filter in `astro.config.mjs` excludes the same pages.
- Fonts are self-hosted (`@fontsource/instrument-serif`, `@fontsource/inter`, imported in `Layout.astro`); never add Google Fonts back.

Docs: https://docs.astro.build (routing, components, content collections, styling, i18n guides linked from `AGENTS.md`).
