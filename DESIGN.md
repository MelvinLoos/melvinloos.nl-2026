---
name: melvinloos.nl
description: De cartridge-werkbank van Melvin Loos — games bouwen en leren bouwen.
colors:
  putty: "#d6d0c2"
  tray-plastic: "#bdb6a6"
  label-paper: "#fbf6ea"
  ink: "#1e1b18"
  ink-muted: "#433d2f"
  tomato: "#c63a1e"
  mustard: "#f0b23a"
  sky: "#8fc6d9"
  teal: "#18766b"
typography:
  display:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.6vw, 4rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  feature:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3.5rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  reading:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  caption:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Chivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Pixelify Sans, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  cart-foot: "3px"
  sticker: "4px"
  key: "6px"
  cart: "8px"
  button: "10px"
  module: "14px"
spacing:
  gap: "16px"
  module-pad: "clamp(20px, 2.4vw, 32px)"
components:
  button-primary:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.button}"
    padding: "16px 22px"
  button-primary-hover:
    backgroundColor: "{colors.label-paper}"
  key:
    backgroundColor: "{colors.label-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.key}"
    padding: "12px 14px"
  key-hover:
    backgroundColor: "{colors.mustard}"
  key-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.label-paper}"
  module:
    backgroundColor: "{colors.label-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.module}"
    padding: "{spacing.module-pad}"
  sticker:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.label-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.sticker}"
    padding: "6px 9px"
---

# Design System: melvinloos.nl

## Overview
**Creative North Star: "De cartridge-werkbank"**

The site is a workbench covered in cartridges. Every piece of work is a physical module you can pick up, press or slot in: a paper label on injection-moulded plastic, outlined in ink. The retro-game feeling comes from objects (cartridges, stickers, contact pins, keys that sink when pressed), not from pixel-art wallpaper or CRT effects. Reading stays effortless. Body text is always a clean grotesque, and the pixel face only labels things.

The site refuses two defaults: the generic developer portfolio (a hero over a row of identical cards on a neutral background) and the dark-terminal retro costume (neon on black, scanlines, monospace everywhere). It also has a teaching job. Unfinished work gets a legitimate place, with a status sticker instead of an apology.

**Key Characteristics:**
- Putty-coloured bench with cream paper modules, each outlined at 2px in ink.
- Hard ink shadows that collapse completely when something is pressed.
- Whole modules filled with one label colour (tomato, mustard, sky), never sprinkled accents.
- Pixelify Sans only on stickers, keys and small labels; Chivo for everything people read.
- Status shown by shape and by word, never by colour alone.

## Colors
Four label colours on neutral plastic and paper: a full palette where each colour owns a whole module.

### Primary
- **Tomato** (#c63a1e): the flagship module (Grand Larceny '97), the second line of the main headline, the logo block and the focus ring.
- **Mustard** (#f0b23a): the primary press key ("Speel in browser"), the Now cartridge and the "bezig" status sticker.

### Secondary
- **Sky** (#8fc6d9): Field Notes track A (AI in de praktijk & de klas) and the avatar background.
- **Teal** (#18766b): the "geleerd" status sticker and links inside long-form text.

### Neutral
- **Putty** (#d6d0c2): the bench, meaning the page background.
- **Tray Plastic** (#bdb6a6): recessed trays that hold cartridges (the Lab).
- **Label Paper** (#fbf6ea): the default module surface and the text on dark or tomato fields.
- **Ink** (#1e1b18): text, outlines, shadows, stickers and the colofon.
- **Ink Muted** (#433d2f): secondary text and placeholder notes on paper.

### Named Rules
**The Whole-Label Rule.** A label colour fills a whole module or a whole sticker. If a colour shows up only as a thin accent on paper, it is in the wrong place.

**The Shape-First Status Rule.** Status uses a shape and a word: "bezig" is dashed, "geleerd" is filled, "vast" is struck through. Colour only reinforces it.

## Typography
**Body and display font:** Chivo (self-hosted through @fontsource; falls back to system-ui). A sturdy grotesque that reads as a headline at weight 900 and as body copy at 400.
**Label font:** Pixelify Sans (500/700). A pixel face for stickers, keys, chips and meta lines. Never use it for running text.

### Hierarchy
- **Display** (900, clamp 2.4–4rem, line-height 0.95, tracking -0.035em): the homepage headline only. Its second line is tomato.
- **Page title** (900, clamp 2.2–3.6rem, line-height 1, tracking -0.03em): the h1 on subpages.
- **Feature** (900, clamp 2.25–3.5rem, line-height 1.05): the flagship game title only.
- **Lead** (400, 1.25rem, line-height 1.5): the intro paragraph.
- **Reading** (400, 1.125rem, line-height 1.65): long-form text and short page intros.
- **Caption** (400, 0.9375rem): module descriptions and cartridge summaries.
- **Headline** (900, clamp 1.5–2rem, line-height 1.05, tracking -0.02em): module headings. The flagship module goes up to 3.5rem.
- **Title** (700–800, 1.0625–1.1875rem): cartridge titles and Field Notes titles.
- **Body** (400, 1.0625rem, line-height 1.55; 1.125rem with a 66ch measure on reading pages): all running text.
- **Label** (Pixelify 500–700, 0.875–0.9375rem; status stickers 0.75rem): stickers, keys, chips, dates and "voorbeeldtitel" (example title) notes. Never below 0.875rem for meta lines.

## Layout
- The page sits in a 12-column bench, max-width 1320px, with a 16px gap. Side padding is clamp(1rem, 3vw, 2rem).
- **Homepage, row 1:** intro (8 columns) next to Now (4 columns).
- **Homepage, row 2:** the flagship (8 columns, two rows tall) next to the Lab tray (4 columns, two rows tall).
- **Homepage, row 3:** two Field Notes modules of 6 columns each. The colofon spans the full width.
- Reading pages use a sheet that spans columns 2–11.
- Below 1000px every module spans the full width. Below 560px the intro stacks the avatar above the text.
- Text measure: the intro stays under 46ch, reading pages are capped at 66ch, and paragraphs use `text-wrap: pretty`.

## Elevation & Depth
Depth is physical. Objects sit on the bench and cast a hard ink shadow. Containers that hold objects are recessed into the bench instead.

**Shadow Vocabulary**
- `4px 4px 0 #1e1b18`: modules, the primary button and the game screenshot frame.
- `3px 3px 0 #1e1b18`: Lab cartridges.
- `2px 2px 0 #1e1b18`: keys and the logo block.
- `4px 4px 0 #c63a1e`: only the dark colofon module.
- `inset 3px 3px 0 rgba(30,27,24,.28), inset -2px -2px 0 rgba(251,246,234,.5)`: recessed trays (the Lab).

**The Press Rule.** Anything pressable sinks fully into its own shadow on `:active`: it translates by exactly the shadow offset, and the shadow goes to 0. Hover can lift or change colour, but pressing always sinks.

## Shapes
- Every object has a 2px solid ink outline.
- Radii run from small to large: stickers 4px, keys 6px, cartridges 8px on top and 3px at the bottom (the cartridge silhouette), buttons 10px, modules 14px.
- The Now module is a cartridge, with 14px corners on top and 6px at the bottom, plus a contact-pin slot drawn at its top edge.
- An empty slot is drawn as a dashed 2px outline with no fill: room for the next experiment.

## Components
- **Key (nav, secondary actions).** A small paper key in Pixelify 700 with a 2px ink shadow, at least 40px tall. Below 480px the four nav keys share one full-width row. Hover turns it mustard. Active sinks 2px. The current page shows as an ink key with paper text.
- **Primary button.** A mustard key in Chivo 900 at 1.25rem with a 4px shadow; hover turns it paper. Use it once per module for the one action that matters ("Speel in browser").
- **Module.** A paper panel with an outline, a 14px radius and a 4px shadow. It can be filled entirely with one label colour.
- **Sticker.** A small ink label with paper text in Pixelify. It names a module or a track.
- **Status sticker.** Pixelify 0.75rem with an outline:
  - "bezig" is mustard with a dashed outline.
  - "geleerd" is teal with paper text.
  - "vast" is paper with strike-through text.
- **Lab cartridge (signature).** A paper cartridge with a 3px shadow, holding a title link, a status sticker, a summary and an optional "voorbeeldtitel" note.
  - The whole cartridge is clickable through its title link.
  - Hover lifts it by -1px/-2px. Active sinks it 3px.
  - Focus draws a tomato outline around the whole cartridge.
- **Lab tray.** A recessed putty-plastic container for cartridges. It never gets an outline or a drop shadow.
- **Now cartridge (signature).** A mustard cartridge with a contact-pin slot. On load it seats into its slot once: it drops 14px and settles over 0.7s with an ease-out. The animation is disabled when the visitor prefers reduced motion.
- **Chip.** A Pixelify label with a paper outline, used on the tomato module for tech tags.

## Do's and Don'ts
### Do:
- **Do** fill whole modules with tomato (#c63a1e), mustard (#f0b23a) or sky (#8fc6d9). One colour per module.
- **Do** make every pressable thing sink by exactly its shadow offset on `:active`.
- **Do** mark placeholder content as "voorbeeldtitel" in Pixelify, in ink-muted (#433d2f).
- **Do** give every status a shape and a word as well as a colour.
- **Do** keep Chivo for all text people read, and use Pixelify only for labels.

### Don't:
- **Don't** set paragraphs, list text or long titles in Pixelify Sans.
- **Don't** add soft blurred shadows, glass, gradients or glows. Depth here is a hard ink offset or a recess.
- **Don't** nest an outlined module inside another outlined module. Cartridges lie in a recessed tray.
- **Don't** put white text on mustard or sky. Use ink there. Paper text belongs on tomato, teal and ink.
- **Don't** add CRT scanlines, pixel noise or dark-terminal styling. The retro feel comes from objects, not effects.
