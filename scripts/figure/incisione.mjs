import {
  plane,
  text,
  line,
  oval,
  repeat,
  copper,
  ice,
  amber,
  paper,
  ink,
} from '../../assets/solidi.js';
import { localize as t } from '../../assets/i18n/locale.js';
export { plane, text, line, oval, repeat, ice, amber, paper, ink, copper, t };
export const sea = '#214047',
  bronze = '#563f21',
  dim = '#907447';
export const label = (x, y, s, color = paper, size = 21) =>
  text(x, y, s, color, size, 'font-weight="600"');
export const link = (x, end, y = 115, c = copper) =>
  line(
    [
      [x, y],
      [end, y],
    ],
    c,
    2,
  ) +
  line(
    [
      [end - 9, y - 5],
      [end, y],
      [end - 9, y + 5],
    ],
    c,
    2,
  );
export const node = (x, y, on = true, r = 7) =>
  oval(x, y, r, r, on ? sea : bronze, on ? ice : amber, 1.8);
export const rect = (x, y, w, h, fill = ink, stroke = copper) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1.25"/>`;
export function scale(x, y, length, steps = 10) {
  return (
    line(
      [
        [x, y],
        [x + length, y],
      ],
      dim,
      1,
    ) +
    repeat(steps + 1, (i) =>
      line(
        [
          [x + (i * length) / steps, y],
          [x + (i * length) / steps, y - (i % 5 ? 5 : 10)],
        ],
        dim,
        1,
      ),
    )
  );
}
export function tape(x, y, values, w = 44, active = () => false) {
  return values
    .map((value, i) => {
      const a = x + w * i,
        c = active(i) ? amber : ice;
      return (
        rect(a, y, w - 3, 46, active(i) ? bronze : sea, c) +
        label(a + (w - 3) / 2, y + 31, value, c, 21)
      );
    })
    .join('');
}
export function wheel(p, x, y, z, r, needle) {
  const a = needle * Math.PI * 2;
  return (
    p.disc(x, y, z, r, 10, 'brass') +
    p.ring(x, y, z + 10, r * 0.89, ink, copper) +
    repeat(16, (i) => {
      const k = (Math.PI * i) / 8;
      return p.wire(
        [0.66, 0.86].map((d) => [x + Math.cos(k) * r * d, y + Math.sin(k) * r * d, z + 11]),
        i % 4 ? dim : paper,
        1.3,
      );
    }) +
    p.wire(
      [
        [x, y, z + 11],
        [x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76, z + 11],
      ],
      ice,
      3,
    ) +
    p.disc(x, y, z + 11, 4, 4, 'cyan')
  );
}
export function signal(p, x, y, z, on) {
  return (
    p.disc(x, y, z, 10, 5, 'brass') +
    p.disc(x, y, z + 5, 7, 10, on ? 'cyan' : 'dark') +
    p.ring(x, y, z + 15, 5, on ? ice : ink)
  );
}
export function figure(alt, caption, art) {
  return { alt, caption, art };
}
export function envelope(title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="250" viewBox="0 0 720 250" stroke-linejoin="round" stroke-linecap="round" font-family="Georgia,serif">
<title>${title}</title>
<defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#ad8e56" stroke-opacity=".105"/></pattern></defs>
<rect width="720" height="250" fill="#100f0c"/><rect width="720" height="250" fill="url(#grid)"/>
${[0, 1, 2, 3].map((i) => `<path d="M0 16V0H16M4 4H7" transform="translate(${i % 2 ? 709 : 11} ${i > 1 ? 239 : 11}) scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})" stroke="#866931" stroke-width="1.4" fill="none"/>`).join('')}
${body}
</svg>\n`;
}
