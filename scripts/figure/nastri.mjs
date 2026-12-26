// Figure del quaderno sulla selezione.
import { evolve, acquired, entropy } from '../../assets/atlante/popolazione.js';
import {
  ice,
  amber,
  paper,
  dim,
  t,
  line,
  rect,
  label,
  node,
  figure,
  dash,
  rust,
  faint,
  decimal,
  thousands,
  axes,
  curve,
} from './tratti.mjs';

const series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const eta = Math.sqrt(2 / (Math.PI + 2));
const memory = new Map();
// Le popolazioni più grandi servono a più figure e sono calcolate una volta sola.
export function run(key, options) {
  if (!memory.has(key)) memory.set(key, evolve(options));
  return memory.get(key);
}
export const crossed = () => run('incrocio', { cross: true, generations: 90 });
export const copied = (flips) => run('copie' + flips, { flips, generations: 1500, every: 25 });

function tapes() {
  const log = run('piccola', { size: 64, length: 64, cross: true, generations: 24 });
  return [0, 6, 12, 18]
    .map((k, i) => {
      const x = 34 + 168 * i,
        { tapes: words, mean } = log[k];
      return (
        series(12, (r) =>
          series(24, (c) =>
            (words[r * 2 + (c >> 5)] >>> c) & 1
              ? rect(x + 6.2 * c, 30 + 13.5 * r, 5.2, 11.5, '#6fb5bf', '#6fb5bf')
              : rect(x + 6.2 * c, 30 + 13.5 * r, 5.2, 11.5, '#1b1a15', '#3b3223'),
          ).join(''),
        ).join('') +
        label(
          x + 74,
          216,
          k ? k + t(' generazioni', ' generations') : t('Partenza', 'Start'),
          i === 3 ? ice : paper,
          16,
        ) +
        label(x + 74, 238, decimal(mean.toFixed(1)) + t(' su 64', ' of 64'), dim, 15)
      );
    })
    .join('');
}
function three() {
  const log = crossed(),
    X = (k) => 110 + 5.1 * k,
    Y = (v) => 200 - 170 * v;
  const wave = (f, c) =>
    curve(
      log.map((o) => [X(o.t), Y(f(o))]),
      c,
    );
  return (
    axes(110, 200, 470, 186) +
    wave((o) => o.mean / 1000, paper) +
    wave((o) => Math.max(0, o.bits / 1000), ice) +
    wave((o) => o.entropy / 1000, amber) +
    label(646, Y(1) + 6, t('Merito', 'Fitness'), paper, 17) +
    label(646, Y(0.82), t('Bit acquisiti', 'Bits acquired'), ice, 17) +
    label(646, Y(0.04), t('Varietà', 'Variety'), amber, 17) +
    [0, 20, 40, 60, 80].map((k) => label(X(k), 226, k, paper, 16)).join('') +
    [0, 500, 1000].map((v) => label(76, Y(v / 1000) + 6, thousands(v), paper, 15)).join('')
  );
}
function copies() {
  const X = (k) => 110 + 0.31 * k,
    Y = (F) => 200 - 0.34 * (F - 480);
  return (
    axes(110, 200, 478, 184) +
    line(
      [
        [110, Y(1000)],
        [585, Y(1000)],
      ],
      faint,
      1.6,
      dash,
    ) +
    [
      [0.25, ice],
      [1, paper],
      [6, amber],
    ]
      .map(([m, c]) =>
        curve(
          copied(m).map((o) => [X(o.t), Y(o.mean)]),
          c,
        ),
      )
      .join('') +
    label(650, Y(1000) - 1, '1/4', ice, 18) +
    label(650, Y(955) + 12, '1', paper, 18) +
    label(650, Y(copied(6).at(-1).mean) + 6, '6', amber, 18) +
    label(650, 172, t('Errori', 'Errors'), dim, 15) +
    label(650, 190, t('per nastro', 'per tape'), dim, 15) +
    [0, 500, 1000, 1500].map((k) => label(X(k), 226, thousands(k), paper, 16)).join('') +
    [500, 750, 1000].map((v) => label(76, Y(v) + 6, thousands(v), paper, 15)).join('')
  );
}
// Posizioni guadagnate per generazione con mG errori per nastro e un vantaggio δf già raggiunto.
export const pace = (errors, lead) => Math.sqrt(errors) - 2 * errors * lead;
function gait() {
  const X = (m) => 110 + 47 * m,
    Y = (v) => 150 - 95 * v;
  return (
    axes(110, 214, 470, 196) +
    line(
      [
        [110, Y(0)],
        [580, Y(0)],
      ],
      faint,
      1.6,
      dash,
    ) +
    [
      [0.1, ice],
      [0.2, paper],
      [0.3, amber],
    ]
      .map(
        ([d, c]) =>
          curve(
            series(201, (i) => [X(i / 20), Y(pace(i / 20, d))]).filter(([, y]) => y < 212),
            c,
          ) + node(X(1 / (16 * d * d)), Y(1 / (8 * d)), c === ice, 6),
      )
      .join('') +
    label(650, 52, '60%', ice, 18) +
    label(650, 88, '70%', paper, 18) +
    label(650, 124, '80%', amber, 18) +
    [0, 2, 4, 6, 8, 10].map((m) => label(X(m), 238, m, paper, 16)).join('') +
    [0, 0.5, 1].map((v) => label(78, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
export const balance = (f) => 0.5 + 0.5 / Math.sqrt(f);
export const settled = (f) => {
  const log = run('fermo' + f, {
    size: 200,
    length: 200,
    flips: f,
    generations: 900,
    every: 20,
    start: Math.min(0.99, balance(f)),
    seed: 7,
  });
  const last = log.slice(-25);
  return last.reduce((s, o) => s + o.mean, 0) / last.length / 200;
};
export const loads = [1.5, 2, 3, 4, 6, 9];
function limit() {
  const X = (f) => 110 + 48 * f,
    Y = (v) => 204 - 330 * (v - 0.45);
  return (
    axes(110, 204, 470, 186) +
    line(
      [
        [X(0), Y(0.5)],
        [X(9.6), Y(0.5)],
      ],
      faint,
      1.6,
      dash,
    ) +
    curve([[X(0), Y(1)], ...series(87, (i) => [X(1 + i / 10), Y(balance(1 + i / 10))])], amber) +
    loads.map((f) => node(X(f), Y(settled(f)), true, 6)).join('') +
    label(650, 60, t('Previsto', 'Predicted'), amber, 17) +
    label(650, 92, t('Simulato', 'Simulated'), ice, 17) +
    label(650, Y(0.5) + 6, t('A caso', 'By chance'), dim, 16) +
    [0, 1, 3, 6, 9].map((f) => label(X(f), 230, f, paper, 16)).join('') +
    [0.5, 0.75, 1].map((v) => label(76, Y(v) + 6, 100 * v + '%', paper, 16)).join('')
  );
}
const bell = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));
// Figli di nastri con 600 posizioni giuste su mille. Errore di copia con un cambiamento per nastro, oppure incrocio.
export const broods = {
  copy: { mean: 600 - 0.2, sd: 1 },
  cross: { mean: 600, sd: Math.sqrt((1000 * 0.6 * 0.4) / 2) },
};
function children() {
  const X = (F) => 340 + 7.4 * (F - 600),
    Y = (v) => 200 - 420 * v;
  const wave = ({ mean, sd }, c, extra = 1) =>
    curve(
      series(161, (i) => {
        const F = 560 + i / 2;
        return [X(F), Y(extra * bell(F, mean, sd))];
      }),
      c,
    );
  return (
    line(
      [
        [40, 200],
        [640, 200],
      ],
      dim,
      1.4,
    ) +
    wave(broods.copy, amber) +
    wave(broods.cross, ice) +
    line(
      [
        [X(600), 200],
        [X(600), 30],
      ],
      faint,
      1.4,
      dash,
    ) +
    label(470, 60, t('Copia con un errore', 'Copy with one error'), amber, 17) +
    label(540, 172, t('Incrocio', 'Crossing'), ice, 17) +
    [570, 585, 600, 615, 630].map((F) => label(X(F), 226, F, paper, 16)).join('')
  );
}
export const sizes = [100, 400, 1000, 2500];
export const finish = (G) =>
  run('lungo' + G, {
    length: G,
    cross: true,
    generations: Math.ceil(3.2 * Math.sqrt(G)),
    every: 1,
  }).find((o) => o.mean === G)?.t;
function roots() {
  const X = (G) => 120 + 235 * (Math.log10(G) - 1.85),
    Y = (k) => 204 - 48 * (Math.log10(k) - 1);
  const gs = [80, 4000];
  return (
    axes(120, 204, 440, 184) +
    curve(
      gs.map((G) => [X(G), Y((Math.PI / 2 / eta) * Math.sqrt(G))]),
      ice,
    ) +
    curve(
      gs.map((G) => [X(G), Y(2 * G)]),
      amber,
    ) +
    sizes
      .map(
        (G) =>
          node(X(G), Y(finish(G)), true, 7) +
          label(X(G) + 6, Y(finish(G)) + (G === 100 ? -16 : 26), finish(G), ice, 16),
      )
      .join('') +
    label(630, Y(2 * 4000) + 8, t('Copie', 'Copies'), amber, 17) +
    label(630, Y(2.52 * Math.sqrt(4000)) + 6, t('Incrocio', 'Crossing'), ice, 17) +
    sizes.map((G) => label(X(G), 230, thousands(G), paper, 16)).join('') +
    [10, 100, 1000, 10000].map((k) => label(76, Y(k) + 6, thousands(k), paper, 15)).join('')
  );
}
export const unlikely = (f) => 1 - entropy(f);
function bill() {
  const X = (f) => 110 + 920 * (f - 0.5),
    Y = (v) => 200 - 172 * v,
    fs = series(51, (i) => 0.5 + i / 100);
  return (
    axes(110, 200, 478, 186) +
    curve(
      fs.map((f) => [X(f), Y(2 * f - 1)]),
      faint,
      1.8,
      dash,
    ) +
    curve(
      fs.map((f) => [X(f), Y(acquired(f, 1))]),
      ice,
    ) +
    curve(
      fs.map((f) => [X(f), Y(unlikely(f))]),
      amber,
    ) +
    node(X(0.6), Y(acquired(0.6, 1)), true, 6) +
    node(X(0.6), Y(unlikely(0.6)), false, 6) +
    label(X(0.6) - 38, Y(acquired(0.6, 1)) - 8, decimal(acquired(0.6, 1).toFixed(3)), ice, 16) +
    label(X(0.6) + 40, Y(unlikely(0.6)) - 14, decimal(unlikely(0.6).toFixed(3)), amber, 16) +
    label(648, 60, t('Selezione', 'Selection'), ice, 16) +
    label(648, 80, t('risparmiata', 'saved'), ice, 16) +
    label(648, 126, t('Rarità', 'Rarity'), amber, 16) +
    [0.5, 0.6, 0.7, 0.8, 0.9, 1].map((f) => label(X(f), 226, 100 * f + '%', paper, 15)).join('') +
    [0, 0.5, 1].map((v) => label(78, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
export const flocks = [16, 64, 256];
export const idle = (N) =>
  run('caso' + N, { size: N, length: 256, merit: false, generations: 240, every: 6, seed: 5 });
function lots() {
  const X = (k) => 110 + 1.95 * k,
    Y = (v) => 200 - 170 * v;
  return (
    axes(110, 200, 478, 186) +
    flocks
      .map((N, i) =>
        curve(
          idle(N).map((o) => [X(o.t), Y(o.entropy / 256)]),
          [amber, paper, ice][i],
        ),
      )
      .join('') +
    flocks
      .map((N, i) =>
        label(650, Y(idle(N).at(-1).entropy / 256) + (i ? 6 : 2), N, [amber, paper, ice][i], 18),
      )
      .join('') +
    label(650, 40, t('Nastri', 'Tapes'), dim, 16) +
    [0, 80, 160, 240].map((k) => label(X(k), 226, k, paper, 16)).join('') +
    [0, 0.5, 1].map((v) => label(78, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
// Blocchi di quattro posizioni. Quattro uni valgono quattro, altrimenti conviene avere zeri.
export const lure = [3, 2, 1, 0, 4];
const count4 = (v) => (v & 1) + ((v >> 1) & 1) + ((v >> 2) & 1) + ((v >> 3) & 1);
const snare = (words, o, W) => {
  let f = 0;
  for (let w = 0; w < W; w++)
    for (let b = 0; b < 32; b += 4) f += lure[count4((words[o + w] >>> b) & 15)];
  return f;
};
export function caught(seed = 11) {
  const log = run('inganno' + seed, {
    size: 200,
    length: 64,
    cross: true,
    merit: snare,
    generations: 80,
    flips: 0.25,
    every: 80,
    seed,
  });
  const words = log.at(-1).tapes,
    found = [0, 0, 0];
  for (const w of words)
    for (let b = 0; b < 32; b += 4) {
      const n = count4((w >>> b) & 15);
      found[n === 4 ? 0 : n === 0 ? 1 : 2]++;
    }
  return found.map((n) => n / (words.length * 8));
}
function trap() {
  const X = (n) => 130 + 92 * n,
    Y = (v) => 196 - 38 * v;
  return (
    line(
      [
        [90, 196],
        [545, 196],
      ],
      dim,
      1.4,
    ) +
    lure
      .map(
        (v, n) =>
          (v
            ? rect(
                X(n) - 22,
                Y(v),
                44,
                196 - Y(v),
                n === 4 ? '#214047' : '#563f21',
                n === 4 ? ice : amber,
              )
            : '') +
          label(X(n), Y(v) - 10, v, n === 4 ? ice : amber, 18) +
          label(X(n), 222, n, paper, 17),
      )
      .join('') +
    [3, 2, 1]
      .map(
        (n) =>
          line(
            [
              [X(n) - 28, 178],
              [X(n) - 62, 178],
              [X(n) - 54, 172],
            ],
            paper,
            1.8,
          ) +
          line(
            [
              [X(n) - 62, 178],
              [X(n) - 54, 184],
            ],
            paper,
            1.8,
          ),
      )
      .join('') +
    label(636, 70, t('La cima', 'The peak'), ice, 17) +
    label(636, 100, t('Il pendio', 'The slope'), amber, 17) +
    label(636, 222, t('Uni nel blocco', 'Ones in block'), dim, 15)
  );
}

export const reels = {
  nastri: figure(
    t(
      'Dodici nastri della popolazione alla partenza e dopo 6, 12 e 18 generazioni. Le posizioni giuste aumentano fino a coprirli quasi del tutto.',
      'Twelve tapes of the population at the start and after 6, 12 and 18 generations. The right positions increase until they almost cover them.',
    ),
    t(
      'Una parte di una popolazione di 64 nastri con 64 posizioni, che si incrociano e vengono selezionati. In azzurro le posizioni giuste. Le colonne si riempiono per intero, perché la posizione buona si diffonde a tutti.',
      'A part of a population of 64 tapes with 64 positions, which cross and are selected. In blue the right positions. The columns fill completely, since the good position spreads to all.',
    ),
    tapes,
  ),
  tretracce: figure(
    t(
      'Il merito medio sale da 500 a 1000 in circa ottanta generazioni, i bit acquisiti da zero a mille, la varietà scende da mille a zero.',
      'The mean fitness rises from 500 to 1000 in about eighty generations, the bits acquired from zero to a thousand, the variety falls from a thousand to zero.',
    ),
    t(
      'Mille nastri di mille posizioni che si incrociano. Il merito medio percorre cinquecento posizioni, i bit acquisiti mille. La varietà è l’entropia sommata sulle posizioni, e si consuma man mano che la popolazione si accorda.',
      'A thousand tapes of a thousand positions that cross. The mean fitness covers five hundred positions, the bits acquired a thousand. The variety is the entropy added over the positions, and is used up as the population comes to agree.',
    ),
    three,
  ),
  copiature: figure(
    t(
      'Senza incrocio il merito sale lentamente. Con sei errori per nastro si ferma attorno a 720.',
      'Without crossing the fitness rises slowly. With six errors per tape it stops around 720.',
    ),
    t(
      'Il merito medio di mille nastri che si copiano da soli, secondo il numero medio di errori per copia. Pochi errori rendono lenta la salita, molti la arrestano prima della cima.',
      'The mean fitness of a thousand tapes that copy themselves, by the mean number of errors per copy. Few errors make the climb slow, many stop it before the top.',
    ),
    copies,
  ),
  andatura: figure(
    t(
      'Le posizioni guadagnate per generazione crescono con gli errori fino a un massimo e poi diventano negative.',
      'The positions gained per generation grow with the errors up to a maximum and then become negative.',
    ),
    t(
      'Le posizioni guadagnate a ogni generazione secondo il numero medio di errori per nastro, quando il 60, il 70 o l’80% è già giusto. I punti sono i massimi. Più la popolazione è avanti, meno errori le convengono.',
      'The positions gained at every generation by the mean number of errors per tape, when 60, 70 or 80% is already right. The dots are the maxima. The further ahead the population is, the fewer errors suit it.',
    ),
    gait,
  ),
  pareggio: figure(
    t(
      'La quota di posizioni giuste alla quale la popolazione si ferma diminuisce con gli errori per nastro, da 100% a circa 67% con nove errori.',
      'The share of right positions at which the population stops decreases with the errors per tape, from 100% to about 67% with nine errors.',
    ),
    t(
      'La quota di posizioni giuste alla quale selezione ed errori si pareggiano, senza incrocio. La curva è la formula di MacKay, i punti sono popolazioni di duecento nastri con duecento posizioni.',
      'The share of right positions at which selection and errors balance, without crossing. The curve is MacKay’s formula, the dots are populations of two hundred tapes with two hundred positions.',
    ),
    limit,
  ),
  figliolanza: figure(
    t(
      'I figli per copia restano vicini a 600. I figli per incrocio si distribuiscono fra 570 e 630.',
      'The children by copy stay close to 600. The children by crossing are spread between 570 and 630.',
    ),
    t(
      'Il merito dei figli di nastri con 600 posizioni giuste su mille. La copia con un errore li sposta di poco. L’incrocio li sparge su un intervallo undici volte più largo senza abbassarne la media.',
      'The fitness of the children of tapes with 600 right positions out of a thousand. The copy with one error shifts them little. Crossing spreads them over an interval eleven times wider without lowering their mean.',
    ),
    children,
  ),
  radici: figure(
    t(
      'Le generazioni necessarie crescono con la radice quadrata della lunghezza quando i nastri si incrociano, in proporzione alla lunghezza quando si copiano.',
      'The generations needed grow with the square root of the length when the tapes cross, in proportion to the length when they are copied.',
    ),
    t(
      'Le generazioni necessarie per arrivare a nastri tutti giusti, secondo la loro lunghezza. I punti sono popolazioni di mille nastri. Le due rette sono le stime di MacKay, 2,52√G e 2G. Le scale sono logaritmiche.',
      'The generations needed to reach tapes that are all right, by their length. The dots are populations of a thousand tapes. The two lines are MacKay’s estimates, 2.52√G and 2G. The scales are logarithmic.',
    ),
    roots,
  ),
  contabilita: figure(
    t(
      'Due misure dei bit per posizione secondo la quota di posizioni giuste. Coincidono a zero e a uno e differiscono in mezzo.',
      'Two measures of the bits per position by the share of right positions. They coincide at zero and at one and differ in between.',
    ),
    t(
      'I bit per posizione secondo la quota di posizioni giuste. In azzurro la selezione che non occorre più per estrarre il nastro perfetto, in ambra la rarità di un nastro così buono fra nastri a caso. Il tratteggio è il doppio del merito guadagnato.',
      'The bits per position by the share of right positions. In blue the selection no longer needed to draw the perfect tape, in amber the rarity of so good a tape among random ones. The dashes are twice the fitness gained.',
    ),
    bill,
  ),
  sorteggi: figure(
    t(
      'Senza selezione la varietà diminuisce comunque, tanto più in fretta quanto più piccola è la popolazione.',
      'Without selection the variety decreases all the same, the faster the smaller the population.',
    ),
    t(
      'La varietà per posizione, in bit, quando la metà che resta è presa a sorte. Sedici nastri diventano presto tutti uguali, e non hanno imparato nulla. In una popolazione grande la perdita è lenta.',
      'The variety per position, in bits, when the half that remains is taken by lot. Sixteen tapes soon become all alike, and have learned nothing. In a large population the loss is slow.',
    ),
    lots,
  ),
  inganno: figure(
    t(
      'Il merito di un blocco di quattro posizioni vale 3, 2, 1 e 0 per zero, uno, due e tre uni, e 4 per quattro uni.',
      'The fitness of a block of four positions is 3, 2, 1 and 0 for zero, one, two and three ones, and 4 for four ones.',
    ),
    t(
      'Un blocco di quattro posizioni che inganna. La cima si trova con quattro uni, e ogni altro nastro viene premiato quando ne perde uno. Le frecce indicano dove porta la selezione.',
      'A block of four positions that deceives. The peak lies at four ones, and every other tape is rewarded for losing one. The arrows show where selection leads.',
    ),
    trap,
  ),
};
