import type { APIRoute, GetStaticPaths } from 'astro';
import { getSingleton, published } from '../../lib/content';
import { renderCard, type Card } from '../../lib/og';

const STATUS_COLORS = { bezig: '#ffd23f', geleerd: '#7fd66b', vast: '#e9e6dc' } as const;

export const getStaticPaths = (async () => {
  const TRACKS = (await getSingleton('settings')).tracks;
  const paths: { params: { path: string }; props: Card }[] = [
    { params: { path: 'lab' }, props: { title: 'Het Lab', sticker: 'Garage · het Lab', roof: '#aaa69c' } },
    { params: { path: 'notes' }, props: { title: 'Field Notes', sticker: 'School · Field Notes', roof: '#9fb6cc' } },
  ];
  for (const e of await published('lab')) {
    const status = e.data.status;
    paths.push({ params: { path: `lab/${e.id}` }, props: { title: e.data.title, summary: e.data.summary, sticker: status, stickerBg: STATUS_COLORS[status], stickerFg: '#1b1d24', roof: '#aaa69c' } });
  }
  for (const e of await published('notes')) {
    paths.push({ params: { path: `notes/${e.id}` }, props: { title: e.data.title, summary: e.data.summary, sticker: TRACKS[e.data.track].tag, roof: '#9fb6cc' } });
  }
  for (const e of await published('devlog')) {
    paths.push({ params: { path: `devlog/${e.id}` }, props: { title: e.data.title, summary: e.data.summary, sticker: 'Arcadehal · devlog', roof: '#cf9474' } });
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderCard(props as Card)), { headers: { 'Content-Type': 'image/png' } });
