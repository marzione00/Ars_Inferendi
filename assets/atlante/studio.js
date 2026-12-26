import { experiments } from '../misure/indice.js';
import { attach, stop } from '../player.js';
import { reader } from '../lettura.js';
import { zoom } from '../diagrammi.js';
import { network, initial } from './rete.js';
import { models } from './modelli.js';
import { maths } from './matematica.js';
import { fmt } from '../percorso/grafica.js';
import { agree, localize as t } from '../i18n/locale.js';
import { machines } from './indice.js';

function inspect(panel, { measures }, pos) {
  const { before, after, gradient, next } = measures;
  const register = panel.querySelector('[data-register]');
  for (const [i, row] of Array.from(register.querySelectorAll('tbody tr')).entries()) {
    row.cells[1].textContent = fmt(initial[i], 4);
    row.cells[2].textContent = pos >= 4 ? fmt(gradient[i], 4) : '…';
    row.cells[3].textContent = pos >= 5 ? fmt(next[i], 4) : '…';
  }
  const cost = panel.querySelector('[data-cost]');
  cost.textContent =
    pos < 3
      ? t('Esito nascosto', 'Outcome hidden')
      : agree(fmt(before.loss) + ' bit' + (pos === 5 ? ' → ' + fmt(after.loss) + ' bit' : ''));
}
const extras = { ...experiments, ...models, ...maths, neuroni: { ...network, inspect } };
for (const el of document.querySelectorAll('.lab')) {
  const key = el.dataset.lesson ?? el.dataset.deep;
  attach(el, Object.hasOwn(extras, key) ? extras[key] : undefined);
}
zoom(document);

const switcher = document.querySelector('[data-machine]');
if (switcher) {
  const ids = machines.map(([id]) => id);
  let target = ids[0];
  function choose() {
    stop();
    const key = location.hash.slice(1);
    if (ids.includes(key)) target = key;
    for (const id of ids) {
      document.getElementById(id).hidden = target !== id;
      const link = switcher.querySelector('[href="#' + id + '"]');
      if (id === target) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (ids.includes(key)) switcher.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', choose);
  choose();
}
// Il glossario ha una pagina propria. I vecchi indirizzi della sezione vi conducono.
function forward() {
  const [found, entry] = location.hash.match(/^#(?:voce-([a-z-]+)|glossario)$/) ?? [];
  if (found && location.pathname.includes('/mathematica/'))
    location.replace('../glossario/' + (entry ? '#' + entry : ''));
}
window.addEventListener('hashchange', forward);
forward();
reader(stop);
