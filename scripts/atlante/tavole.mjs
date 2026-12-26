import {
  plane,
  line,
  oval,
  repeat as rep,
  text,
  plate,
  copper,
  ice,
  amber,
  paper,
  escape,
} from '../../assets/solidi.js';

// Le tavole usano oggetti isometrici per la struttura, scritte piane per i valori.
const tile = (p, i, j, h, tone) => p.box((j - 2.5) * 22, (i - 2.5) * 22, 0, 20, 20, h, tone);
function picture(path, k, p) {
  const { disc, ring, box, mark, wire } = p;
  const pad = p.base(154, 154, 'board', 22);
  if (path === 'macchina') {
    return (
      pad +
      rep(k === 2 ? 1 : 2, (i) => {
        const x = k === 2 ? 0 : (2 * i - 1) * 35;
        return (
          disc(x, x, 0, 23, 10, 'brass') +
          disc(x, x, 10, 19, 23, 'teal') +
          disc(x, x, 33, 19, 6, 'cyan') +
          ring(x, x, 39, 12, '#142a2f', ice) +
          mark(x, x, 40, ['x', 'h', 'p'][k] + (k === 2 ? '' : i + 1), paper, 17)
        );
      })
    );
  }
  if (path === 'confini') {
    if (!k)
      return (
        pad +
        wire(
          [
            [0, -66, 2],
            [0, 66, 2],
          ],
          amber,
          3,
        ) +
        rep(6, (i) => disc(i < 3 ? -40 : 40, ((i % 3) - 1) * 38, 0, 11, 12, i < 3 ? 'cyan' : 'sun'))
      );
    return (
      pad +
      rep(k === 1 ? 3 : 1, (i) => {
        const x = k === 2 ? 0 : 42 * (i - 1),
          h = k === 2 ? 65 : 44;
        return (
          box(x - 6, -10, 0, 12, 16, h, 'wood') +
          rep(2, (j) => {
            const y = (j * 2 - 1) * 38;
            return (
              wire(
                [
                  [x, 0, h],
                  [x, y, h - 14],
                ],
                amber,
                2,
              ) + box(x - 12, y - 12, h - 24, 24, 24, 13, j ? 'cyan' : 'sun')
            );
          }) +
          disc(x, 0, h, 12, 8, 'brass')
        );
      })
    );
  }
  if (path === 'azioni') {
    return (
      pad +
      rep(5, (i) =>
        rep(5, (j) => {
          const trail =
            (i === 0 && j <= k + 1) || (j === k + 1 && i <= 4) || (i === 4 && j >= k + 1);
          return tile(p, i, j, trail ? 10 : 4, trail ? 'brass' : 'dark');
        }),
      ) +
      disc(22 * (k - 1) - 1, 22 * (k - 1) - 1, 10, 9, 16, 'cyan') +
      disc(43, 43, 10, 8, 7, 'sun')
    );
  }
  if (path === 'proiezioni') {
    return (
      pad +
      wire(
        [
          [-64, 0, 2],
          [64, 0, 2],
        ],
        amber,
        2,
      ) +
      rep(6, (i) => {
        const x = (i - 2.5) * 20,
          y = k === 1 ? 0 : [-30, 18, -15, 12, -23, 34][i];
        return (
          (k === 0
            ? wire(
                [
                  [x, y, 2],
                  [x, 0, 2],
                ],
                ice,
              )
            : '') + disc(x, y, 0, 7, 10, k === 2 && i > 2 ? 'sun' : 'cyan')
        );
      }) +
      (k === 2 ? rep(2, (i) => ring((i * 2 - 1) * 37, 0, 2, 32, 'none', i ? amber : ice, 2)) : '')
    );
  }
  if (path === 'selezione') {
    // Tre file di fori. Le due scelte sono intere, il figlio prende ora dall'una ora dall'altra.
    const from = [0, 1, 1, 0, 1, 0];
    return (
      pad +
      rep(k === 1 ? 2 : k ? 1 : 4, (i) =>
        rep(6, (j) => {
          const y = (i - (k === 1 ? 0.5 : k ? 0 : 1.5)) * (k === 1 ? 60 : 32);
          const on = k === 0 ? (i * 5 + j * 3 + i * j) % 4 < 2 : true;
          const own = k === 2 ? from[j] : k === 1 ? i : (i + j) % 2;
          return box(
            (j - 3) * 22,
            y - 12,
            0,
            20,
            24,
            on ? 22 : 5,
            on ? (own ? 'sun' : 'cyan') : 'plate',
          );
        }),
      )
    );
  }
  if (path === 'mathematica') {
    const heights = [
      [8, 30, 65, 30, 8],
      [42, 35, 28, 21, 14],
      [64, 23, 9, 23, 64],
    ][k];
    return (
      pad + rep(5, (i) => box((i - 2.5) * 25, -17, 0, 21, 34, heights[i], i === 2 ? 'sun' : 'cyan'))
    );
  }
  return (
    pad +
    rep(5, (i) =>
      rep(5, (j) => {
        const leaf =
          (i === 2 && j >= 1 && j <= 3) ||
          (j === 2 && i >= 1 && i <= 3) ||
          (i === 1 && j === 3) ||
          (i === 3 && j === 1);
        const on =
          path === 'visione'
            ? [j >= 3, j === 2, j === 3][k]
            : [(i * 3 + j * 7 + i * j) % 5 < 2, leaf || i * j === 3, leaf][k];
        return tile(p, i, j, on ? 25 : 5, on ? (k === 1 ? 'sun' : 'cyan') : 'plate');
      }),
    )
  );
}
const marks = {
  macchina: ['x', 'W · σ', 'P(y)'],
  mathematica: ['P(X)', '∇L', 'L(w)'],
  confini: ['SVM', 'Σ / T', 'F + ηr'],
  proiezioni: ['x', 'uᵀx', 'P(Z | x)'],
  visione: ['x', '[−1, +1]', 'u'],
  sintesi: ['xₜ', 'ε̂', 'x̂₀'],
  azioni: ['s', 'a', 's′'],
  selezione: ['x₁ … xₙ', 'x · y', 'z'],
};
export function cover({ path, title }) {
  let art = '';
  for (let k = 0; k < 3; k++) {
    const x = 111 + 209 * k;
    const p = plane(x, 135, 0.81);
    art +=
      picture(path, k, p) +
      plate(x - 62, 228, 124, 36, k === 1 ? copper : '#40747b', '#161511') +
      text(x, 252, marks[path][k], k === 1 ? amber : ice, 17);
    if (k < 2)
      art +=
        line(
          [
            [x + 91, 49],
            [x + 117, 49],
            [x + 111, 44],
          ],
          copper,
          2,
        ) +
        line(
          [
            [x + 111, 54],
            [x + 117, 49],
          ],
          copper,
          2,
        );
  }
  if (path === 'macchina') {
    let connections = '';
    for (const a of [-35, 35]) {
      for (const b of [-35, 35]) {
        connections += line(
          [
            [135, 103 + a * 0.81],
            [296, 103 + b * 0.81],
          ],
          a === b ? ice : copper,
          1.65,
        );
      }
      connections += line(
        [
          [344, 103 + a * 0.81],
          [505, 103],
        ],
        ice,
        1.65,
      );
    }
    art += connections;
  }
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 286" font-family="monospace"><title>' +
    escape(title) +
    '</title><rect width="640" height="286" fill="#100e0b"/>' +
    rep(27, (i) =>
      line(
        [
          [i * 25, 0],
          [i * 25, 286],
        ],
        '#231f17',
        0.6,
      ),
    ) +
    rep(12, (i) =>
      line(
        [
          [0, i * 25],
          [640, i * 25],
        ],
        '#231f17',
        0.6,
      ),
    ) +
    art +
    '</svg>\n'
  );
}
