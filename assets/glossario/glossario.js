import { setupTheme } from '../common/appearance.js';
import { localize as t } from '../i18n/locale.js';

const $ = (s, node = document) => node.querySelector(s);
const all = (s, node = document) => Array.from(node.querySelectorAll(s));
const norm = (s) =>
  s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’']/g, ' ').trim();

setupTheme();
document.documentElement.classList.add('ready');

// Una sola parte alla volta. Le ancore delle voci riportano al glossario.
const panels = all('.panel-list'),
  tabs = all('.kinds a'),
  search = $('#cerca'),
  book = $('#capitolo'),
  matches = $('#matches'),
  nothing = $('.nothing');
const items = new Map(
  panels.map((panel) => [
    panel,
    all('.entry, .line', panel).map((node) => {
      const name = norm($('h3, p', node).textContent + ' ' + (node.dataset.other ?? ''));
      return {
        node,
        name,
        text: name + ' ' + norm($('.words', node)?.textContent ?? ''),
        books: new Set(all('[data-book]', node).map((li) => li.dataset.book)),
      };
    }),
  ]),
);
let current = panels[0];
function filter() {
  const words = norm(search.value).split(/\s+/).filter(Boolean);
  const list = items.get(current);
  const matching = (field) =>
    list.filter(
      (item) =>
        (!book.value || item.books.has(book.value)) && words.every((w) => item[field].includes(w)),
    );
  // Se il termine cercato compare in un titolo, le voci che lo citano soltanto nel testo si omettono.
  let found = matching('name');
  if (!found.length) found = matching('text');
  const keep = new Set(found);
  for (const item of list) item.node.hidden = !keep.has(item);
  for (const group of all('.group', current)) {
    group.hidden = !all('.entry, .line', group).some((node) => !node.hidden);
    const id = $('.initial', group).id;
    $(`.letters [href="#${id}"]`, current).hidden = group.hidden;
  }
  matches.textContent = found.length + ' / ' + list.length;
  nothing.hidden = found.length > 0;
}
function show(panel) {
  current = panel;
  for (const other of panels) other.hidden = other !== panel;
  for (const tab of tabs) {
    if (tab.hash === '#' + panel.id) tab.setAttribute('aria-current', 'true');
    else tab.removeAttribute('aria-current');
  }
  filter();
}
function follow() {
  const target = document.getElementById(location.hash.slice(1));
  const panel = target?.closest('.panel-list');
  for (const link of all('.locale a')) link.hash = target?.matches('.entry') ? target.id : '';
  if (!panel) return;
  if (panel !== current || target.matches('.entry')) {
    if (target.matches('.entry')) search.value = book.value = '';
    show(panel);
  }
  if (target === panel) $('.finder').scrollIntoView();
  else target.scrollIntoView();
}
search.addEventListener('input', filter);
book.addEventListener('change', filter);
window.addEventListener('hashchange', follow);
show(current);
follow();

// Le voci che descrivono un procedimento hanno più fotogrammi, scritti in file consecutivi.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let playing;
for (const figure of all('[data-stages]')) {
  const total = +figure.dataset.stages,
    image = $('img', figure),
    captions = all('.stages li', figure),
    [run, back, next] = all('.stepper button', figure),
    output = $('output', figure);
  let at = 0,
    timer;
  const source = (k) => image.getAttribute('src').replace(/-\d+\.svg/, `-${k + 1}.svg`);
  function draw(k) {
    at = k;
    image.src = source(k);
    captions.forEach((li, i) => (li.hidden = i !== k));
    output.textContent = k + 1 + ' / ' + total;
    back.disabled = k === 0;
    next.disabled = k === total - 1;
  }
  function stop() {
    clearInterval(timer);
    timer = undefined;
    run.textContent = t('Avvia', 'Play');
  }
  run.addEventListener('click', () => {
    if (timer) return stop();
    playing?.();
    playing = stop;
    for (let k = 0; k < total; k++) new Image().src = source(k);
    draw(at === total - 1 ? 0 : at);
    run.textContent = t('Ferma', 'Stop');
    timer = setInterval(
      () => {
        if (at < total - 1) draw(at + 1);
        if (at === total - 1) stop();
      },
      calm.matches ? 4000 : 2400,
    );
  });
  back.addEventListener('click', () => {
    stop();
    draw(at - 1);
  });
  next.addEventListener('click', () => {
    stop();
    draw(at + 1);
  });
  draw(0);
}

const bar = $('#avance');
function progress() {
  const height = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, height)) + ')';
}
window.addEventListener('scroll', progress, { passive: true });
window.addEventListener('resize', progress);
progress();
