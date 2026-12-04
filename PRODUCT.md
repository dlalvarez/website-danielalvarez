# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: prospective clients (companies, cultural institutions, startups) in Québec and beyond, deciding whether to hire Daniel Alvarez, a Montréal graphic designer, for brand identity work. Success for them is a contact/project inquiry.

Secondary: peers and award juries, who judge craft and rigor (the site has a Distinctions page).

## Product Purpose

Personal portfolio of Daniel Alvarez, graphic designer: visual identity and art direction, also graphic design, packaging, editorial and UX/UI. It shows selected work as case studies, gives background (À propos, Parcours, Distinctions, Journal, Galerie), and converts visitors to contact. Success: qualified project inquiries and credibility with peers.

## Positioning

Identity systems built to last ("des identités qui durent", "penser au jour mille"): a solo designer who delivers complete systems others can run without him, from naming to print to screen, working in French, English and Spanish. Positioning claim comes from existing copy; Daniel has not yet confirmed it as final.

## Operating Context

Static Astro site (Astro 7, strict TypeScript, Tailwind 4 via Vite). Pages: home, projects (index, plus one case-study view per project from a typed block list in `src/config/projects/<slug>/<lang>.ts`), journal (content collection in `src/content/journal/<lang>/`: index, pages of 4, categories, articles), about, career, awards, gallery, contact, legal, 404. All pages exist in French (default, unprefixed), English (`/en/`) and Spanish (`/es/`) with translated URLs, served by a single router (`src/pages/[...path].astro`) over views in `src/views/`. Components: Header, Footer, LangSwitch, Visuel, case/.

## Capabilities and Constraints

- French is the primary and source language; EN and ES are full translations drafted by Claude and pending native review by Daniel (see `docs/i18n-review.md`). Texts live in `src/i18n/ui/`, never in views.
- Case studies are data, not pages: each is a `CaseStudy` (ordered typed blocks) in `src/config/projects/<slug>.ts`, rendered by the case view. All eight case studies exist in the three languages.
- Contact form and CV download are placeholders; the destination and backend are undecided.
- Project visuals come from a `Visuel` component (placeholder renderings), not real photography.

## Brand Commitments

Name: Daniel Alvarez. Designer's own voice, first person singular, French. Existing Instrument Serif + Inter pairing and the warm off-white / near-black / blue accent palette are the incumbent look; no visual commitment was made binding during init.

## Evidence on Hand

Most content in the repo is **placeholder**: project names, clients, employers (Studio Cap-Blanc, Atelier Boréal), awards, dates, "since 2018", availability line ("printemps 2027"), CV details. Only Daniel's name, Montréal base, discipline and trilingual working languages are treated as real. Do not cite placeholder items as fact in new copy, and flag them for replacement. No real testimonials, photography, or press are on hand.

## Product Principles

1. The work leads; the interface recedes.
2. Show systems, not just logos: case studies explain process and outcomes.
3. Speak as one person, in plain, precise language.
4. Never fabricate proof: clients, awards, metrics and testimonials come from Daniel.
5. Make contact easy from every page.

## Accessibility & Inclusion

No product-specific standard established. Trilingual audience (FR/EN/ES); default to WCAG AA and respect `prefers-reduced-motion` (already honored).
