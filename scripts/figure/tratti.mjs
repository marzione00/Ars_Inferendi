// Tratti, scale e numeri comuni alle figure.
import {
  ice,
  amber,
  paper,
  ink,
  sea,
  bronze,
  dim,
  t,
  line,
  rect,
  label,
  link,
} from './incisione.mjs';
export * from './incisione.mjs';
export const dash = 'stroke-dasharray="5 5"';
export const rust = '#d19573';
export const faint = '#4a3b22';
export const decimal = (v) => t(String(v).replace('.', ','), String(v)).replace('-', '−');
export const thousands = (n) => t(n.toLocaleString('de-DE'), n.toLocaleString('en-US'));
export const axes = (x, y, w, h) =>
  line(
    [
      [x, y - h],
      [x, y],
      [x + w, y],
    ],
    dim,
    1.4,
  );
export const curve = (points, c, w = 2.4, extra) => line(points, c, w, extra);
export const cell = (x, y, w, h, s, tone = 0, size = 18) => {
  const [fill, edge, color] = [
    [ink, dim, paper],
    [sea, ice, ice],
    [bronze, amber, amber],
    [ink, faint, faint],
  ][tone];
  return rect(x, y, w, h, fill, edge) + label(x + w / 2, y + h / 2 + size * 0.35, s, color, size);
};
export const arrow = (x, y, X, Y, c = dim, w = 1.8) => {
  const a = Math.atan2(Y - y, X - x),
    p = (d) => [X - 9 * Math.cos(a + d), Y - 9 * Math.sin(a + d)];
  return (
    line(
      [
        [x, y],
        [X, Y],
      ],
      c,
      w,
    ) + line([p(0.5), [X, Y], p(-0.5)], c, w)
  );
};
/** Un numero con al più k decimali, nella scrittura della lingua. */
export const round = (v, k = 3) => decimal(Number(v.toFixed(k)));
export const span = (a, b, y, c, w = 1.4, extra) =>
  line(
    [
      [a, y],
      [b, y],
    ],
    c,
    w,
    extra,
  );
/** Ascissa dell'anno i nei disegni con le cento portate del Nilo. */
export const nileX = (i) => 70 + (596 * i) / 99;
export const upright = (x, a, b, c, w = 1.4, extra) =>
  line(
    [
      [x, a],
      [x, b],
    ],
    c,
    w,
    extra,
  );
export { link };
