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

Static Astro site (Astro 7, strict TypeScript, Tailwind 4 via Vite). Pages: home, projets (index, plus `/projets/[slug]`: one dynamic route that renders each case study from a typed block list in `src/config/projects/`), journal (content collection of Markdown articles in `src/content/journal/`: index and `/journal/page/N` with 4 per page, `/journal/categorie/<slug>`, `/journal/<slug>`), à propos, parcours, distinctions, galerie, contact, légal, 404. Components: Header, Footer, LangSwitch, Visuel, case/. i18n configured for fr (default, unprefixed), en, es.

## Capabilities and Constraints

- French is the primary language; EN and ES translations are planned, not built. Keep the i18n routing config.
- Case studies are data, not pages: each is a `CaseStudy` (ordered typed blocks) in `src/config/projects/<slug>.ts`, rendered by `/projets/[slug]`. Ombelle and Vériane exist; other home-page project cards link to `#` and are unfinished.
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
