import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { TRACKS } from '../data/tracks';

export async function GET(context: APIContext) {
  const [lab, notes, devlog] = await Promise.all([getCollection('lab'), getCollection('notes'), getCollection('devlog')]);
  const items = [
    ...lab.map((e) => ({ e, dir: 'lab', cat: 'Lab', desc: e.data.summary })),
    ...notes.map((e) => ({ e, dir: 'notes', cat: TRACKS[e.data.track].tag, desc: e.data.summary })),
    ...devlog.map((e) => ({ e, dir: 'devlog', cat: 'Devlog', desc: e.data.summary })),
  ]
    .filter(({ e }) => !e.data.voorbeeld)
    .sort((a, b) => +b.e.data.date - +a.e.data.date)
    .map(({ e, dir, cat, desc }) => ({ title: e.data.title, pubDate: e.data.date, description: desc, link: `/${dir}/${e.id}/`, categories: [cat] }));

  return rss({
    title: 'Melvin Loos',
    description: 'Games, experimenten en eerlijke notities over AI en lesgeven.',
    site: context.site!,
    items,
    customData: '<language>nl-nl</language>',
  });
}
