// Solidi e segni comuni ai disegni del glossario. Il formato è 480 × 300.
// Nella proiezione l'asse x scende verso destra, l'asse y verso sinistra. Si disegna da lontano a vicino.
import {
  plane,
  line,
  oval,
  text,
  face,
  copper,
  ice,
  amber,
  paper,
  ink,
  repeat,
} from '../../assets/solidi.js';
import { localize as t } from '../../assets/i18n/locale.js';
import { dim } from '../figure/incisione.mjs';
import { rust } from '../figure/tratti.mjs';
import { range } from '../../assets/common/numeri.js';
export { plane, line, oval, face, copper, ice, amber, paper, ink, t, range, repeat, dim, rust };
export const num = (v, digits = 3) =>
  v
    .toLocaleString(t('it-IT', 'en-GB'), { maximumFractionDigits: digits, useGrouping: false })
    .replace('-', '−');
export const say = (x, y, s, c = paper, size = 17, anchor = 'middle') =>
  text(x, y, s, c, size, 'font-weight="600"').replace(
    'text-anchor="middle"',
    'text-anchor="' + anchor + '"',
  );
export const dashed = 'stroke-dasharray="5 5"';
export function arrow([x, y], [X, Y], c = amber, w = 2.2, extra = '') {
  const a = Math.atan2(Y - y, X - x),
    tip = (d) => [X - 10 * Math.cos(a + d), Y - 10 * Math.sin(a + d)];
  return (
    line(
      [
        [x, y],
        [X, Y],
      ],
      c,
      w,
      extra,
    ) + line([tip(0.5), [X, Y], tip(-0.5)], c, w)
  );
}
export const ball = ([x, y], r = 8, c = amber, edge = paper) =>
  oval(x, y, r, r, c, edge, 1.4) + oval(x - r * 0.3, y - r * 0.35, r * 0.25, r * 0.2, '#fff6dd');

/** Un piedistallo rettangolare centrato, con la griglia appena visibile. */
export const slab = (p, w, l, tone = 'board', step = 20) => {
  let s = p.box(-w / 2, -l / 2, -8, w, l, 8, tone, 1.3);
  const mark = (a, b) => p.wire([a, b], '#b6904b', 0.65, 'opacity=".2"');
  if (step) {
    for (let x = step - w / 2; x < w / 2 - 1; x += step) s += mark([x, -l / 2], [x, l / 2]);
    for (let y = step - l / 2; y < l / 2 - 1; y += step) s += mark([-w / 2, y], [w / 2, y]);
  }
  return s;
};
/** Colonne in fila lungo l'asse x. Un valore negativo scende sotto il piano. */
export function columns(values, o = {}) {
  const n = values.length,
    gap = o.gap ?? 46,
    w = o.w ?? 26,
    max = o.max ?? Math.max(...values.map(Math.abs), 1e-9),
    X = (i) => (i - (n - 1) / 2) * gap;
  let h = o.h ?? 100;
  // Senza un piano assegnato la fila si dispone da sé fra i due margini, e si abbassa se non vi sta.
  const at = (y) => plane(o.x ?? 240, y, o.k ?? 1),
    bare = at(0),
    low = bare.at((n * gap) / 2 + 4, w / 2 + 25, -8)[1];
  const top = () =>
    Math.min(
      ...values.map((v, i) => bare.at(X(i), -8, Math.max(0, (h * v) / max))[1] - w * 0.52 - 22),
    );
  if (!o.p) while (low - top() > 268 && h > 40) h -= 2;
  const p = o.p ?? at(Math.max(18 - top(), Math.min(286 - low, o.y ?? 172)));
  const tone = (i) => (Array.isArray(o.tones) ? o.tones[i] : (o.tones ?? 'cyan'));
  let s = o.bare ? '' : slab(p, n * gap + 8, w + 50, 'board', 0);
  values.forEach((v, i) => {
    const height = (h * v) / max;
    if (height > 0.4) s += p.box(X(i) - w / 2, -w / 2 - 8, 0, w, w, height, tone(i));
    else s += p.ring(X(i), -8, 0, w * 0.32, ink, dim, 1.4);
  });
  values.forEach((v, i) => {
    const [x, y] = p.at(X(i), -8, Math.max(0, (h * v) / max));
    if (o.values !== false)
      s += say(
        x,
        y - w * 0.52 - 5,
        o.values ? o.values[i] : num(v),
        o.ink?.[i] ?? paper,
        o.size ?? 16,
      );
    if (o.labels)
      s += p.mark(X(i), w / 2 + 8, 1, o.labels[i], o.names?.[i] ?? amber, o.lsize ?? 15, 'top');
  });
  return s;
}
/** Una scacchiera di tessere. tone e height ricevono riga, colonna e valore. */
export function board(rows, o = {}) {
  const c = o.cell ?? 26,
    R = rows.length,
    C = rows[0].length,
    p = o.p ?? plane(o.x ?? 240, o.y ?? 150, o.k ?? 1);
  let s = o.bare ? '' : slab(p, C * c + 18, R * c + 18, 'board', 0);
  const at = (i, j) => [(j - C / 2) * c, (i - R / 2) * c];
  rows.forEach((row, i) =>
    row.forEach((v, j) => {
      const [x, y] = at(i, j),
        H = o.height ? o.height(i, j, v) : 6;
      const tone =
        typeof o.tone === 'string' ? o.tone : o.tone ? o.tone(i, j, v) : v ? 'cyan' : 'dark';
      if (tone) s += p.box(x + 1.5, y + 1.5, 0, c - 3, c - 3, H, tone, 1);
      const m = o.text?.(i, j, v);
      if (m !== undefined && m !== '')
        s += p.mark(
          x + c / 2,
          y + c / 2,
          H,
          String(m),
          o.color?.(i, j, v) ?? paper,
          o.size ?? c * 0.5,
          'top',
        );
    }),
  );
  return s;
}
/** Una striscia di tessere lungo l'asse x. */
export const strip = (cells, o = {}) =>
  board([cells], {
    cell: 34,
    text: (i, j, v) => v,
    tone: (i, j, v) => o.tones?.[j] ?? (v ? 'cyan' : 'dark'),
    height: (i, j) => o.heights?.[j] ?? 7,
    ...o,
  });
/** Un'asta orizzontale divisa in tratti proporzionali, da x = −L/2 in avanti. */
export function rod(parts, o = {}) {
  const p = o.p ?? plane(o.x ?? 240, o.y ?? 150),
    L = o.length ?? 260,
    total = o.total ?? parts.reduce((a, [v]) => a + v, 0),
    y = o.at ?? 0,
    h = o.h ?? 26,
    l = o.l ?? 30;
  let x = -L / 2 + ((o.from ?? 0) * L) / total,
    s = '';
  for (const [v, tone, name, color] of parts) {
    const w = (L * v) / total;
    if (w > 0.3) s += p.box(x, y - l / 2, 0, w, l, h, tone, 1.1);
    if (name) s += p.mark(x + w / 2, y + l / 2, h * 0.5, name, color ?? paper, o.size ?? 15);
    x += w;
  }
  return s;
}
/** Un profilo f(u), u da 0 a 1, estruso in un rilievo. Restituisce il disegno e la quota di un punto. */
export function relief(f, o = {}) {
  const L = o.length ?? 270,
    l = o.l ?? 56,
    n = o.n ?? 72,
    X = (u) => (u - 0.5) * L;
  // Il rilievo sta fra i due margini. Se è troppo alto si riduce la scala verticale.
  const bare = plane(o.x ?? 240, 0),
    low = bare.at(L / 2 + 7, l / 2 + 25, -8)[1];
  let h = o.h ?? 90;
  const peak = () => Math.min(...range(n + 1, (i) => bare.at(X(i / n), -l / 2, h * f(i / n))[1]));
  while (low - peak() > 272 && h > 40) h -= 2;
  const p = plane(o.x ?? 240, Math.max(16 - peak(), Math.min(288 - low, o.y ?? 178))),
    [top, left, edge] = o.colors ?? ['#39666b', '#152c2e', '#76c5cc'];
  let s = slab(p, L + 14, l + 50, 'board', 0);
  const pts = range(n + 1, (i) => [i / n, h * f(i / n)]);
  for (let i = 0; i < n; i++) {
    const [u, a] = pts[i],
      [v, b] = pts[i + 1];
    s += p.flat(
      [
        [X(u), -l / 2, a],
        [X(v), -l / 2, b],
        [X(v), l / 2, b],
        [X(u), l / 2, a],
      ],
      top,
      top,
      0.6,
    );
  }
  s += p.wire(
    pts.map(([u, a]) => [X(u), -l / 2, a]),
    edge,
    1,
  );
  s += p.flat(
    [
      [X(1), -l / 2, 0],
      [X(1), -l / 2, pts[n][1]],
      [X(1), l / 2, pts[n][1]],
      [X(1), l / 2, 0],
    ],
    '#254749',
    edge,
    1,
  );
  s += p.flat(
    [[X(0), l / 2, 0], ...pts.map(([u, a]) => [X(u), l / 2, a]), [X(1), l / 2, 0]],
    left,
    edge,
    1.4,
  );
  return { s, p, X, l, h, at: (u, y = 0, up = 0) => p.at(X(u), y, h * f(u) + up) };
}
/** Un quadro frontale con spessore obliquo. Le curve restano piane, perché si possano confrontare i valori. */
export function wall(o = {}) {
  const L = o.length ?? 330,
    h = o.h ?? 158,
    x0 = o.x ?? 66,
    y0 = o.y ?? 238,
    [dx, dy] = [16, -10],
    at = (u, v) => [x0 + u * L, y0 - v * h];
  const back = ([x, y]) => [x + dx, y + dy];
  const grid = (a, b) => line([a, b], '#b6904b', 0.7, 'opacity=".22"');
  const c = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
  const s =
    face([c[3], back(c[3]), back(c[2]), c[2]], '#453820', '#96733b', 1.2) +
    face([c[1], back(c[1]), back(c[2]), c[2]], '#332913', '#96733b', 1.2) +
    face(c, '#15130d', '#96733b', 1.4) +
    repeat(5, (i) => grid(at(0, (i + 1) / 6), at(1, (i + 1) / 6))) +
    repeat(7, (i) => grid(at((i + 1) / 8, 0), at((i + 1) / 8, 1)));
  const clamp = ([x, y]) => [x, Math.min(y0, Math.max(y0 - h, y))];
  return {
    s,
    point: at,
    curve: (f, col = ice, w = 3, a = 0, b = 1, extra = '') => {
      const q = range(73, (i) => a + ((b - a) * i) / 72).map((u) => clamp(at(u, f(u))));
      const shade = q.map(([x, y]) => [x + 7, y + 5]);
      return line(shade, '#070604', w + 1.5, 'opacity=".8"') + line(q, col, w, extra);
    },
    segment: (a, b, col = amber, w = 2, extra = '') => line([at(...a), at(...b)], col, w, extra),
    area: (q, fill, col) =>
      face(
        q.map((v) => at(...v)),
        fill,
        col,
        1.4,
      ),
    mark: (u, str, col = amber, size = 16) => say(at(u, 0)[0], y0 + 22, str, col, size),
    ratio: h / L,
  };
}
/** Un nodo cilindrico con il nome inciso. */
export const drum = (p, x, y, name, tone = 'cyan', r = 17, h = 12, size = 16) =>
  p.disc(x, y, 0, r, h, tone) +
  (name === undefined ? '' : p.mark(x, y, h, name, paper, size, 'top'));
/** Una rete a strati lungo l'asse x. */
export function network(sizes, o = {}) {
  const p = o.p ?? plane(240, 150),
    gx = o.gx ?? 88,
    gy = o.gy ?? 46,
    N = sizes.length,
    at = (l, i) => [(l - (N - 1) / 2) * gx, (i - (sizes[l] - 1) / 2) * gy];
  const wide = Math.max(...sizes);
  let s = slab(p, (N - 1) * gx + 62, (wide - 1) * gy + 62, 'board', 20);
  for (let l = 0; l < N - 1; l++)
    for (let i = 0; i < sizes[l]; i++)
      for (let j = 0; j < sizes[l + 1]; j++)
        s += p.wire(
          [
            [...at(l, i), 5],
            [...at(l + 1, j), 5],
          ],
          o.wire?.(l, i, j) ?? copper,
          1.6,
        );
  const all = [];
  for (let l = 0; l < N; l++) for (let i = 0; i < sizes[l]; i++) all.push([l, i]);
  all.sort((a, b) => at(...a)[0] + at(...a)[1] - at(...b)[0] - at(...b)[1]);
  for (const [l, i] of all)
    s += drum(
      p,
      ...at(l, i),
      o.name?.(l, i),
      o.tone?.(l, i) ?? 'cyan',
      o.r ?? 14,
      11,
      o.size ?? 15,
    );
  return s;
}
/** Parti sovrapposte, dal basso: [altezza, tinta, nome]. */
export function tower(parts, o = {}) {
  const p = o.p ?? plane(o.x ?? 240, o.y ?? 215),
    w = o.w ?? 64,
    x = o.at ?? 0;
  let z = 0,
    s = o.bare ? '' : slab(p, w + 26, w + 26, 'board', 0);
  for (const [h, tone, name, color] of parts) {
    s += p.box(x - w / 2, -w / 2, z, w, w, h, tone);
    if (name) s += p.mark(x, w / 2, z + h / 2, name, color ?? paper, o.size ?? 15);
    z += h;
  }
  return s;
}
/** Una targhetta piana con un filo verso il punto indicato. */
export function tag(x, y, s, c = amber, to) {
  const w = s.length * 9.2 + 20;
  return (
    (to ? line([[x, y], to], c, 1.1) + oval(...to, 3, 3, c) : '') +
    face(
      [
        [x - w / 2, y - 14],
        [x + w / 2 - 6, y - 14],
        [x + w / 2, y - 8],
        [x + w / 2, y + 14],
        [x - w / 2 + 6, y + 14],
        [x - w / 2, y + 8],
      ],
      '#15130e',
      c,
      1.3,
    ) +
    say(x, y + 6, s, c, 16)
  );
}
/** Legenda in alto a destra: [tinta, testo]. */
export const legend = (rows, x = 462, y = 30) =>
  rows
    .map(
      ([c, s], i) =>
        say(x - 18, y + 5 + i * 23, s, paper, 15, 'end') +
        '<rect x="' +
        (x - 11) +
        '" y="' +
        (y - 6 + i * 23) +
        '" width="12" height="12" fill="' +
        c +
        '" stroke="' +
        paper +
        '" stroke-width=".7"/>',
    )
    .join('');
export function envelope(title, body) {
  const corner = [
    [10, 10, 1, 1],
    [470, 10, -1, 1],
    [10, 290, 1, -1],
    [470, 290, -1, -1],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300" stroke-linejoin="round" stroke-linecap="round" font-family="Georgia,serif">
<title>${title}</title>
<defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#ad8e56" stroke-opacity=".105"/></pattern></defs>
<rect width="480" height="300" fill="#100f0c"/><rect width="480" height="300" fill="url(#grid)"/>
${corner.map(([x, y, a, b]) => `<path d="M0 15V0H15" transform="translate(${x} ${y}) scale(${a} ${b})" stroke="#866931" stroke-width="1.4" fill="none"/>`).join('')}
${body}
</svg>\n`;
}
/** Un filo fra due nodi, poco sopra il piano. */
export const edge = (p, a, b, c = copper, w = 2, extra = '') =>
  p.wire(
    [
      [...a, 6],
      [...b, 6],
    ],
    c,
    w,
    extra,
  );
/** La virgola decimale di un'etichetta scritta a mano. */
export const comma = (s) => s.replaceAll(',', t(',', '.'));
