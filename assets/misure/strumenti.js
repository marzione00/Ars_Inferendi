export { entropy, binary, binaryEntropy as h, kl } from '../common/informazione.js';
import { agree } from '../i18n/locale.js';
import { binary } from '../common/informazione.js';
import { fmt, pct, text, line, dot, G, C, T, M } from '../percorso/grafica.js';
import { tile3 } from '../solidi.js';

export const bit = (v) => fmt(v, 4) + ' bit';
export const param = (key, name, max, start, min = 0, step = 1) => ({
  key,
  name,
  min,
  max,
  start,
  step,
});
export const step = (short, icon, name, body, diagram, calc, measures) => ({
  short,
  icon,
  name,
  body,
  diagram: '<g>' + agree(diagram) + '</g>',
  calc: agree(calc),
  measures,
});

// Un canale binario. Lo spessore di ciascun ramo rappresenta la massa congiunta.
export function channel(from, to, p, flip) {
  const q = p * (1 - flip) + (1 - p) * flip;
  const nodes = (x, label, r) =>
    text(x + 64, 30, label, T, 19) +
    binary(r)
      .map((v, i) => {
        const y = 76 + i * 96,
          c = i ? G : C;
        return (
          tile3(x, y - 23, 128, 46, c, 'var(--surface)', 5) +
          text(x + 64, y + 7, i + ' · ' + pct(v), c, 19, 'middle', 120)
        );
      })
      .join('');
  const links = binary(p)
    .map((v, i) =>
      binary(flip)
        .map((w, j) => {
          const y = 76 + i * 96,
            z = 76 + (i ^ j) * 96;
          if (!v || !w) return '';
          const c = j ? G : C;
          return (
            line(152, y, 368, z, c, 1 + v * w * 18) +
            `<g class="signal" data-dx="216" data-dy="${z - y}">${dot(152, y, T, 3 + v * w * 6)}</g>`
          );
        })
        .join(''),
    )
    .join('');
  return (
    links +
    nodes(24, from, p) +
    nodes(368, to, q) +
    text(260, 62, '→', T, 28) +
    text(260, 209, 'P(≠) = ' + pct(flip), M, 17)
  );
}
