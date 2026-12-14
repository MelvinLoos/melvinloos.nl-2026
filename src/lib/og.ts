// OG-kaarten in de stijl van de cartridge-werkbank: satori tekent een SVG, resvg maakt er een PNG van.
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const font = (pkg: string, file: string) => readFileSync(`node_modules/@fontsource/${pkg}/files/${file}.woff`);
const fonts = [
  { name: 'Chivo', data: font('chivo', 'chivo-latin-400-normal'), weight: 400 as const },
  { name: 'Chivo', data: font('chivo', 'chivo-latin-900-normal'), weight: 900 as const },
  { name: 'Pixelify Sans', data: font('pixelify-sans', 'pixelify-sans-latin-700-normal'), weight: 700 as const },
];

const INK = '#1e1b18';
const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export interface Card {
  title: string;
  sticker: string;
  stickerBg?: string;
  stickerFg?: string;
  summary?: string;
}

export async function renderCard({ title, sticker, stickerBg = INK, stickerFg = '#fbf6ea', summary }: Card) {
  const card = h('div', { display: 'flex', boxSizing: 'border-box', width: 1200, height: 630, background: '#d6d0c2', padding: '56px 68px 68px 56px', fontFamily: 'Chivo' },
    h('div', {
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, boxSizing: 'border-box',
      background: '#fbf6ea', border: `2px solid ${INK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${INK}`, padding: 56,
    }, [
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
        h('div', { display: 'flex', alignItems: 'center' }, [
          h('div', {
            display: 'flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, marginRight: 20,
            background: '#c63a1e', color: '#fbf6ea', border: `2px solid ${INK}`, borderRadius: 6, boxShadow: `3px 3px 0 ${INK}`,
            fontFamily: 'Pixelify Sans', fontWeight: 700, fontSize: 26,
          }, 'ML'),
          h('div', { fontSize: 32, fontWeight: 900 }, 'Melvin Loos'),
        ]),
        h('div', { display: 'flex', background: stickerBg, color: stickerFg, border: `2px solid ${INK}`, borderRadius: 4, padding: '8px 14px', fontFamily: 'Pixelify Sans', fontWeight: 700, fontSize: 26 }, sticker),
      ]),
      h('div', { display: 'flex', flexDirection: 'column' }, [
        h('div', { fontSize: title.length > 48 ? 64 : 80, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2 }, title),
        ...(summary ? [h('div', { fontSize: 30, color: '#433d2f', marginTop: 24, lineHeight: 1.35 }, summary.length > 130 ? `${summary.slice(0, 127)}…` : summary)] : []),
      ]),
      h('div', { fontFamily: 'Pixelify Sans', fontWeight: 700, fontSize: 26, color: '#433d2f' }, 'melvinloos.nl'),
    ]));
  const svg = await satori(card as any, { width: 1200, height: 630, fonts });
  return new Resvg(svg).render().asPng();
}

/** Pad naar de gegenereerde kaart, bv. ogUrl('notes/mijn-notitie') of ogUrl('lab'). */
export const ogUrl = (path: string) => `/og/${path}.png`;
