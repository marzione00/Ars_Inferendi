// Figure del settimo capitolo. I pesi, le correzioni e le estrazioni sono ricalcolati qui.
import {
  ice,
  amber,
  paper,
  ink,
  copper,
  sea,
  bronze,
  dim,
  t,
  line,
  repeat,
  rect,
  label,
  node,
  link,
  figure,
} from './incisione.mjs';

const dash = 'stroke-dasharray="5 5"';
const rust = '#d19573',
  ember = '#513121';
const decimal = (value) => t(String(value).replace('.', ','), String(value)).replace('-', '−');
const sigmoid = (a) => 1 / (1 + Math.exp(-a));
const lamp = (x, y, on, r = 13) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? bronze : ink}" stroke="${on ? amber : dim}" stroke-width="2"/>`;
const arrow = (a, b, c = copper, w = 2) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  return (
    line([a, b], c, w) +
    line(
      [
        [b[0] - 9 * u[0] - 5 * u[1], b[1] - 9 * u[1] + 5 * u[0]],
        b,
        [b[0] - 9 * u[0] + 5 * u[1], b[1] - 9 * u[1] - 5 * u[0]],
      ],
      c,
      w,
    )
  );
};

// Pesi scelti a mano per riconoscere una striscia simmetrica.
function mirror() {
  const w = [4, 2, 1, -1, -2, -4],
    X = (i) => 116 + 66 * i + (i > 2 ? 20 : 0);
  const strip = (s, y) => {
    const sum = [...s].reduce((a, c, i) => a + w[i] * c, 0);
    return (
      [...s]
        .map(
          (c, i) => lamp(X(i), y, c === '1') + label(X(i), y + 6, c, c === '1' ? amber : dim, 17),
        )
        .join('') +
      link(502, 548, y) +
      label(602, y + 7, decimal((sum > 0 ? '+' : '') + sum), sum ? rust : ice, 24)
    );
  };
  return (
    w
      .map(
        (v, i) =>
          rect(X(i) - 23, 24, 46, 34, v > 0 ? sea : bronze, v > 0 ? ice : amber) +
          label(X(i), 47, (v > 0 ? '+' : '−') + Math.abs(v), v > 0 ? ice : amber, 19),
      )
      .join('') +
    line(
      [
        [301, 16],
        [301, 232],
      ],
      dim,
      1.3,
      dash,
    ) +
    strip('101101', 96) +
    strip('110011', 146) +
    strip('110010', 196)
  );
}

function stage(x, y, name, value, on = true) {
  return (
    rect(x - 52, y - 39, 104, 78, on ? sea : bronze, on ? ice : amber) +
    label(x, y - 6, name, on ? ice : amber, 23) +
    label(x, y + 24, value, paper, 20)
  );
}
const x0 = 0.8,
  h0 = sigmoid(x0),
  q0 = sigmoid(-h0),
  delta = (q0 - 1) / Math.LN2;
function cascade() {
  return (
    stage(120, 124, 'x', decimal(x0), false) +
    stage(360, 124, 'h', decimal(h0.toFixed(4))) +
    stage(600, 124, 'q', decimal(q0.toFixed(4))) +
    link(180, 298, 124) +
    link(420, 538, 124) +
    label(239, 105, 'w = 1', amber, 21) +
    label(479, 105, 'v = −1', amber, 21) +
    label(120, 194, t('Fotocellula', 'Photocell'), dim, 19) +
    label(360, 194, t('Primo stadio', 'First stage'), dim, 19) +
    label(600, 194, t('Secondo stadio', 'Second stage'), dim, 19)
  );
}

// Fattori incontrati risalendo dalla perdita ai pesi.
function backwards() {
  const v = -1,
    slope = h0 * (1 - h0);
  const box = (x, name, value) =>
    rect(x - 53, 62, 106, 66, ember, rust) +
    label(x, 88, name, rust, 20) +
    label(x, 115, decimal(value), paper, 18);
  const dw = delta * v * slope * x0,
    dv = delta * h0;
  return (
    box(610, 'δ', delta.toFixed(4)) +
    box(440, '· v', '-1') +
    box(270, '· h(1 − h)', slope.toFixed(4)) +
    box(100, '· x', x0) +
    arrow([555, 95], [496, 95], rust) +
    arrow([385, 95], [326, 95], rust) +
    arrow([215, 95], [156, 95], rust) +
    arrow([610, 130], [610, 176], ice) +
    arrow([100, 130], [100, 176], ice) +
    label(610, 201, '∂L/∂v', ice, 20) +
    label(610, 227, decimal(dv.toFixed(4)), ice, 20) +
    label(100, 201, '∂L/∂w', ice, 20) +
    label(100, 227, decimal(dw.toFixed(4)), ice, 20) +
    label(524, 158, '· h', paper, 20) +
    arrow([544, 152], [596, 152], dim, 1.4)
  );
}

// Curve di uguale perdita e trenta correzioni sulla medesima mattina.
function slopes() {
  const X = (w) => 110 + ((w + 0.2) * 470) / 2.6,
    Y = (v) => 194 - ((v + 1.4) * 170) / 5.6;
  let w = 1,
    v = -1;
  const path = [[w, v]];
  for (let i = 0; i < 30; i++) {
    const h = sigmoid(w * x0),
      e = (sigmoid(v * h) - 1) / Math.LN2,
      dw = e * v * h * (1 - h) * x0;
    v -= 0.8 * e * h;
    w -= 0.8 * dw;
    path.push([w, v]);
  }
  const curves = [1.5, 1, 0.5, 0.2, 0.1].map((l) => {
    const z = Math.log(2 ** -l / (1 - 2 ** -l));
    const p = Array.from({ length: 80 }, (_, i) => {
      const a = -0.2 + (i * 2.6) / 79;
      return [a, z / sigmoid(a * x0)];
    }).filter(([, b]) => b > -1.4 && b < 4.2);
    const [a, b] = p.at(-1);
    return (
      line(
        p.map(([c, e]) => [X(c), Y(e)]),
        '#5c4a28',
        1.5,
      ) + label(X(a) + 31, Y(b) + 6, decimal(l), dim, 17)
    );
  });
  return (
    curves.join('') +
    line(
      [
        [X(-0.2), 22],
        [X(-0.2), Y(-1.4)],
        [X(2.4), Y(-1.4)],
      ],
      dim,
      1.4,
    ) +
    [0, 1, 2].map((a) => label(X(a), 218, a, paper, 17)).join('') +
    [-1, 0, 1, 2, 3, 4].map((a) => label(86, Y(a) + 6, decimal(a), paper, 17)).join('') +
    line(
      path.map(([a, b]) => [X(a), Y(b)]),
      ice,
      1.8,
    ) +
    path.map(([a, b], i) => node(X(a), Y(b), i > 0, i ? 3.6 : 7)).join('') +
    label(X(2.4) + 22, 218, 'w', amber, 20) +
    label(52, 35, 'v', amber, 20) +
    label(664, 35, 'bit', dim, 17)
  );
}

// Apparecchio con termine costante, corretto a coppie di mattina e notte.
function dark() {
  const X = (x) => 104 + 480 * x,
    Y = (p) => 200 - 170 * p;
  let w = 1,
    v = -1,
    c = 0;
  for (let i = 0; i < 200; i++)
    for (const [x, target] of [
      [0.8, 1],
      [0.1, 0],
    ]) {
      const h = sigmoid(w * x),
        e = (sigmoid(v * h + c) - target) / Math.LN2,
        dw = e * v * h * (1 - h) * x;
      v -= 0.8 * e * h;
      c -= 0.8 * e;
      w -= 0.8 * dw;
    }
  const h = (x) => sigmoid(w * x),
    q = (x) => sigmoid(v * h(x) + c),
    curve = (f, color) =>
      line(
        Array.from({ length: 81 }, (_, i) => [X(i / 80), Y(f(i / 80))]),
        color,
        2.6,
      );
  return (
    line(
      [
        [X(0), 22],
        [X(0), Y(0)],
        [X(1.05), Y(0)],
      ],
      dim,
      1.4,
    ) +
    line(
      [
        [X(0), Y(0.5)],
        [X(1), Y(0.5)],
      ],
      '#5c4a28',
      1.2,
      dash,
    ) +
    [0, 0.5, 1].map((p) => label(68, Y(p) + 6, 100 * p + '%', paper, 17)).join('') +
    [0, 0.2, 0.4, 0.6, 0.8, 1].map((x) => label(X(x), 224, decimal(x), paper, 17)).join('') +
    curve(h, amber) +
    curve(q, ice) +
    node(X(0.8), Y(q(0.8)), true, 7) +
    node(X(0.1), Y(q(0.1)), true, 7) +
    node(X(0.8), Y(h(0.8)), false, 6) +
    node(X(0.1), Y(h(0.1)), false, 6) +
    label(X(1) + 26, Y(q(1)) + 7, 'q', ice, 21) +
    label(X(1) + 26, Y(h(1)) - 3, 'h', amber, 21) +
    label(660, 224, t('Luce', 'Light'), dim, 17)
  );
}

// Una prova delle duecento. Generatore, tasso e inerzia sono quelli dichiarati nel testo.
export function symmetry(seed, limit = 20000) {
  let state = seed * 13007;
  const start = () => {
    state = (state * 16807) % 2147483647;
    return -0.3 + (0.6 * state) / 2147483647;
  };
  const w = [0, 1].map(() => Array.from({ length: 7 }, start)),
    o = Array.from({ length: 3 }, start),
    dw = w.map((r) => r.map(() => 0)),
    d = [0, 0, 0];
  for (let sweep = 0; sweep < limit; sweep++) {
    const g = w.map((r) => r.map(() => 0)),
      go = [0, 0, 0];
    let solved = true;
    for (let p = 0; p < 64; p++) {
      const x = [...Array.from({ length: 6 }, (_, j) => (p >> j) & 1), 1],
        y = Number(x[0] === x[5] && x[1] === x[4] && x[2] === x[3]);
      const h = w.map((r) => sigmoid(r.reduce((s, a, j) => s + a * x[j], 0))),
        q = sigmoid(o[2] + o[0] * h[0] + o[1] * h[1]),
        e = (q - y) * q * (1 - q);
      if (q > 0.5 !== Boolean(y)) solved = false;
      go[2] += e;
      for (const i of [0, 1]) {
        go[i] += e * h[i];
        const f = e * o[i] * h[i] * (1 - h[i]);
        for (let j = 0; j < 7; j++) g[i][j] += f * x[j];
      }
    }
    if (solved) return { sweep, w, o };
    for (let i = 0; i < 3; i++) {
      d[i] = -0.1 * go[i] + 0.9 * d[i];
      o[i] += d[i];
    }
    for (const i of [0, 1])
      for (let j = 0; j < 7; j++) {
        dw[i][j] = -0.1 * g[i][j] + 0.9 * dw[i][j];
        w[i][j] += dw[i][j];
      }
  }
}
function learned() {
  const { w } = symmetry(2);
  const panel = (left, r, name) => {
    const X = (i) => left + 46 * i,
      Y = (v) => 122 - 14 * v;
    return (
      line(
        [
          [left - 26, Y(0)],
          [left + 256, Y(0)],
        ],
        dim,
        1.3,
      ) +
      r
        .slice(0, 6)
        .map((v, i) => {
          const c = v > 0 ? ice : amber;
          return (
            rect(
              X(i) - 15,
              Math.min(Y(0), Y(v)),
              30,
              Math.abs(Y(v) - Y(0)),
              v > 0 ? sea : bronze,
              c,
            ) + label(X(i), v > 0 ? Y(v) - 9 : Y(v) + 21, decimal(v.toFixed(1)), c, 17)
          );
        })
        .join('') +
      line(
        [
          [left + 115, 24],
          [left + 115, 216],
        ],
        dim,
        1.2,
        dash,
      ) +
      label(left + 115, 236, name, paper, 18)
    );
  };
  return (
    panel(86, w[0], t('Prima unità', 'First unit')) +
    panel(412, w[1], t('Seconda unità', 'Second unit'))
  );
}

const strips = ['010101010101', '000000111111', '001101100011'];
const tally = (s) => {
  const c = [
    [1, 1],
    [1, 1],
  ];
  for (let i = 1; i < s.length; i++) c[s[i - 1]][s[i]]++;
  return c.map(([a, b]) => a / (a + b));
};
function compose(source, seed = 1) {
  const zero = tally(source);
  let state = seed * 13007,
    out = '0';
  const draws = [];
  while (out.length < 12) {
    state = (state * 16807) % 2147483647;
    const u = state / 2147483647;
    draws.push(u);
    out += u < zero[out.at(-1)] ? '0' : '1';
  }
  return { out, draws };
}
function wheel() {
  const zero = tally(strips[0]),
    { out, draws } = compose(strips[0]),
    X = (u) => 150 + 480 * u;
  return repeat(4, (i) => {
    const y = 28 + 52 * i,
      last = out[i],
      p = zero[last],
      u = draws[i];
    return (
      lamp(62, y + 13, last === '1') +
      label(62, y + 19, last, last === '1' ? amber : dim, 17) +
      link(84, 134, y + 13) +
      rect(X(0), y, 480 * p, 26, ink, dim) +
      rect(X(p), y, 480 * (1 - p), 26, bronze, amber) +
      (480 * p > 30 ? label(X(p / 2), y + 19, 0, dim, 17) : '') +
      (480 * (1 - p) > 30 ? label(X((1 + p) / 2), y + 19, 1, amber, 17) : '') +
      line(
        [
          [X(u), y - 7],
          [X(u), y + 33],
        ],
        ice,
        2.6,
      ) +
      label(X(u) + (u > 0.8 ? -34 : 36), y + 46, decimal(u.toFixed(4)), ice, 16) +
      label(666, y + 20, out[i + 1], ice, 22)
    );
  });
}
function practice() {
  const names = ['Nereide-7', 'Helion-9', 'Vesper-3'];
  return strips
    .map((s, j) => {
      const y = 38 + 74 * j;
      return (
        label(72, y + 21, names[j], paper, 18) +
        [s, compose(s).out]
          .map((r, k) =>
            [...r].map((c, i) => lamp(160 + 40 * i, y + 30 * k, c === '1', k ? 9 : 11)).join(''),
          )
          .join('') +
        label(660, y + 6, t('vera', 'real'), dim, 17) +
        label(660, y + 36, t('nuova', 'new'), ice, 17)
      );
    })
    .join('');
}

// Probabilità delle quattro continuazioni di due cifre dopo uno zero.
function fork() {
  const branch = (a, b, text, up) =>
    line([a, b], copper, 1.8) +
    label((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (up ? -11 : 23), text, paper, 18);
  const leaf = (y, s, p, bits) =>
    label(520, y + 6, s, ice, 20) +
    label(584, y + 6, p, paper, 19) +
    label(664, y + 6, decimal(bits.toFixed(3)), amber, 18);
  const dot = (x, y, c) =>
    lamp(x, y, c === '1', 17) + label(x, y + 7, c, c === '1' ? amber : dim, 20);
  return (
    branch([110, 122], [278, 70], '1/8', true) +
    branch([110, 122], [278, 178], '7/8', false) +
    branch([310, 66], [452, 40], '1/8', true) +
    branch([310, 70], [452, 96], '7/8', false) +
    branch([310, 178], [452, 152], '6/7', true) +
    branch([310, 182], [452, 208], '1/7', false) +
    dot(94, 122, '0') +
    dot(294, 68, '0') +
    dot(294, 180, '1') +
    leaf(38, '00', '1/64', 6) +
    leaf(96, '01', '7/64', -Math.log2(7 / 64)) +
    leaf(150, '10', '3/4', -Math.log2(3 / 4)) +
    leaf(208, '11', '1/8', 3)
  );
}
// Righe della tabella e pesi della rete al crescere della memoria.
function contexts() {
  const X = (k) => 92 + 54 * k,
    Y = (n) => 200 - 17 * Math.log2(n);
  const tables = Array.from({ length: 10 }, (_, i) => [i + 1, 2 ** (i + 1)]),
    dials = tables.map(([k]) => [k, 2 * k + 5]);
  return (
    line(
      [
        [104, 18],
        [104, Y(1)],
        [650, Y(1)],
      ],
      dim,
      1.4,
    ) +
    [1, 4, 16, 64, 256, 1024]
      .map((n) => label(68, Y(n) + 6, n === 1024 ? t('1.024', '1,024') : n, paper, 17))
      .join('') +
    tables.map(([k]) => label(X(k), 224, k, paper, 17)).join('') +
    line(
      tables.map(([k, n]) => [X(k), Y(n)]),
      amber,
      1.8,
    ) +
    line(
      dials.map(([k, n]) => [X(k), Y(n)]),
      ice,
      1.8,
    ) +
    tables.map(([k, n]) => node(X(k), Y(n), false, 5)).join('') +
    dials.map(([k, n]) => node(X(k), Y(n), true, 5)).join('') +
    label(420, 60, t('Taccuini', 'Notebooks'), amber, 19) +
    label(520, 104, t('Manopole', 'Dials'), ice, 19) +
    label(668, 224, t('Cifre', 'Digits'), dim, 16)
  );
}

export const backward = {
  specchio: figure(
    t(
      'I pesi 4, 2, 1, −1, −2, −4 applicati a tre strisce di sei cifre. Le due simmetriche danno zero, la terza +4.',
      'The weights 4, 2, 1, −1, −2, −4 applied to three strips of six digits. The two symmetric ones give zero, the third +4.',
    ),
    t(
      'La somma calcolata dalla prima unità nascosta per tre strisce. Le prime due sono simmetriche e i contributi si annullano. Nella terza l’ultima cifra manca al confronto con la prima.',
      'The sum calculated by the first hidden unit for three strips. The first two are symmetric and the contributions cancel. In the third the last digit fails to match the first.',
    ),
    mirror,
  ),
  cascata: figure(
    t(
      'La luce 0,8 entra nel primo stadio, che dà 0,6900. Il secondo annuncia 0,3340.',
      'The light 0.8 enters the first stage, which gives 0.6900. The second announces 0.3340.',
    ),
    t(
      'L’apparecchio dell’officina nella mattina velata. Ogni stadio moltiplica ciò che riceve per il proprio peso e vi applica la sigmoide.',
      'The workshop’s device on the hazy morning. Each stage multiplies what it receives by its own weight and applies the sigmoid to it.',
    ),
    cascade,
  ),
  ritorno: figure(
    t(
      'Il segnale δ = −0,9608 dà −0,6629 per il secondo peso e, dopo altri tre fattori, 0,1644 per il primo.',
      'The signal δ = −0.9608 gives −0.6629 for the second weight and, after three more factors, 0.1644 for the first.',
    ),
    t(
      'Il percorso a ritroso, da destra a sinistra. Moltiplicando il segnale d’errore per h si ha la pendenza del secondo peso. Per il primo si raccolgono gli altri fattori lungo il cammino.',
      'The path backwards, from right to left. Multiplying the error signal by h gives the slope of the second weight. For the first, the other factors are gathered along the way.',
    ),
    backwards,
  ),
  versante: figure(
    t(
      'Il cammino dei due pesi in trenta correzioni, da (1, −1) a circa (2,04, 3,68), attraverso curve di perdita decrescente.',
      'The path of the two weights over thirty corrections, from (1, −1) to about (2.04, 3.68), across curves of decreasing loss.',
    ),
    t(
      'Trenta correzioni sulla stessa mattina. Le linee scure uniscono le coppie di pesi con uguale perdita, indicata in bit. Il primo peso torna a crescere quando il secondo diventa positivo.',
      'Thirty corrections on the same morning. The dark lines join pairs of weights with equal loss, given in bits. The first weight starts to grow again when the second becomes positive.',
    ),
    slopes,
  ),
  buio: figure(
    t(
      'Al crescere della luce il valore intermedio scende da 0,5 quasi a zero e l’annuncio di giorno sale dal 2 al 93 per cento.',
      'As the light grows the intermediate value falls from 0.5 almost to zero and the announcement of day rises from 2 to 93 per cent.',
    ),
    t(
      'L’apparecchio con termine costante dopo duecento coppie di correzioni. La curva ambra è il valore intermedio, alto al buio. L’azzurra è l’annuncio di giorno. I segni corrispondono alla notte di luna e alla mattina.',
      'The device with a constant term after two hundred pairs of corrections. The amber curve is the intermediate value, high in the dark. The blue one is the announcement of day. The marks correspond to the moonlit night and to the morning.',
    ),
    dark,
  ),
  pesi: figure(
    t(
      'I sei pesi di due unità nascoste, opposti ai due lati del centro e opposti fra le due unità.',
      'The six weights of two hidden units, opposite on the two sides of the centre and opposite between the two units.',
    ),
    t(
      'I pesi trovati in una delle prove riuscite. Le grandezze quasi raddoppiano da una coppia all’altra. L’ordine delle coppie cambia da prova a prova.',
      'The weights found in one of the successful trials. Their sizes almost double from one pair to the next. The order of the pairs changes from trial to trial.',
    ),
    learned,
  ),
  ruota: figure(
    t(
      'Quattro estrazioni, 0,1018, 0,9120, 0,1584 e 0,6623. Le cifre scritte sono 0, 1, 0 e 1.',
      'Four draws, 0.1018, 0.9120, 0.1584 and 0.6623. The digits written are 0, 1, 0 and 1.',
    ),
    t(
      'Le prime quattro cifre scritte dopo lo zero iniziale. La ruota è distesa in una barra, divisa secondo il taccuino della cifra precedente. Il segno azzurro è il punto in cui si ferma.',
      'The first four digits written after the initial zero. The wheel is laid out as a bar, divided according to the notebook of the preceding digit. The blue mark is the point where it stops.',
    ),
    wheel,
  ),
  esercizi: figure(
    t(
      'Le tre strisce d’archivio e tre strisce composte dai rispettivi taccuini.',
      'The three archive strips and three strips composed by their notebooks.',
    ),
    t(
      'Per ogni stazione la striscia d’archivio e, più in piccolo, una composta con la stessa serie di estrazioni. Quella di Helion-9 conserva le serie lunghe. Quella di Vesper-3 resta mescolata.',
      'For each station the archive strip and, in smaller size, one composed with the same series of draws. That of Helion-9 keeps the long runs. That of Vesper-3 stays shuffled.',
    ),
    practice,
  ),
  bivio: figure(
    t(
      'Le quattro continuazioni di due cifre dopo uno zero, con probabilità 1/64, 7/64, 3/4 e 1/8.',
      'The four continuations of two digits after a zero, with probabilities 1/64, 7/64, 3/4 and 1/8.',
    ),
    t(
      'Le continuazioni di due cifre dopo uno zero, secondo i taccuini di Nereide-7. A destra la probabilità di ciascuna e il suo costo in bit. Le quattro probabilità sommano a uno.',
      'The continuations of two digits after a zero, according to the notebooks of Nereide-7. On the right, the probability of each and its cost in bits. The four probabilities add up to one.',
    ),
    fork,
  ),
  contesti: figure(
    t(
      'Con dieci cifre di memoria i taccuini sono 1.024 e le manopole di una piccola rete 25.',
      'With ten digits of memory there are 1,024 notebooks, and a small network has 25 dials.',
    ),
    t(
      'I taccuini necessari al crescere della memoria e le manopole di una rete con due stadi nascosti. La scala verticale raddoppia a ogni tratto uguale. Fino a tre cifre la tabella è la più piccola.',
      'The notebooks required as memory grows, and the dials of a network with two hidden stages. The vertical scale doubles over equal stretches. Up to three digits the table is the smaller of the two.',
    ),
    contexts,
  ),
};
