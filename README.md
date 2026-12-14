# melvinloos.nl

[![Netlify Status](https://api.netlify.com/api/v1/badges/784f8389-1b88-4f4d-9feb-0eb274cf9516/deploy-status)](https://app.netlify.com/projects/melvinloos/deploys)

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
npm run check     # astro check (types and content schemas)
npm run build     # static site in dist/
npm run preview   # serve the production build locally
```

## Contributing and CI
`main` is protected: changes land through a pull request. CI (`Check & build`: `astro check`, a production build and an offline internal-link check) and the Netlify deploy preview must pass before merging. Pages CMS edits are the one exception and commit straight to `main`; the `Content check` workflow validates them afterwards and opens an issue when one is invalid.

## Project structure

```
src/
  pages/          routes: home, lab, notes, devlog, wishlists, 404
  layouts/        Base.astro, the page shell, header and colophon
  components/     small shared Astro components
  content/        lab/, notes/, devlog/ posts and site/ (home, settings, wishlists)
  lib/content.ts  published() and getSingleton() helpers
  scripts/        optional client-side behaviour
  styles/         global.css
  assets/         images processed by astro:assets
public/           static files served as-is
.pages.yml        Pages CMS configuration
designs/          five explored design directions; direction 3 was built
BRIEF.md          the original assignment
PRODUCT.md        audience, purpose and product principles
DESIGN.md         the design system (colours, type, components)
```

`.agents/` and `.impeccable/` hold design tooling and can be ignored.

## Adding content

Content lives in Git and is validated at build time against `src/content.config.ts`, so a typo fails the build instead of shipping. You can edit it two ways:

- **Pages CMS** ([pagescms.org](https://pagescms.org)): connect this repository; `.pages.yml` describes every field. Each field mirrors the Zod schema, so an editor can't commit something the build rejects. Uploaded images go to `src/assets/uploads/` and are optimised by Astro.
- **By hand**: edit the files below.

The file name becomes the URL slug. `draft: true` hides an entry in production (no page, RSS item, share image or sitemap entry) but shows it in `npm run dev`. Files without `draft` are published.

| Where | What |
|---|---|
| `src/content/lab/*.md` | Lab experiments: `title`, `summary`, `status` (`bezig`, `geleerd`, `vast`), `date`, optional `link`, `draft` |
| `src/content/notes/*.md` | Field Notes: `title`, `track` (`ai`, `klas`), `date`, optional `summary`, `draft` |
| `src/content/devlog/*.md` | Devlog: `title`, `project`, `date`, optional `summary`, `draft` |
| `src/content/site/home.yml` | Hero, "Nu mee bezig" block, flagship game |
| `src/content/site/settings.yml` | Default meta description, social links, the two Field Notes tracks |
| `src/content/site/wishlists.yml` | Links on `/wishlists` |

Code blocks accept a title (` ```js title="x.js" `), and a YouTube, Vimeo, Bluesky or Mastodon URL written as `[url](url)` in an `.mdx` file becomes an embed. The Pages CMS rich-text editor may not preserve those: use its source mode, or edit the file in Git. `.mdx` files are edited in Git, not in the CMS. Icons come from `pixelarticons:*` / `simple-icons:*` or `src/icons/`.

## Deployment

Netlify builds on every push to `main` (`npm run build`, publish `dist/`, see `netlify.toml`). *Grand Larceny '97* itself is hosted separately on [GitHub Pages](https://melvinloos.github.io/Grand-Larceny-97/); this site links to it.

## License

The source code is released under the [MIT License](LICENSE). Reuse the patterns freely.

Not covered by that license, all rights reserved: the written content in `src/content/`, the profile photo, game screenshots and other images, and the name and branding of melvinloos.nl.
