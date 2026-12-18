---
name: melvinloos.nl
description: De stad van Melvin Loos — één straat in de wereld van Grand Larceny '97, van bovenaf gezien.
colors:
  asphalt: "#4b4d52"
  road-paint: "#e9e6dc"
  kerb: "#a8a196"
  slab: "#d8d1c2"
  slab-line: "#c6bead"
  park-grass: "#6aa33a"
  roof: "#ece8dd"
  roof-downtown: "#dcb85a"
  roof-westside: "#cf9474"
  roof-uptown: "#9fb6cc"
  roof-dockyard: "#aaa69c"
  hud-paper: "#f7f5ee"
  hud-navy: "#1f3a8a"
  hud-navy-bright: "#2c4fae"
  hud-navy-deep: "#13265e"
  signal-orange: "#f26b1d"
  signal-orange-deep: "#b2470c"
  mission-yellow: "#ffd23f"
  learned-green: "#7fd66b"
  bay-asphalt: "#3f4146"
  mission-cyan: "#5fd3e6"
  night-blue: "#16214d"
  ink: "#1b1d24"
  ink-muted: "#4a4d57"
typography:
  display:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.6vw, 4.6rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  page-title:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.4vw, 2.7rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  body:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  reading:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  sign:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.12em"
    fontVariation: "'wdth' 115"
  label:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.12em"
  street:
    fontFamily: "Barlow Condensed, Archivo Variable, sans-serif"
    fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.22em"
rounded:
  roof: "4px"
  tag: "5px"
  sign: "6px"
  slot: "10px"
  button: "12px"
  hud: "14px"
spacing:
  road: "clamp(5rem, 12vw, 10rem)"
  road-mobile: "3.2rem"
  cross-street: "6.5rem"
  lot-pad: "clamp(1.75rem, 4vw, 3.5rem)"
  roof-pad: "clamp(1.25rem, 3vw, 2.5rem)"
  slot-gap: "0.75rem"
  wing-gap: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "#ffffff"
    typography: "{typography.title}"
    rounded: "{rounded.button}"
    padding: "0.95rem 1.25rem"
  button-primary-hover:
    backgroundColor: "#ff7a2c"
  button-ghost:
    backgroundColor: "{colors.hud-paper}"
    textColor: "{colors.hud-navy}"
    rounded: "{rounded.button}"
    padding: "0.95rem 1.25rem"
  roof:
    backgroundColor: "{colors.roof}"
    textColor: "{colors.ink}"
    rounded: "{rounded.roof}"
    padding: "{spacing.roof-pad}"
  facade-sign:
    backgroundColor: "{colors.hud-navy}"
    textColor: "#ffffff"
    typography: "{typography.sign}"
    rounded: "{rounded.sign}"
    padding: "0.8rem 0.55rem"
  facade-sign-arcade:
    backgroundColor: "#20232b"
    textColor: "{colors.mission-yellow}"
  hud-slot:
    backgroundColor: "{colors.hud-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slot}"
    padding: "0.8rem 0.9rem"
  hud-card:
    backgroundColor: "{colors.hud-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.hud}"
    padding: "1.25rem 1.35rem"
  parking-bay:
    backgroundColor: "{colors.bay-asphalt}"
    textColor: "#eeeae0"
    padding: "1.25rem 1.1rem 1.4rem"
  status-bezig:
    backgroundColor: "{colors.mission-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sign}"
  status-geleerd:
    backgroundColor: "{colors.learned-green}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sign}"
  status-vast:
    backgroundColor: "{colors.road-paint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sign}"
  minimap:
    backgroundColor: "{colors.hud-navy}"
    textColor: "#ffffff"
    rounded: "{rounded.slot}"
    width: "12rem"
---

# Design System: melvinloos.nl

## Overview
**Creative North Star: "De stad"**

The site is one street in Melvin's own game world, Grand Larceny '97, seen from above. The road runs down the left edge, side streets cross it between sections, and every section is a building you drive past: the content lives on its flat roof. The visitor's car sits in its lane while the street scrolls underneath, turns to face the way they scroll, and the city goes dark when the visitor's own clock says it's night. Nothing here is a generic pixel skin: cars, trees and people are the game's real sprites, the type is the game's Archivo and Barlow Condensed, and the roof edges are the game's district colours.

The world earns its keep by staying readable. The ground (asphalt, paving slabs, grass) carries no copy except painted street names; roofs are light, calm and set in plain Archivo, and the HUD vocabulary from the game (navy-edged panels, orange press buttons, the minimap) does the navigation. It refuses two ruts: the hero-and-card-row developer portfolio, and the dark-terminal retro costume with scanlines and neon.

**Key Characteristics:**
- A continuous asphalt road band on the left (5–10rem; 3.2rem on phones) with a painted dashed centre line.
- Sections are buildings: light roofs with a district-coloured parapet and a soft drop shadow toward the bottom right.
- A facade sign on each building's road side, reading bottom to top.
- Real Grand Larceny '97 sprites, pixelated, at the game's proportions.
- A fixed minimap and clock as the main navigation; on phones, a thumb bar along the bottom.
- Day by default; night from 20:00 to 7:00 on the visitor's clock, with lit roofs and headlights.

## Colors
A street palette of asphalt, paving and park green, lifted by the game's HUD navy and signal orange; roofs stay light so content reads in any light.

### Primary
- **HUD Navy** (#1f3a8a): sign plates, panel borders, minimap, links, secondary button text. Deep navy (#13265e) is its pressed-shadow; bright navy (#2c4fae) marks track tags.
- **Signal Orange** (#f26b1d): the primary action only (Speel in je browser, Zeg hoi op LinkedIn, Terug naar Speler 1), the day/night toggle and the secrets counter. Its deep tone (#b2470c) is the button's base.

### Secondary
- **District roofs**: Downtown (#dcb85a) for Speler 1, wishlists and 404; Westside (#cf9474) for the Arcadehal, devlogs and the Contact building; Dockyard (#aaa69c) for the Garage and Lab pages; Uptown (#9fb6cc) for the School and Field Notes.
- **Mission Yellow** (#ffd23f): status "bezig", the Arcadehal billboard frame, the minimap position dot, the arcade sign's text.
- **Learned Green** (#7fd66b): status "geleerd" only.
- **Mission Cyan** (#5fd3e6): the mission arrow next to the player car.

### Neutral
- **Asphalt** (#4b4d52), **Road Paint** (#e9e6dc), **Kerb** (#a8a196): the road, its markings and the kerb stones between road and lots.
- **Slab** (#d8d1c2) with **Slab Line** (#c6bead): paved lots, drawn as 56px paving slabs.
- **Park Grass** (#6aa33a): park lots.
- **Roof** (#ece8dd) and **HUD Paper** (#f7f5ee): the surfaces that carry text.
- **Bay Asphalt** (#3f4146): parking bays and the empty bay in the Garage.
- **Ink** (#1b1d24) and **Ink Muted** (#4a4d57): all text on light surfaces.
- **Night Blue** (#16214d): the multiply veil at night (opacity .62).

### Named Rules
**The District Roof Rule.** A building's parapet colour names its district, and the district names its kind of content. Never pick a roof colour for decoration.

**The Lit Roof Rule.** At night only the ground darkens. Roofs, and everything on them, stay at full brightness above the veil, which must sit inside the `.city` stacking context.

## Typography
**Display and body: Archivo Variable** (self-hosted via @fontsource-variable/archivo), the game's own face. Headings run widened (wdth 112) and black (900); body runs at normal width.
**Street names: Barlow Condensed** 800, letterspaced and painted on the asphalt.

### Hierarchy
- **Display** (900, clamp(2.6rem, 5.6vw, 4.6rem), 1.02, -0.02em, wdth 112): the homepage h1 only. Its accent line drops to 700 at half size in HUD Navy.
- **Page title** (900, clamp(2.2rem, 4.5vw, 3.6rem)): h1 on subpages.
- **Headline** (900, clamp(1.8rem, 3.4vw, 2.7rem)): one per building.
- **Title** (900, 1.25rem): bays, wings, footer.
- **Body** (400, 1.0625rem/1.6, max 62ch) and **Reading** (400, 1.125rem/1.7, max 66ch) for articles.
- **Sign** (800, 0.78rem, 0.12em, uppercase, wdth 115): facade signs only.
- **Label** (700, 0.72rem, 0.12em, uppercase): dates, "Nu mee bezig", placeholders, status words.
- **Street** (Barlow Condensed 800, clamp(1.1rem, 2.2vw, 1.6rem), 0.22em, uppercase): street names on cross streets.

### Named Rules
**The One Voice Rule.** Everything a person reads is Archivo. Barlow Condensed is paint on the road and nothing else.

## Layout
- **The street:** `.city` reserves a left padding equal to the road width; the road is an absolute band down that edge. Cross streets (6.5rem; 5rem on phones) span the full width, road included, and sit between every pair of sections.
- **Lots:** each section is a `.lot` (paved or park) with padding clamp(1.75rem, 4vw, 3.5rem) and one building. Roofs are capped at 56rem; reading pages at 52rem, the Lab garage at 72rem, Field Notes at 64rem. The space to the right holds trees, never content.
- **Inside roofs:** the hero is a two-column grid (portrait 12–18rem, then copy); the arcade is 1.2fr (billboard, play button, note) to 1fr (title, blurb, tags); bays auto-fit at 10.5rem minimum on the homepage, 15rem on the Lab page; wings are two columns.
- **Breakpoints:** 980px (single column inside roofs, trees hidden), 720px (narrow road, minimap becomes the bottom bar, car and traffic hidden, portrait 7rem so the LinkedIn button stays in the first screen).

## Elevation & Depth
Light comes from the top left, as in the game: everything that stands on the ground casts a shadow to the bottom right.

**Shadow Vocabulary**
- Building: `14px 18px 0 -2px rgba(40,34,20,.22), 14px 18px 22px rgba(40,34,20,.18)`.
- Sprites (cars, people): `drop-shadow(5px 6px 0 rgba(0,0,0,.35))`; trees: `drop-shadow(10px 12px 0 rgba(20,40,10,.3))`.
- HUD panels: `0 5px 0 #13265e` (a solid base, like the game HUD).
- Primary button: `0 0 0 3px #f26b1d, 0 6px 0 3px #b2470c`.

### Named Rules
**The Press Rule.** Buttons sink into their base when pressed (primary: translateY 5px with the base shrinking to 1px; ghost: base to 0).

## Shapes
Roofs are nearly square (4px) with an 8px parapet border. HUD pieces round more as they get bigger: tags 5px, signs 6px, slots 10px, buttons 12px, HUD cards 14px. Parking bays have no radius: their right and bottom edges are 5px road-paint lines, and the grid's top and left close the bays.

## Components
- **Roof (`.bld`):** the only surface that carries content. Roof colour, 8px district parapet, building shadow, optional rooftop unit or skylight in the top right, hidden on phones.
- **Facade sign (`.sign`):** HUD Navy plate hung over the road-side edge, vertical, reading bottom to top, with a navy base shadow to the left. The arcade variant is black with yellow text.
- **Primary button (`.btn`):** Signal Orange, white text, 3px white inner rim, orange ring, deep orange base. Hover lightens to #ff7a2c; press sinks. One per building at most.
- **Ghost button (`.btn.ghost`):** HUD Paper, navy text and border, navy base. For "Alles in het Lab", "Alle Field Notes" and back links.
- **HUD slots and cards:** HUD Paper with a 3–4px navy border, for "Nu mee bezig" items and the two Field Notes wings.
- **Parking bay (`LabCart.astro`):** one Lab experiment per bay. Date label, title (hyphenated in Dutch), summary, then the status plate. "Bezig" bays get a faint yellow hatch, like a cordoned-off space. The empty bay reads "Leeg vak: volgend experiment".
- **Status plate (`.st`):** shape, word and colour together. Bezig: dashed square on yellow. Geleerd: filled square on green. Vast: crossed square on road paint, with the word struck through.
- **Minimap (`.mini`):** fixed top right (bottom bar on phones). It holds the name, clock, day/night toggle and one coloured link per building. Active link: white outline. A yellow dot tracks scroll progress.
- **Cross street (`Cross.astro`):** a zebra crossing, a painted street name and one-way traffic per lane.
- **Player car, mission arrow, headlights:** fixed at 58vh in the road. The car is the GL'97 muscle car. It faces down and keeps to the right-hand (screen-left) lane when scrolling down, and turns around into the other lane when scrolling up.

### Named Rules
**The Real Sprite Rule.** Vehicles, trees and people come from `public/sprites/`: Grand Larceny '97 art, `image-rendering: pixelated`, origin embedded in each file. Never redraw them in CSS or SVG. A person is about the length of a car door (scale .9: a ~23px figure beside a 74px car).

**The Right-Hand Traffic Rule.** Eastbound traffic drives in the lower lane, westbound in the upper. Each lane has one speed with staggered starts, so cars never overlap. There are no parked cars.

**The Facade Sign Rule.** A building's name hangs on the side facing the road, never as a label above its heading.

## Do's and Don'ts
### Do:
- **Do** put every readable sentence on a roof (#ece8dd) or a HUD panel (#f7f5ee). Street names are the only text on the ground.
- **Do** pick the parapet by district: downtown #dcb85a, westside #cf9474, dockyard #aaa69c, uptown #9fb6cc.
- **Do** keep Signal Orange (#f26b1d) for one primary action per building.
- **Do** give every status a shape, a word and a colour.
- **Do** add a cross street (`<Cross name=… />`) between sections, and a street at the top of every subpage via `Base`'s `street` prop.
- **Do** keep pedestrians turning around at the ends of their path, never walking backwards.

### Don't:
- **Don't** put small labels or kickers above headings. Name the building with its facade sign.
- **Don't** draw cars, trees or people in CSS, or show parked cars.
- **Don't** add CRT scanlines, neon glows on black, or terminal styling.
- **Don't** set body or list text in Barlow Condensed or in a pixel font.
- **Don't** place the night veil outside `.city`, or it dims the roofs.
- **Don't** put content in the space to the right of a roof; that's for trees.
