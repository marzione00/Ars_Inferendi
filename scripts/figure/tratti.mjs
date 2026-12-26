// Tratti comuni alle figure dei capitoli dal decimo al quattordicesimo.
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
export { link };
