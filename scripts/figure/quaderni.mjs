import {
  plane,
  ice,
  amber,
  paper,
  copper,
  dim,
  t,
  line,
  repeat,
  label,
  node,
  link,
  figure,
} from './incisione.mjs';
function network() {
  const stages = [
    [
      [102, 61],
      [102, 182],
    ],
    [
      [350, 61],
      [350, 182],
    ],
    [[611, 122]],
  ];
  let svg = '';
  for (let i = 1; i < 3; i++)
    for (const p of stages[i - 1])
      for (const q of stages[i]) svg += line([p, q], i === 1 ? dim : ice, 2);
  stages.forEach((stage, i) =>
    stage.forEach(([x, y], j) => {
      const p = plane(x, y + 21, 0.86);
      svg +=
        p.disc(0, 0, 0, 33, 12, 'wood') +
        p.disc(0, 0, 12, 26, 28, i === 1 ? 'brass' : 'teal') +
        label(x, y - 6, ['x', 'h', 'q'][i] + (i < 2 ? '₁₂'[j] : ''), paper, 20);
    }),
  );
  return svg + label(226, 49, 'W', amber) + label(497, 49, 'v', ice);
}
function derivative() {
  const at = (x) => [69 + 97 * x, 199 - 19 * (x - 3) ** 2];
  return (
    line([at(0), ...Array.from({ length: 60 }, (_, i) => at((i + 1) / 10))], ice, 3) +
    line(
      [
        [69, 199],
        [651, 199],
      ],
      dim,
    ) +
    line(
      [
        [69, 104],
        [311.5, 199],
      ],
      amber,
      2,
    ) +
    node(...at(2), false) +
    node(...at(3)) +
    label(359, 53, 'L = (w − 3)² / 2', paper) +
    label(194, 126, 'L′(2) = −1', amber, 19) +
    repeat(7, (i) => label(69 + 97 * i, 223, i, paper, 16))
  );
}
function photo() {
  return repeat(3, (i) => {
    const x = 128 + 232 * i,
      p = plane(x, 69, 1.05);
    if (i === 1) {
      const filter = plane(x, 129, 1.14);
      return (
        filter.base(121, 71) +
        [-1, 1]
          .map((weight, k) => {
            const a = k * 51 - 49;
            return (
              filter.box(a, -23, 0, 47, 46, 16, k ? 'brass' : 'teal') +
              filter.mark(a + 24, 0, 17, k ? '+1' : '−1', paper, 22, 'top')
            );
          })
          .join('') +
        link(x + 99, x + 131, 120) +
        label(x, 220, t('Filtro', 'Filter'))
      );
    }
    const w = 112 / 5;
    return (
      repeat(25, (j) => {
        const a = j % 5,
          b = Math.floor(j / 5),
          on = i ? a === 1 : a >= 2;
        if (i && a === 4) return '';
        return p.box(
          a * w,
          b * w,
          0,
          w - 1,
          w - 1,
          on ? 17 : 4,
          on ? (i ? 'sun' : 'cyan') : 'dark',
        );
      }) +
      (i ? '' : link(x + 99, x + 131, 120)) +
      label(x, 220, i ? 'Δx' : 'X', i ? amber : paper)
    );
  });
}
export const notebooks = {
  neuroni: figure(
    t(
      'Rete con due ingressi, due neuroni intermedi e una probabilità in uscita.',
      'Two inputs, two hidden neurons and one output probability.',
    ),
    t(
      'I quattro pesi della matrice W collegano gli ingressi ai neuroni intermedi. Le due componenti di v determinano il contributo di questi ultimi alla previsione.',
      'Four weights in W connect inputs to hidden units. The two entries of v determine their contribution to the prediction.',
    ),
    network,
  ),
  gradiente: figure(
    t(
      'Parabola con tangente in 2 e minimo in 3.',
      'Parabola with a tangent at 2 and a minimum at 3.',
    ),
    t(
      'La pendenza della tangente in w = 2 è negativa. In un intorno del punto, un incremento del peso riduce la perdita.',
      'The tangent at w = 2 has a negative slope. Within a neighbourhood of this point, increasing the weight reduces loss.',
    ),
    derivative,
  ),
  cnn: figure(
    t(
      'Un gradino verticale produce una sola colonna di differenze positive.',
      'A vertical edge produces one column of positive differences.',
    ),
    t(
      'Il filtro sottrae a ciascun pixel quello immediatamente alla sua sinistra e registra il risultato nella posizione di sinistra. Da cinque colonne se ne ottengono quattro. Nelle zone uniformi la risposta si annulla.',
      'The filter subtracts the left pixel from the right pixel, storing the result at the left position. Five columns yield four. The response vanishes on uniform regions.',
    ),
    photo,
  ),
};
