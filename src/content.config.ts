import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Pages CMS kan een leeg veld weglaten, als "" of als null opslaan. Alles wordt `undefined`.
const empty = (v: unknown) => (v === '' || v === null ? undefined : v);
const optStr = z.preprocess(empty, z.string().optional());
const optUrl = z.preprocess(empty, z.url().optional());
const optSummary = z.preprocess(empty, z.string().max(160).optional());
const optSeoTitle = z.preprocess(empty, z.string().max(70).optional());

// Gedeelde velden van elke post. `draft: true` = niet gepubliceerd in productie.
// `draft` is verplicht (geen default): Pages CMS vult een ontbrekend veld met zijn eigen default (true),
// dus een andere default hier zou stilzwijgend verschillen van wat de CMS laat zien.
const base = {
  title: z.string().min(1).max(90),
  seoTitle: optSeoTitle,
  date: z.coerce.date(),
  draft: z.boolean(),
};

// Het Lab: experimenten, prototypes en onaf werk. Status is een eerlijk label, geen excuus.
const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    ...base,
    summary: z.string().min(1).max(160),
    status: z.enum(['bezig', 'geleerd', 'vast']),
    link: optUrl,
  }),
});

// Field Notes: twee reeksen.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({ ...base, track: z.enum(['ai', 'klas']), summary: optSummary }),
});

const devlog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/devlog' }),
  schema: z.object({ ...base, project: z.string().min(1), summary: optSummary }),
});

// Losse pagina-inhoud (bestanden met één entry), bewerkbaar in Pages CMS.
// Ze staan op dezelfde diepte als de posts, zodat '../../assets/uploads/…' overal klopt.
const one = (file: string) => glob({ pattern: file, base: './src/content/site' });
const link = z.object({ label: z.string().min(1), url: z.url() });
const track = z.object({ title: z.string().min(1), blurb: z.string().min(1), tag: z.string().min(1) });
// Pages CMS schrijft het pad (src/content/devlog/x.md); Astro wil het id (x).
const refId = (v: unknown) => (typeof v === 'string' ? v.split('/').pop()!.replace(/\.mdx?$/, '') : v);

const settings = defineCollection({
  loader: one('settings.yml'),
  schema: ({ image }) => z.object({
    title: z.string().min(1).max(70),
    siteName: z.string().min(1),
    description: z.string().min(1).max(160),
    shareImage: image().optional(),
    sourceUrl: z.url(),
    socials: z
      .array(
        link.extend({
          icon: z.enum([
            'simple-icons:github',
            'simple-icons:linkedin',
            'simple-icons:itchdotio',
            'simple-icons:bluesky',
            'simple-icons:mastodon',
            'simple-icons:youtube',
          ]),
        }),
      )
      .min(1),
    tracks: z.object({ ai: track, klas: track }),
  }),
});

const home = defineCollection({
  loader: one('home.yml'),
  schema: ({ image }) =>
    z.object({
      hero: z.object({
        title: z.string().min(1),
        accent: z.string().min(1),
        intro: z.string().min(1),
        portrait: image(),
        portraitAlt: z.string().min(1),
        cta: link,
      }),
      now: z.object({
        updated: z.coerce.date(),
        items: z.array(z.object({ label: z.string().min(1).max(14), value: z.string().min(1) })).min(1).max(5),
      }),
      flagship: z.object({
        title: z.string().min(1),
        blurb: z.string().min(1),
        tags: z.array(z.string().min(1)),
        playUrl: z.url(),
        playNote: optStr,
        screenshot: image(),
        devlog: z.preprocess((v) => refId(empty(v)), reference('devlog').optional()),
      }),
    }),
});

const wishlists = defineCollection({
  loader: one('wishlists.yml'),
  schema: z.object({ lists: z.array(link) }),
});

export const collections = { lab, notes, devlog, settings, home, wishlists };
