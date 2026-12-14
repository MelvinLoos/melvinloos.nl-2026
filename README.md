# melvinloos.nl

Source of [melvinloos.nl](https://melvinloos.nl): the portfolio, workshop and living teaching example of Melvin Loos, creative software developer and teacher. It shows a shipped game (*Grand Larceny '97*), work in progress (the Lab) and candid writing about teaching and coding with AI (Field Notes).

The site is written in Dutch. This README is in English.

## For students

This repository is meant to be read. There is no build magic you couldn't reproduce yourself.

- Start at `src/pages/index.astro`, then `src/layouts/Base.astro`, then `src/content.config.ts`.
- The site works without JavaScript. Scripts only add extras.
- There are six secrets hidden in the site. The first clue is in the page source.

## Stack

- [Astro](https://astro.build) 7, static output, no adapters
- Markdown and MDX content collections, validated with Zod
- [Tailwind CSS](https://tailwindcss.com) 4 next to the hand-written design system in `global.css` (utilities for new layout, tokens mapped in `src/styles/main.css`)
- [Expressive Code](https://expressive-code.com) for code blocks, [astro-icon](https://github.com/natemoo-re/astro-icon) for icons, [astro-embed](https://astro-embed.netlify.app) for video/social embeds
- SEO via `astro-seo`, a sitemap, an RSS feed (`/rss.xml`) and per-page Open Graph images drawn with satori (`src/lib/og.ts`)
- TypeScript (strict)
- Fonts via Fontsource (Chivo, Pixelify Sans)
- Hosting on Netlify

## Getting started

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the production build locally
```

## Project structure

```
src/
  pages/          routes: home, lab, notes, devlog, wishlists, 404
  layouts/        Base.astro, the page shell, header and colophon
  components/     small shared Astro components
  content/        Markdown content: lab/, notes/, devlog/
  data/tracks.ts  the two Field Notes tracks, shared across pages
  scripts/        optional client-side behaviour
  styles/         global.css
  assets/         images processed by astro:assets
public/           static files served as-is
designs/          five explored design directions; direction 3 was built
BRIEF.md          the original assignment
PRODUCT.md        audience, purpose and product principles
DESIGN.md         the design system (colours, type, components)
```

`.agents/` and `.impeccable/` hold design tooling and can be ignored.

## Adding content

Everything is a Markdown (`.md`) or MDX (`.mdx`) file in `src/content/`. Notes and devlog posts take an optional `summary`, used for meta descriptions, RSS and the share image. Code blocks accept a title (` ```js title="x.js" `), and a YouTube, Vimeo, Bluesky or Mastodon URL written as `[url](url)` in an `.mdx` file becomes an embed. Icons come from `pixelarticons:*` / `simple-icons:*` or `src/icons/`.

 The file name becomes the URL slug. Frontmatter is validated at build time against `src/content.config.ts`, so a typo fails the build instead of shipping.

**Lab** (`src/content/lab/`)

```yaml
---
title: CRT shader in Godot 4
summary: One sentence for the card.
status: bezig        # bezig (in progress) | geleerd (learned) | vast (stuck)
date: 2026-10-01
link: https://example.com   # optional
voorbeeld: false     # optional, default false
---
```

**Field Notes** (`src/content/notes/`)

```yaml
---
title: A title
track: ai            # ai (AI in practice) | klas (practice to classroom)
date: 2026-12-01
voorbeeld: false
---
```

**Devlog** (`src/content/devlog/`)

```yaml
---
title: A title
project: Grand Larceny '97
date: 2026-12-11
voorbeeld: false
---
```

`voorbeeld: true` marks an entry as a placeholder and shows a "still to be written" label. Set it to `false` (or remove it) once the real text is in.

## Deployment

Netlify builds on every push to `main` (`npm run build`, publish `dist/`, see `netlify.toml`). *Grand Larceny '97* itself is hosted separately on [GitHub Pages](https://melvinloos.github.io/Grand-Larceny-97/); this site links to it.

## License

The source code is released under the [MIT License](LICENSE). Reuse the patterns freely.

Not covered by that license, all rights reserved: the written content in `src/content/`, the profile photo, game screenshots and other images, and the name and branding of melvinloos.nl.
