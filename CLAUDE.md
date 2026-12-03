# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Portfolio website built on the Astro "basics" starter (Astro 7, Node >=22.23.4, strict TypeScript via `astro/tsconfigs/strict`). Still near-starter state: `src/pages/index.astro` renders `src/components/Welcome.astro` inside `src/layouts/Layout.astro`. No tests, linter, or formatter configured. No integrations in `astro.config.mjs`.

## Commands

- `npm run dev` — dev server at `localhost:4321`
- `npm run build` — production build to `./dist/`
- `npm run preview` — serve the built site
- `npx astro check` — type check (needs `@astrojs/check` + `typescript`, not installed yet)

Per `AGENTS.md`, start the dev server in background mode: `astro dev --background`. Manage it with `astro dev stop`, `astro dev status`, `astro dev logs`.

## Architecture

Standard Astro layout: file-based routing in `src/pages/`, shared page shell in `src/layouts/Layout.astro`, reusable components in `src/components/`, bundled assets in `src/assets/`, static pass-through files in `public/`.

Docs: https://docs.astro.build (routing, components, content collections, styling, i18n guides linked from `AGENTS.md`).
