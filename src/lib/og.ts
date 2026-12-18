// OG-kaarten in de stijl van de stad: een stuk weg links, het platte dak met de titel ernaast.
// satori tekent een SVG, resvg maakt er een PNG van.
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const font = (pkg: string, file: string) => readFileSync(`node_modules/@fontsource/${pkg}/files/${file}.woff`);
const fonts = [
  { name: 'Archivo', data: font('archivo', 'archivo-latin-400-normal'), weight: 400 as const },
  { name: 'Archivo', data: font('archivo', 'archivo-latin-900-normal'), weight: 900 as const },
  { name: 'Barlow Condensed', data: font('barlow-condensed', 'barlow-condensed-latin-800-normal'), weight: 800 as const },
];

const INK = '#1b1d24';
const NAVY = '#1f3a8a';
const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export type Card = {
  title: string;
  sticker: string;
  stickerBg?: string;
  stickerFg?: string;
  summary?: string;
  /** dakrand in een wijkkleur uit de game */
  roof?: string;
};

export async function renderCard({ title, sticker, stickerBg = NAVY, stickerFg = '#ffffff', summary, roof = '#dcb85a' }: Card) {
  // middenstreep van de weg: verf op asfalt
  const dashes = Array.from({ length: 9 }, (_, i) => h('div', { position: 'absolute', left: 58, top: 10 + i * 72, width: 6, height: 40, background: '#e9e6dc' }));
  const card = h('div', { display: 'flex', width: 1200, height: 630, background: '#d8d1c2', fontFamily: 'Archivo' }, [
    h('div', { display: 'flex', position: 'relative', width: 122, height: 630, background: '#4b4d52', borderRight: '8px solid #a8a196' }, dashes),
    h('div', { display: 'flex', flex: 1, padding: '64px 72px 72px 56px' },
      h('div', {
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, position: 'relative',
        background: '#ece8dd', border: `12px solid ${roof}`, borderRadius: 6, boxShadow: '18px 22px 0 rgba(40,34,20,.25)', padding: '64px 52px 44px',
      }, [
        h('div', { display: 'flex', position: 'absolute', top: -26, left: 36, background: stickerBg, color: stickerFg, borderRadius: 8, padding: '10px 16px', fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: 26, letterSpacing: 3, textTransform: 'uppercase' }, sticker),
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontSize: title.length > 48 ? 62 : 78, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2, color: INK }, title),
          ...(summary ? [h('div', { fontSize: 29, color: '#4a4d57', marginTop: 22, lineHeight: 1.35 }, summary.length > 130 ? `${summary.slice(0, 127)}…` : summary)] : []),
        ]),
        h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'Barlow Condensed', fontWeight: 800, fontSize: 28, letterSpacing: 3, color: NAVY, textTransform: 'uppercase' }, [
          h('div', {}, 'Melvin Loos'),
          h('div', { color: '#4a4d57' }, 'melvinloos.nl'),
        ]),
      ])),
  ]);
  const svg = await satori(card as any, { width: 1200, height: 630, fonts });
  return new Resvg(svg).render().asPng();
}

/** Pad naar de gegenereerde kaart, bv. ogUrl('notes/mijn-notitie') of ogUrl('lab'). */
export const ogUrl = (path: string) => `/og/${path}.png`;
