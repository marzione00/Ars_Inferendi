import { escapeText } from '../common/diagram.js';
import { copy } from '../i18n/grafica.js';
import { agree, minus } from '../i18n/locale.js';
import { tile3 } from '../solidi.js';
import { range } from '../common/numeri.js';
// Diagrammi calcolati a partire dallo stato della simulazione.
export const G = 'var(--accent)',
  C = 'var(--cyan)',
  T = 'var(--ink)',
  R = 'var(--red)',
  M = 'var(--muted)',
  F = 'var(--surface)';
export const fmt = (x, k = 3) =>
  Number.isFinite(x)
    ? minus(Number(x.toFixed(k)).toString().replace('.', copy.decimalSeparator))
    : '∞';
export const pct = (x) => fmt(100 * x, 2) + '%';
export const vec = (a) => '[' + Array.from(a, (x) => fmt(x, 2)).join('  ') + ']';
export const frame = (name, body, diagram, calc, measures) => ({
  measures,
  name,
  body: agree(body),
  diagram: '<g>' + agree(diagram) + '</g>',
  calc: agree(calc),
});
export function text(x, y, s, c = T, size = 20, anchor = 'middle', max = 480) {
  const n = Math.min(size, max / Math.max(1, String(s).length * 0.57));
  return (
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="' +
    anchor +
    '" font-family="var(--sans)" font-size="' +
    n +
    '" font-weight="600" fill="' +
    c +
    '">' +
    escapeText(s) +
    '</text>'
  );
}
export const rect = (x, y, w, h, c = G, bg = F, opacity = 1) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" stroke="' +
  c +
  '" stroke-width="1.5" fill="' +
  bg +
  '" fill-opacity="' +
  opacity +
  '"/>';
export const line = (x, y, a, b, c = M, w = 2) =>
  '<path d="M' +
  x +
  ' ' +
  y +
  ' L' +
  a +
  ' ' +
  b +
  '" stroke="' +
  c +
  '" stroke-width="' +
  w +
  '" fill="none"/>';
export const dot = (x, y, c, r = 6) =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
export function row(labels, index = -1, y = 45, c = C) {
  const w = 484 / labels.length;
  return labels
    .map((label, i) => {
      const x = 18 + w * i,
        on = Array.isArray(index) ? index.includes(i) : index === i;
      return (
        tile3(
          x + 2,
          y - 22,
          w - 7,
          44,
          on ? c : M,
          on ? 'color-mix(in srgb, ' + c + ' 13%, var(--surface))' : F,
          4,
        ) + text(x + w / 2, y + 7, label, on ? c : T, 21, 'middle', w - 14)
      );
    })
    .join('');
}
export function flow(labels, values, sel, title = '') {
  const w = 500 / labels.length,
    y = title ? 134 : 113;
  return (
    text(260, 42, title, T, 22) +
    labels
      .map((s, i) => {
        const x = 10 + i * w,
          c = i === sel ? G : i < sel ? C : M,
          left = x + 12;
        return (
          (i === 0
            ? ''
            : line(x - 12, y, x + 12, y, c, 3) +
              (sel === i
                ? '<g class="signal" data-dx="24" data-dy="0">' + dot(x - 12, y, G) + '</g>'
                : '')) +
          tile3(left, y - 49, w - 24, 98, c, F, 6) +
          text(x + w / 2, y - 10, s, c, 19, 'middle', w - 36) +
          text(x + w / 2, y + 24, values[i], i > sel ? M : T, 24, 'middle', w - 36)
        );
      })
      .join('')
  );
}
export function bars(labels, vals, sel, title = '', format = pct) {
  const height = Math.min(48, 170 / labels.length),
    scale = Math.max(1, ...vals.map(Math.abs));
  const negative = vals.some((v) => v < 0),
    start = negative ? 260 : 146;
  return (
    text(260, 30, title, C, 21) +
    labels
      .map((s, i) => {
        const y = 134 + (i - (labels.length - 1) / 2) * height,
          c = i === sel ? G : C,
          w = (vals[i] / scale) * (negative ? 112 : 222);
        return (
          text(134, y + 7, s, i === sel ? G : T, 19, 'end', 124) +
          rect(negative ? 147 : 146, y - 10, 225, 20, 'var(--line-2)') +
          rect(start + Math.min(0, w), y - 9, Math.abs(w), 18, c, c, i === sel ? 0.85 : 0.56) +
          text(388, y + 7, format(vals[i]), c, 19, 'start', 120)
        );
      })
      .join('')
  );
}
export function graph(points, names, idx, title) {
  const lo = Math.min(0, ...points.flat()),
    hi = Math.max(0.01, ...points.flat());
  const x = (i) => 52 + (i * 420) / (points[0].length - 1),
    y = (t) => 180 - (125 * (t - lo)) / (hi - lo);
  return (
    text(260, 27, title) +
    line(52, 51, 52, 180) +
    line(52, y(0), 472, y(0)) +
    text(44, 59, fmt(hi, 1), M, 15, 'end') +
    text(44, 185, fmt(lo, 1), M, 15, 'end') +
    points
      .map((a, j) => {
        const c = [G, C, R][j];
        return (
          text(260 + (j - (names.length - 1) / 2) * 159, 216, names[j], c, 18) +
          a
            .slice(0, idx + 1)
            .map(
              (v, i) =>
                (i ? line(x(i - 1), y(a[i - 1]), x(i), y(v), c, 3) : '') +
                dot(x(i), y(v), c, i === idx ? 6 : 3),
            )
            .join('')
        );
      })
      .join('')
  );
}
// Serie lunghe, tracciate senza un punto per valore. Un dato assente interrompe la linea e la
// fascia riunisce due serie.
export function plot(points, names, title, { range, ends = [], band, marks } = {}) {
  const known = [...points, ...(band ?? []), marks ?? []].flat().filter(Number.isFinite);
  const [lo, hi] = range ?? [Math.min(...known), Math.max(...known)];
  const n = Math.max(...points.map((p) => p.length));
  const x = (i) => (58 + (i * 414) / (n - 1)).toFixed(1),
    y = (v) => (180 - (125 * (v - lo)) / (hi - lo)).toFixed(1);
  const path = (a) =>
    a
      .map((v, i) =>
        Number.isFinite(v) ? (i && Number.isFinite(a[i - 1]) ? 'L' : 'M') + x(i) + ' ' + y(v) : '',
      )
      .join('');
  const legend = names.map((s, j) => [s, marks && j === names.length - 1 ? T : [G, C, R][j]]);
  return (
    text(260, 27, title) +
    (band
      ? '<path d="' +
        band[1].map((v, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v)).join('') +
        band[0].map((_, i, a) => 'L' + x(a.length - 1 - i) + ' ' + y(a.at(-1 - i))).join('') +
        'Z" fill="' +
        C +
        '" fill-opacity=".18"/>'
      : '') +
    line(58, 51, 58, 180) +
    line(58, 180, 472, 180) +
    text(50, 59, fmt(hi, 2), M, 15, 'end', 46) +
    text(50, 185, fmt(lo, 2), M, 15, 'end', 46) +
    ends.map((s, i) => text(i ? 472 : 58, 200, s, M, 15, i ? 'end' : 'start')).join('') +
    (marks ?? [])
      .map((v, i) =>
        Number.isFinite(v)
          ? '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3" fill="' + T + '" opacity=".75"/>'
          : '',
      )
      .join('') +
    points
      .map(
        (a, j) =>
          '<path d="' +
          path(a) +
          '" stroke="' +
          [G, C, R][j] +
          '" stroke-width="2.4" fill="none"/>',
      )
      .join('') +
    legend
      .map(([s, c], j) =>
        text(260 + (j - (names.length - 1) / 2) * 159, 222, s, c, 18, 'middle', 156),
      )
      .join('')
  );
}
export function grid(matrix, labels, sel, title, format = (v) => fmt(v, 2)) {
  const w = 366 / matrix[0].length,
    h = 155 / matrix.length;
  return (
    text(260, 24, title, G) +
    matrix[0]
      .map((_, i) => text(138 + (i + 0.5) * w, 51, labels[i], T, 17, 'middle', w - 6))
      .join('') +
    matrix
      .map(
        (a, i) =>
          text(120, 63 + (i + 0.5) * h + 6, labels[i], i === sel ? G : T, 18, 'end') +
          a
            .map(
              (v, j) =>
                rect(
                  138 + w * j,
                  62 + h * i,
                  w - 4,
                  h - 4,
                  i === sel ? G : M,
                  v === null ? F : C,
                  v === null ? 1 : Math.min(0.55, 0.02 + Math.abs(v) * 0.52),
                ) +
                text(
                  136 + w * (j + 0.5),
                  67 + h * (i + 0.5),
                  v === null ? '×' : format(v),
                  v === null ? M : T,
                  18,
                  'middle',
                  w - 8,
                ),
            )
            .join(''),
      )
      .join('')
  );
}
export const tile = (a, n = 8, x = 26, y = 64, w = 468, h = 122) => {
  const dw = w / n,
    dh = h / Math.ceil(a.length / n),
    m = Math.max(...a.map(Math.abs), 0.001);
  return range(a.length, (i) =>
    rect(
      x + (i % n) * dw,
      y + Math.floor(i / n) * dh,
      dw - 4,
      dh - 4,
      'var(--line)',
      a[i] < 0 ? G : C,
      0.07 + (0.9 * Math.abs(a[i])) / m,
    ),
  ).join('');
};
