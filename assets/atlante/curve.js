import { line, text, dot, fmt, G, C, M } from '../percorso/grafica.js';
import { series } from '../percorso/decoder.js';

// Due densità a varianza comune. Manteniamo fissa la scala, anche se la
// verticale si sposta sulle code. Le altezze sono relative al picco unitario.
export function bells({ means, sd, position, domain, labels }) {
  const [lo, hi] = domain;
  const x = (a) => 44 + (432 * (a - lo)) / (hi - lo);
  const y = (a, mu) => 180 - 115 * Math.exp(-0.5 * ((a - mu) / sd) ** 2);
  const tick = (hi - lo) / 10;
  const axis =
    line(44, 180, 476, 180) +
    series(
      11,
      (i) =>
        line(x(lo + tick * i), 180, x(lo + tick * i), 186) +
        text(x(lo + tick * i), 206, fmt(lo + tick * i), M, 15),
    ).join('');
  const curves = means
    .map((mu, i) => {
      const c = [G, C][i];
      const points = series(101, (j) => {
        const a = lo + (tick * j) / 10;
        return (j ? 'L' : 'M') + x(a).toFixed(2) + ' ' + y(a, mu).toFixed(2);
      });
      const dash = i ? ' stroke-dasharray="6 4"' : '';
      return (
        '<path d="' +
        points.join('') +
        '" stroke="' +
        c +
        '" stroke-width="3" fill="none"' +
        dash +
        '/>' +
        text(140 + 240 * i, 31, labels[i], c, 18) +
        dot(x(position), y(position, mu), c, 8 - 3 * i)
      );
    })
    .join('');
  return axis + line(x(position), 48, x(position), 180, M, 2) + curves;
}
