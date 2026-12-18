// Geheimen in de stad. Studenten: ja, hier staan ze allemaal. Zelf zoeken is leuker.
// Alles is extra: zonder JavaScript werkt de site precies hetzelfde.

const OPSLAG = 'ml-geheimen';
const TOTAAL = 6;

let gevonden = new Set<string>();
try { gevonden = new Set(JSON.parse(localStorage.getItem(OPSLAG) ?? '[]')); } catch {}

const toast = document.createElement('div');
toast.className = 'toast';
toast.setAttribute('role', 'status');
document.body.append(toast);
let toastTimer = 0;

function meld(tekst: string, ms = 4500) {
  toast.textContent = tekst;
  toast.classList.add('aan');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('aan'), ms);
}

const teller = document.querySelector<HTMLElement>('[data-geheimen]');
function toonTeller() {
  if (teller) teller.textContent = `geheimen ${gevonden.size}/${TOTAAL}`;
}
toonTeller();

function vind(id: string, tekst: string) {
  const nieuw = !gevonden.has(id);
  gevonden.add(id);
  try { localStorage.setItem(OPSLAG, JSON.stringify([...gevonden])); } catch {}
  toonTeller();
  meld(nieuw ? `${tekst} · geheim ${gevonden.size}/${TOTAAL}` : tekst);
  if (nieuw && gevonden.size === TOTAAL) {
    setTimeout(() => meld('100%. Alle geheimen gevonden. Stuur me een screenshot op LinkedIn, dan heb je iets van me tegoed.', 7000), 4800);
  }
}

// Eenmalige animatieklasse: opnieuw afspelen kan ook als hij nog loopt.
const timers = new WeakMap<Element, number>();
function speel(el: Element | null, klasse: string) {
  if (!el) return;
  el.classList.remove(klasse);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(klasse);
  clearTimeout(timers.get(el));
  timers.set(el, window.setTimeout(() => el.classList.remove(klasse), 2000));
}

// 1-3: cheatcodes, gewoon intypen.
const cheats: Record<string, () => void> = {
  'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a': () => {
    speel(document.body, 'flits');
    vind('konami', '↑↑↓↓←→←→BA: 30 levens. Je gaat ze nodig hebben');
  },
  'i a m t h e l a w': () => {
    speel(document.querySelector('.game') ?? document.body, 'sirene');
    vind('iamthelaw', 'IAMTHELAW: de politie laat je met rust. Net als in 1997');
  },
  'i d k f a': () => {
    speel(document.querySelector('[data-nav]'), 'sleutels');
    vind('idkfa', 'IDKFA: alle sleutels. De beste zit op je toetsenbord: Ctrl+U');
  },
};
let buffer: string[] = [];
addEventListener('keydown', (e) => {
  if ((e.target as HTMLElement).closest?.('input, textarea, [contenteditable]')) return;
  buffer = [...buffer, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
  const reeks = buffer.join(' ');
  for (const [code, actie] of Object.entries(cheats)) {
    if (reeks.endsWith(code)) { buffer = []; actie(); }
  }
});

// 4: toeteren bij het lege parkeervak. Er komt nooit iemand, iedereen doet het toch.
document.querySelectorAll<HTMLElement>('.empty').forEach((slot) => {
  const origineel = slot.textContent;
  const pogingen = ['Toet… nog een keer.', 'TOET TOET! Bijna…'];
  let n = 0;
  slot.addEventListener('click', () => {
    speel(slot, 'toeter');
    if (n < pogingen.length) { slot.textContent = pogingen[n++]; return; }
    slot.textContent = origineel;
    n = 0;
    vind('blazen', 'Je toeterde naar een leeg parkeervak. Er kwam niemand, maar het voelde goed');
  });
});

// 5: drie keer op de Player 1-kaart tikken.
const avatar = document.querySelector<HTMLElement>('.avatar');
let tikken = 0;
avatar?.addEventListener('click', () => {
  speel(avatar, 'tik');
  if (++tikken < 3) return;
  tikken = 0;
  vind('speler2', 'PLAYER 2 HAS JOINED. Samen iets bouwen? Zeg hoi op LinkedIn');
});

// 6: verdwalen. Ook dat is verkennen.
if (document.querySelector('[data-verdwaald]')) vind('verdwaald', 'Doodlopende straat ingereden. Ook dat telt als verkennen');

console.log(
  '%c▚ melvinloos.nl ▞%c\nKijk je onder de motorkap? Goed zo.\nEr zitten zes geheimen in deze site. Hint: oude cheatcodes werken hier nog.',
  'font: 700 14px monospace; background:#1f3a8a; color:#ffd23f; padding:4px 8px',
  'font: 12px monospace',
);
