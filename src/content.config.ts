import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Het Lab: experimenten, prototypes en onaf werk. Status is een eerlijk label, geen excuus.
const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['bezig', 'geleerd', 'vast']),
    date: z.coerce.date(),
    link: z.string().url().optional(),
    voorbeeld: z.boolean().default(false), // true = placeholder, nog vervangen
  }),
});

// Field Notes: twee reeksen.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    track: z.enum(['ai', 'klas']),
    summary: z.string().optional(),
    date: z.coerce.date(),
    voorbeeld: z.boolean().default(false),
  }),
});

const devlog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/devlog' }),
  schema: z.object({
    title: z.string(),
    project: z.string(),
    summary: z.string().optional(),
    date: z.coerce.date(),
    voorbeeld: z.boolean().default(false),
  }),
});

export const collections = { lab, notes, devlog };
