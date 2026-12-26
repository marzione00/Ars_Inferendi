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
  rect,
  label,
  scale,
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
function margin() {
  return (
    rect(268, 47, 184, 121, '#2d281c', dim) +
    scale(84, 141, 552, 6) +
    line(
      [
        [360, 37],
        [360, 182],
      ],
      amber,
      2,
    ) +
    [0, 2, 4, 6].map((i) => node(84 + 92 * i, 129, i < 3, 12)).join('') +
    repeat(7, (i) => label(84 + 92 * i, 205, i, i === 3 ? amber : paper)) +
    label(314, 83, '1', ice) +
    label(406, 83, '1', amber)
  );
}
function shadows() {
  return (
    line(
      [
        [79, 207],
        [633, 32],
      ],
      dim,
      2,
    ) +
    repeat(6, (i) => {
      const x = 123 + i * 90,
        y = 207 - ((x - 79) * 175) / 554,
        offset = [-41, 56, -47, 59, -49, 36][i];
      const a = x + (offset * 175) / 554,
        b = y + offset;
      return (
        line(
          [
            [x, y],
            [a, b],
          ],
          copper,
          2,
          'stroke-dasharray="4 4"',
        ) +
        node(a, b) +
        node(x, y, false, 5)
      );
    })
  );
}
function photo(id) {
  return repeat(3, (i) => {
    const x = 128 + 232 * i,
      p = plane(x, 69, 1.05);
    const edge = id === 'cnn';
    if (edge && i === 1) {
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
    const size = edge ? 5 : 7;
    const data = Array.from({ length: size ** 2 }, (_, j) => {
      const a = j % size,
        b = Math.floor(j / size);
      if (id === 'cnn') return Number(i === 2 ? a === 1 : a >= 2);
      const initial = Math.abs(a - 3) + Math.abs(b - 3) < 3;
      const noise = ((j * 19 + 2) % 43) / 43;
      return initial !== noise < [0, 0.16, 0.46][i] ? 1 : 0;
    });
    const w = 112 / size;
    return (
      repeat(size * size, (j) => {
        const v = data[j],
          a = j % size,
          b = Math.floor(j / size);
        if (edge && i === 2 && a === size - 1) return '';
        return p.box(
          a * w,
          b * w,
          0,
          w - 1,
          w - 1,
          v ? 17 : 4,
          v ? (i === 2 && id === 'cnn' ? 'sun' : 'cyan') : 'dark',
        );
      }) +
      (i < 2 ? link(x + 99, x + 131, 120) : '') +
      label(
        x,
        220,
        (id === 'cnn' ? ['X', '', 'Δx'] : ['X₀', 'X₁', 'X₂'])[i],
        i === 2 ? amber : paper,
      )
    );
  });
}
function route() {
  return (
    line(
      [
        [117, 140],
        [271, 140],
        [434, 51],
        [593, 51],
      ],
      ice,
      3,
    ) +
    line(
      [
        [270, 140],
        [410, 193],
        [596, 193],
      ],
      amber,
      3,
    ) +
    node(270, 140) +
    [
      [101, 151],
      [588, 74],
      [588, 208],
    ]
      .map(([x, y], i) => {
        const p = plane(x, y, 0.76);
        return (
          p.base(96, 74) +
          p.box(-30, -18, 0, 60, 36, 35, i ? 'teal' : 'wood') +
          p.box(-34, -21, 35, 68, 42, 6, 'brass') +
          p.box(-17, -18, 41, 34, 36, 19, 'plate') +
          p.mark(0, 19, 51, ['s', 'A', 'B'][i], paper, 17)
        );
      })
      .join('') +
    label(271, 102, 'π(a | s)', ice)
  );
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
  svm: figure(
    t(
      'Le osservazioni più vicine alla soglia 3 sono 2 e 4.',
      'The closest observations to threshold 3 are 2 and 4.',
    ),
    t(
      'La soglia centrale dista un’unità dalle due osservazioni più vicine. Qualunque spostamento riduce una delle distanze.',
      'The central threshold is one unit from each nearest observation. Any displacement shortens one of the distances.',
    ),
    margin,
  ),
  pca: figure(
    t(
      'Sei punti proiettati perpendicolarmente su una retta.',
      'Six points projected orthogonally onto a line.',
    ),
    t(
      'Le proiezioni in ocra identificano le ricostruzioni. Il quadrato di ciascuna distanza tratteggiata contribuisce all’errore complessivo.',
      'Ochre projections show the reconstructions. Each squared dashed distance contributes to total error.',
    ),
    shadows,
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
    () => photo('cnn'),
  ),
  diffusione: figure(
    t(
      'Un rombo su una griglia di 49 celle con un numero crescente di inversioni.',
      'A diamond on a grid of 49 cells with increasing numbers of flips.',
    ),
    t(
      'In questo schema discreto alcune celle cambiano stato a ciascun passaggio. Il modello continuo descritto nel testo aggiunge invece rumore gaussiano.',
      'Cells change state at each step in this discrete illustration. The continuous model described in the text adds Gaussian noise.',
    ),
    () => photo('noise'),
  ),
  policy: figure(
    t(
      'Da una stessa partenza si possono raggiungere due destinazioni.',
      'Two destinations are reachable from one starting point.',
    ),
    t(
      'Nello stato s la politica assegna una probabilità a ciascuno dei due percorsi. La somma delle probabilità vale uno.',
      'In state s the policy assigns a probability to each route. The probabilities sum to one.',
    ),
    route,
  ),
};
