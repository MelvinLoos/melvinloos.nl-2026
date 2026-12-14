import { defineConfig } from 'astro/config';
import expressiveCode from 'astro-expressive-code';
import embeds from 'astro-embed/integration';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';

export default defineConfig({
  site: 'https://melvinloos.nl',
  trailingSlash: 'ignore',
  // Volgorde telt: expressiveCode en embeds vóór mdx.
  integrations: [
    expressiveCode(),
    embeds(),
    mdx(),
    icon(),
    sitemap({ filter: (page) => !/\/(wishlists|404)\/?$/.test(page) }),
  ],
  // astro-embed is een remark-plugin; Astro 7 gebruikt standaard Sätteri, dat die niet draait.
  markdown: { processor: unified() },
  vite: { plugins: [tailwindcss()] },
});
