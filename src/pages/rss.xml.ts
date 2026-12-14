import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getSingleton, published } from '../lib/content';

export async function GET(context: APIContext) {
  const { tracks: TRACKS, siteName } = await getSingleton('settings');
  const [lab, notes, devlog] = await Promise.all([published('lab'), published('notes'), published('devlog')]);
  const items = [
    ...lab.map((e) => ({ e, dir: 'lab', cat: 'Lab', desc: e.data.summary })),
    ...notes.map((e) => ({ e, dir: 'notes', cat: TRACKS[e.data.track].tag, desc: e.data.summary })),
    ...devlog.map((e) => ({ e, dir: 'devlog', cat: 'Devlog', desc: e.data.summary })),
  ]
    .sort((a, b) => +b.e.data.date - +a.e.data.date)
    .map(({ e, dir, cat, desc }) => ({ title: e.data.title, pubDate: e.data.date, description: desc, link: `/${dir}/${e.id}/`, categories: [cat] }));

  return rss({
    title: siteName,
    description: 'Games, experimenten en eerlijke notities over AI en lesgeven.',
    site: context.site!,
    items,
    customData: '<language>nl-nl</language>',
  });
}
