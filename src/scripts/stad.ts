// De stad leeft: dag en nacht op de klok van de bezoeker, de auto rijdt mee met het scrollen,
// en de plattegrond laat zien waar je bent. Zonder JavaScript werkt alles nog: dan is het gewoon dag.

const root = document.documentElement;

// --- dag en nacht, net als in de game: na 20:00 en voor 7:00 is het donker ---
const klok = document.querySelector<HTMLElement>('[data-clock]');
const knop = document.querySelector<HTMLButtonElement>('[data-daynight]');
let handmatig: boolean | null = null;
function tik() {
  const nu = new Date();
  const uur = nu.getHours();
  if (klok) klok.textContent = nu.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
  const nacht = handmatig ?? (uur >= 20 || uur < 7);
  root.classList.toggle('night', nacht);
  if (knop) {
    knop.textContent = nacht ? 'Dag' : 'Nacht';
    knop.setAttribute('aria-pressed', String(nacht));
    knop.setAttribute('aria-label', nacht ? 'Maak het dag' : 'Maak het nacht');
  }
}
knop?.addEventListener('click', () => {
  handmatig = !root.classList.contains('night');
  tik();
});
tik();
setInterval(tik, 30_000);

// --- rijden: plattegrond, missiepijl en de auto die meedraait met de rijrichting ---
const gebouwen = [...document.querySelectorAll<HTMLElement>('[data-name]')];
const vakken = [...document.querySelectorAll<HTMLAnchorElement>('.map a')];
const stip = document.querySelector<HTMLElement>('[data-you]');
const kaart = document.querySelector<HTMLElement>('.map');
const missie = document.querySelector<HTMLElement>('[data-mission]');
const auto = document.querySelector<HTMLElement>('.car');
let vorige = scrollY;
let rem = 0;

function rijd() {
  const autoY = innerHeight * 0.58;
  let hier = 0;
  gebouwen.forEach((g, n) => { if (g.getBoundingClientRect().top < autoY) hier = n; });

  // het vak op de plattegrond dat bij dit gebouw hoort (alleen als het naar een anker op deze pagina wijst)
  const id = gebouwen[hier]?.id;
  vakken.forEach((a) => a.classList.toggle('on', !!id && a.hash === `#${id}` && a.pathname === location.pathname));

  const max = root.scrollHeight - innerHeight;
  if (stip && kaart) stip.style.setProperty('--y', `${3 + Math.min(1, scrollY / Math.max(1, max)) * (kaart.clientHeight - 16)}px`);

  const delta = scrollY - vorige;
  vorige = scrollY;
  if (Math.abs(delta) > 2) root.classList.toggle('up', delta < 0);
  const omhoog = root.classList.contains('up');

  if (missie) {
    const doel = omhoog ? (hier > 0 ? gebouwen[hier - 1] : null) : gebouwen[hier + 1];
    const meter = doel ? Math.round(Math.abs(doel.getBoundingClientRect().top - autoY) / 8) : 0;
    missie.textContent = doel ? `${doel.dataset.name} · ${meter} m` : omhoog ? 'Begin van de straat' : 'Bestemming bereikt';
  }

  if (auto) {
    auto.style.setProperty('--tilt', `${Math.max(-8, Math.min(8, delta * 0.4))}deg`);
    clearTimeout(rem);
    rem = window.setTimeout(() => auto.style.setProperty('--tilt', '0deg'), 140);
  }
}
addEventListener('scroll', () => requestAnimationFrame(rijd), { passive: true });
rijd();
