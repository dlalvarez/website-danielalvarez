---
name: Daniel Alvarez — Portfolio
description: Warm-paper, ink-black, single slate accent; editorial serif display over a quiet grotesque, hairline-ruled and flat.
colors:
  paper: "#F7F5F0"
  surface: "#EFECE5"
  ink: "#161616"
  ink-muted: "#6B6862"
  accent: "#2F4858"
  line: "#DDD8CE"
  line-strong: "#8C877F"
  error: "#9B2C1F"
  success: "#2E5E3E"
typography:
  display:
    fontFamily: "'Instrument Serif', Georgia, 'Times New Roman', serif"
    fontSize: "136px"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Instrument Serif', Georgia, 'Times New Roman', serif"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Instrument Serif', Georgia, 'Times New Roman', serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  full: "50%"
spacing:
  gutter: "24px"
  page-x-desktop: "80px"
  page-x-tablet: "40px"
  page-x-mobile: "20px"
  field-gap: "28px"
  section: "160px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 32px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "52px"
  chip-lang-current:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "44px"
    width: "44px"
---

# Design System: Daniel Alvarez — Portfolio

## Overview

**Creative North Star: "The Printed Specimen"**

The site reads like a bound identity manual laid open on a table: warm uncoated paper, near-black ink, one slate-blue accent used as a proofreader's mark. The work is the plate; the interface is the caption. Type does the expressive job (a large Instrument Serif set tight against a quiet Inter), and everything else steps back into hairlines, numbered labels and generous white space.

Density is low and rhythm is slow: 160px between sections, 120px between case plates, asymmetric placement on a 12-column grid so the page feels composed rather than stacked. Nothing glows, floats or rounds. Structure is drawn with 1px rules, the way a printed grid is.

**Key Characteristics:**
- Serif for voice, sans for utility; italic serif for emphasis ("durent.").
- Square corners everywhere; circles only for tiny status dots.
- Flat and hairline-ruled; no shadows exist in the system.
- Numbered, uppercase micro-labels ("(01) Travail sélectionné", "01") index the content like a manual.
- Slate accent marks state (current page, hover, focus, availability), never decoration.

## Colors

A warm-neutral palette with one cool slate accent. Case studies carry their own artwork palettes (Ombelle, Vériane); those belong to the work and are not system colors.

### Primary
- **Slate Proof** (#2F4858): the only accent. Hover on links and the primary button, current-page underline, focus ring, availability dot, selected-state marks.

### Neutral
- **Warm Paper** (#F7F5F0): page and header background; input fill.
- **Plate Stone** (#EFECE5): media placeholder and image-well background.
- **Specimen Ink** (#161616): body text, headings, primary button fill, checked checkbox.
- **Margin Gray** (#6B6862): secondary text, labels, meta lines, counters.
- **Hairline Sand** (#DDD8CE): all dividers, header and footer rules, menu row borders.
- **Strong Rule** (#8C877F): form control borders, where a field must read as interactive.
- **Proof Red** (#9B2C1F): errors only (invalid borders, error box, messages).
- **Proof Green** (#2E5E3E): success confirmation only.

### Named Rules
**The One Mark Rule.** Slate Proof appears in small doses: an underline, a dot, a ring, a hover. It never fills a section or a large surface.
**The Warm Neutral Rule.** No pure white or pure black on the page. Paper and ink are both tinted; if a new neutral is needed, derive it from this warm family.
**The Work Owns Its Color Rule.** Saturated color enters only inside case-study artwork. Chrome stays neutral so the work reads as the color.

## Typography

**Display Font:** Instrument Serif (Georgia, Times New Roman, serif)
**Body Font:** Inter (system-ui, sans-serif), weights 400, 500, 600, 800 loaded
**Label Font:** Inter, uppercase

**Character:** An editorial serif at large scale paired with a neutral grotesque for reading and interface text. The serif carries personality; the sans stays out of the way.

### Hierarchy
- **Display** (400, 136px home hero / 88px page titles / 56px mobile, line-height 0.95–1, -0.025em): hero and page H1. Tablet scales to 88px and mobile to 56px via `ts-*` helper classes.
- **Headline** (400, 56px → 44px → 34px, 1.05, -0.015em): section H2 such as "Six projets récents".
- **Title** (400, 32px → 28px, 1.15): project names, card titles, footer name.
- **Body** (400, 17px, 1.6): running text on the page; lead paragraphs step up to 19px at max 34em.
- **Body small** (400, 15px, 1.4): nav links, buttons, link rows. 14px for meta and descriptions, 13px for legal and counters.
- **Label** (500, 12px, 0.08em, uppercase, Margin Gray): section markers, footer headings, index numbers.

### Named Rules
**The Italic Emphasis Rule.** Emphasis inside serif headlines is italic serif, never bold, never color.
**The Two-Voices Rule.** Serif for statements and names; sans for everything functional. Do not set paragraphs in the serif or headlines in the sans.

## Layout

A 12-column grid (24px gutter) inside a 1440px max container. Page padding steps 80px desktop (≥1100px), 40px tablet (700–1099px), 20px mobile (<700px). Breakpoints are `tablet: 700px` and `desktop: 1100px`.

Composition is deliberately asymmetric: case cards alternate wide and narrow spans (1/8, 9/13, 3/13, 1/6, 7/13) with staggered top offsets (200–280px) so the column rhythm breaks like an editorial spread. Section padding is generous (112–160px vertical); each section opens with a hairline rule, a numbered label in columns 1–3 and a serif headline in columns 4–10. Footer uses a 4-block grid (4/3/2/3 columns) collapsing to 8 then 4 columns.

Header is sticky, 88px tall (64px on mobile) on paper. Desktop shows inline nav; below 1100px nav collapses into a full-screen numbered menu.

## Elevation & Depth

Flat. There are no shadows in the system. Depth comes from hairline rules (1px Hairline Sand), tonal swap between Warm Paper and Plate Stone, and the sticky header's paper fill. The only motion in depth is a slow 1.03 scale on card imagery on hover.

### Named Rules
**The Flat-By-Default Rule.** Do not add box-shadows, glows or blurs. Separate with a rule or a tone change.

## Shapes

Square. Buttons, inputs, selects, checkboxes, menu chips, media wells: radius 0. Borders are 1px (Strong Rule for controls, Hairline Sand for dividers); focus and error thicken to a 1px inset ring via box-shadow. The single curve in the system is the 6–8px circle used as a status dot (availability, clock, current menu item). Media keeps varied aspect ratios (4/5, 3/4, 16/10, 1/1) and is clipped by overflow, not rounded.

## Components

### Buttons
- **Shape:** rectangular, 0 radius, 56px tall.
- **Primary:** Specimen Ink fill, Warm Paper text, 15px/500 Inter, 0 32px padding, 12px gap for trailing icon or spinner.
- **Hover:** fill shifts to Slate Proof. Focus: 2px Slate Proof outline, 3px offset.
- **Text link action:** underlined-on-hover link (see Navigation), used for secondary actions such as "Tous les projets →".

### Inputs / Fields
- **Style:** Warm Paper fill, 1px Strong Rule border, 0 radius, 52px tall (textarea min 168px), 16px Inter, 16px side padding. Labels above at 14px/500, optional marker in Margin Gray.
- **Focus:** border becomes Slate Proof with a 1px inset ring.
- **Error:** border and ring Proof Red; message below at 13px with icon; summary box with Proof Red 1px border.
- **Checkbox:** 20px square, Strong Rule border; checked fills Specimen Ink with a check mark.

### Cards / Containers
- **Project card:** borderless; a `media` well (Plate Stone) with aspect-ratio per card and a zoom layer, then a caption row: 48px index label, serif title with a small sans descriptor, and year right-aligned. No background, no border, no shadow.
- **Hover:** imagery scales to 1.03 over 0.6s (cubic-bezier .25, 1, .5, 1).

### Navigation
- **Style:** 15px Inter links in Specimen Ink with the animated underline (`ul`): 1px line grows from 0 to 100% width in 0.32s on hover or focus; current page shows a permanent Slate Proof underline.
- **Mobile:** full-screen paper overlay; numbered list rows (01, 02 …) with 44px serif titles, hairline row separators, current page in italic with a slate dot; staggered 40ms rise-in. Footer of the overlay holds language switch, email and local clock.
- **Language switch:** `FR / EN / ES` in 13px; current in ink with a slate underline, unavailable struck through in a light gray; in the mobile menu rendered as 44px square outlined cells.

### Status Dot and Clock
A 6–8px Slate Proof circle precedes live text ("Disponible pour de nouveaux projets", "11 h 02 à Montréal"). It signals presence, not decoration.

## Do's and Don'ts

### Do:
- **Do** keep every radius at 0 except the small status dots.
- **Do** build structure with 1px Hairline Sand rules and the 12-column grid; break symmetry with staggered spans.
- **Do** index content with numbered uppercase Labels ("(01)", "01").
- **Do** set emphasis in italic Instrument Serif.
- **Do** honor `prefers-reduced-motion` (already global: transitions and animations are disabled) and keep focus rings visible (2px Slate Proof, 3px offset).
- **Do** use Proof Red and Proof Green only for error and success feedback.

### Don't:
- **Don't** add shadows, gradients, glassmorphism or rounded cards.
- **Don't** use Slate Proof for large fills or as a section background.
- **Don't** introduce pure white, pure black or a second accent into the site chrome.
- **Don't** set body copy in Instrument Serif or headlines in Inter.
- **Don't** let the interface compete with the work: no decorative icons, badges or ornament around case imagery.
- **Don't** hard-code colors or font sizes inline when a token exists (the home page currently repeats `#161616`, `#6B6862`, `#DDD8CE` inline; prefer `var(--color-*)`).
