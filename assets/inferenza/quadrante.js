import { line, oval, text, repeat, ice, amber, paper, ink } from '../solidi.js';
import { localize as t, locale } from '../i18n/locale.js';
import { renderDiagram } from '../common/diagram.js';
import { angle, compareCalibrations, fisher } from './geometria.js';

const rule = '#967f52';
const shared = '#b6aa89';
const label = (x, y, s, color = paper, size = 17) =>
  text(x, y, s, color, size, 'font-weight="600"');
const number = (v, places) =>
  v.toLocaleString(locale, { minimumFractionDigits: places, maximumFractionDigits: places });
const percent = (v) => Math.round(v * 100) + '%';
const rate = (v) => (v < 0.0001 ? '< ' + number(0.01, 2) + '%' : number(100 * v, 2) + '%');

// Due pannelli di 320 × 220. In stampa le tavole e sullo schermo
// il simulatore usano le stesse coordinate e la stessa convenzione d'arco.
export function dial({ p, q }) {
  const origin = [68, 186],
    radius = 142;
  const point = (a, r = radius) => [origin[0] + r * Math.cos(a), origin[1] - r * Math.sin(a)];
  const arc = (a, b, c, w) =>
    line(
      Array.from({ length: 81 }, (_, i) => point(a + ((b - a) * i) / 80)),
      c,
      w,
    );
  const start = angle(p),
    end = angle(q);
  let s = arc(0, Math.PI / 2, rule, 2);
  s += repeat(21, (i) =>
    line(
      [point(angle(i / 20), radius + 3), point(angle(i / 20), radius + (i % 5 ? 8 : 13))],
      rule,
      1.7,
    ),
  );
  for (const value of [0, 0.25, 0.5, 0.75, 1]) {
    const [x, y] = point(angle(value), radius + 29);
    s += label(x + (value === 1 ? 0 : 12), y + 6, percent(value));
  }
  s += line([point(Math.PI / 2), origin, point(0)], rule, 1.4);
  s += arc(start, end, paper, 8);
  s += line([origin, point(start)], ice, 2.4);
  s += line([origin, point(end)], amber, 2.4, 'stroke-dasharray="6 3"');
  s += oval(...point(start), 5, 5, ice, ink, 1.3);
  s += oval(...point(end), 8, 8, 'none', amber, 2.4);
  s += oval(...origin, 5, 5, ink, paper, 2);
  return s + label(138, 208, t('raggio 2', 'radius 2'), shared, 15);
}

export function histogram({ n, first, second, overlap }) {
  // L'asse orizzontale inquadra la parte visibile, senza tagliare
  // alcun termine nella somma dell'errore.
  const peak = Math.max(...first, ...second);
  const visible = (k) => Math.max(first[k], second[k]) >= peak / 500;
  const lo = Math.max(0, first.findIndex((_, k) => visible(k)) - 1);
  const hi = Math.min(n, first.findLastIndex((_, k) => visible(k)) + 1);
  const dx = 257 / (hi - lo + 1),
    width = Math.min(48, dx * 0.81);
  const x = (k) => 51 + (k - lo + 0.5) * dx;
  const y = (v) => 172 - (144 * v) / peak;
  let s = line(
    [
      [48, 28],
      [48, 172],
      [313, 172],
    ],
    rule,
    1.3,
  );
  for (const u of [0.5, 1]) {
    s += line(
      [
        [48, y(peak * u)],
        [310, y(peak * u)],
      ],
      rule,
      1,
      'stroke-dasharray="3 5"',
    );
    s += label(23, y(peak * u) + 5, percent(peak * u), shared, 14);
  }
  for (let k = lo; k <= hi; k++) {
    const a = first[k],
      b = second[k],
      m = overlap[k];
    if (m > 0)
      s += line(
        [
          [x(k), 172],
          [x(k), y(m)],
        ],
        shared,
        width,
      );
    if (a !== b)
      s += line(
        [
          [x(k), y(m)],
          [x(k), y(Math.max(a, b))],
        ],
        a > b ? ice : amber,
        width,
      );
  }
  const ticks = Math.min(hi - lo, 5);
  for (let i = 0; i <= ticks; i++) {
    const k = lo + Math.round((i * (hi - lo)) / ticks);
    s += label(x(k), 190, k, paper, 15);
  }
  return (
    '<g stroke-linecap="butt">' +
    s +
    '</g>' +
    label(176, 213, t('Numero di scatti', 'Number of signals'), shared, 15)
  );
}

export function mountDial(panel) {
  const first = panel.querySelector('#rate-p'),
    second = panel.querySelector('#rate-q');
  const presets = panel.querySelectorAll('[data-pair]');
  const sizes = panel.querySelectorAll('[data-size]');
  let n = 100;
  function show() {
    const p = first.valueAsNumber / 100,
      q = second.valueAsNumber / 100;
    const model = compareCalibrations(p, q, n);
    const arc = number(model.arc, 3);
    const error = rate(model.error);
    const gap = Math.abs(first.valueAsNumber - second.valueAsNumber);
    const pair = first.value + ',' + second.value;
    for (const button of presets)
      button.setAttribute('aria-pressed', String(button.dataset.pair === pair));
    for (const button of sizes)
      button.setAttribute('aria-pressed', String(Number(button.dataset.size) === n));
    panel.querySelector('#value-p').value = percent(p);
    panel.querySelector('#value-q').value = percent(q);
    panel.querySelector('.gap').textContent = gap;
    panel.querySelector('.arc').textContent = arc;
    panel.querySelector('.risk').textContent = error;
    panel.querySelector('.local-scale').textContent =
      'J(p) ≈ ' + number(fisher(p), 2) + ' · J(q) ≈ ' + number(fisher(q), 2);
    first.setAttribute('aria-valuetext', percent(p));
    second.setAttribute('aria-valuetext', percent(q));
    const comparison = percent(p) + ' / ' + percent(q);
    renderDiagram(
      panel.querySelector('.dial'),
      { diagram: dial(model), name: 'Fisher–Rao', body: comparison, calc: arc },
      'dial-label',
    );
    renderDiagram(
      panel.querySelector('.frequencies'),
      {
        diagram: histogram(model),
        name: t('Probabilità dei conteggi', 'Count probabilities'),
        body: comparison,
        calc: t('Errore medio ', 'Mean error ') + error,
      },
      'counts-label',
    );
  }
  for (const input of [first, second]) input.addEventListener('input', show);
  for (const button of presets)
    button.addEventListener('click', () => {
      [first.value, second.value] = button.dataset.pair.split(',');
      show();
    });
  for (const button of sizes)
    button.addEventListener('click', () => {
      n = Number(button.dataset.size);
      show();
    });
  show();
}
