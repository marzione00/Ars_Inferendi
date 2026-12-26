// Figure del quaderno sulle scelte.
import { random } from '../../assets/percorso/decoder.js';
import { voyages } from '../../assets/atlante/modelli.js';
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
  axes,
  curve,
  cell,
  arrow,
} from './tratti.mjs';

const series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const logistic = (x) => 1 / (1 + Math.exp(-x));

function boxes() {
  const bead = (x, y, k) =>
    node(x, y, k === 0, 7) +
    (k === 2
      ? `<circle cx="${x}" cy="${y}" r="7" fill="#3a2a22" stroke="${rust}" stroke-width="1.8"/>`
      : '');
  const box = (x, y, counts, first) => {
    const all = counts.flatMap((n, k) => series(n, () => k)),
      n = all.length;
    return (
      rect(x, y, 236, 76, '#161511', dim) +
      all.map((k, i) => bead(x + 24 + 27 * (i % 8), y + 20 + 24 * Math.floor(i / 8), k)).join('') +
      label(
        x + 118,
        y + 98,
        decimal(((100 * counts[0]) / n).toFixed(1)) + '%',
        first ? dim : ice,
        17,
      )
    );
  };
  return (
    box(150, 18, [4, 4, 4], true) +
    box(456, 18, [7, 4, 4]) +
    box(150, 134, [1, 1, 1], true) +
    box(456, 134, [4, 1, 1]) +
    arrow(394, 56, 448, 56, dim, 2) +
    arrow(394, 172, 448, 172, dim, 2) +
    label(76, 50, t('Prima', 'First'), paper, 17) +
    label(76, 72, t('mossa', 'move'), paper, 17) +
    label(76, 166, t('Ultima', 'Last'), paper, 17) +
    label(76, 188, t('mossa', 'move'), paper, 17)
  );
}
// La macchina di scatole. Le posizioni uguali per simmetria usano la stessa scatola.
const rows = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const turns = (() => {
  const turn = [6, 3, 0, 7, 4, 1, 8, 5, 2],
    flip = [2, 1, 0, 5, 4, 3, 8, 7, 6],
    all = [];
  for (let k = 0, f = series(9, (i) => i); k < 4; k++, f = f.map((i) => turn[i]))
    all.push(
      f,
      f.map((i) => flip[i]),
    );
  return all;
})();
const known = new Map();
function drawer(board) {
  const name = board.join('');
  if (!known.has(name))
    known.set(
      name,
      turns
        .map((p) => [p.map((i) => board[i]).join(''), p])
        .reduce((a, b) => (b[0] < a[0] ? b : a)),
    );
  return known.get(name);
}
const winner = (b) =>
  rows.reduce((w, [x, y, z]) => w || (b[x] && b[x] === b[y] && b[x] === b[z] ? b[x] : 0), 0);
export function drawers() {
  const count = {};
  const go = (b, who) => {
    if (winner(b) || b.every(Boolean)) return;
    const free = b.flatMap((v, i) => (v ? [] : [i]));
    if (who === 1) (count[free.length] ??= new Set()).add(drawer(b)[0]);
    for (const i of free) {
      b[i] = who;
      go(b, 3 - who);
      b[i] = 0;
    }
  };
  go(new Array(9).fill(0), 1);
  return Object.fromEntries(Object.entries(count).map(([k, v]) => [k, v.size]));
}
export function matches(games, seed) {
  const rand = random(seed),
    store = new Map(),
    log = [];
  for (let g = 0; g < games; g++) {
    const b = new Array(9).fill(0),
      path = [];
    let result = null;
    for (let n = 0; result === null; n++) {
      const who = 1 + (n % 2),
        free = b.flatMap((v, i) => (v ? [] : [i]));
      let move;
      if (who === 1) {
        const [name, p] = drawer(b);
        if (!store.has(name)) {
          const beads = new Array(9).fill(0),
            seen = new Set();
          for (let i = 0; i < 9; i++) {
            if (name[i] !== '0') continue;
            const next = drawer([...name].map((c, j) => (i === j ? 1 : Number(c))))[0];
            if (!seen.has(next)) beads[i] = [4, 3, 2, 1, 1][n / 2];
            seen.add(next);
          }
          store.set(name, beads);
        }
        const beads = store.get(name),
          total = beads.reduce((x, y) => x + y);
        if (!total) {
          result = -1;
          break;
        }
        let u = rand() * total,
          i = 0;
        while (u >= beads[i]) u -= beads[i++];
        path.push([name, i]);
        move = p[i];
      } else {
        const ends = (v) =>
          free.filter((i) => {
            b[i] = v;
            const w = winner(b) === v;
            b[i] = 0;
            return w;
          });
        const win = ends(2),
          save = ends(1),
          list = win.length ? win : save.length ? save : free;
        move = list[Math.floor(rand() * list.length)];
      }
      b[move] = who;
      if (winner(b)) result = who === 1 ? 1 : -1;
      else if (b.every(Boolean)) result = 0;
    }
    for (const [name, i] of path) {
      const beads = store.get(name);
      beads[i] = Math.max(0, beads[i] + [-1, 1, 3][result + 1]);
    }
    log.push(result);
  }
  return { log, empty: store.get('000000000').every((v) => !v) };
}
let season;
export const seasons = () => (season ??= series(150, (s) => matches(400, s + 1)));
export const tally = (from, to) => {
  const all = seasons().flatMap(({ log }) => log.slice(from, to));
  return [1, 0, -1].map((r) => all.filter((v) => v === r).length / all.length);
};
function tournament() {
  const X = (g) => 110 + (460 * g) / 400,
    Y = (p) => 200 - 172 * p;
  const blocks = series(20, (i) => tally(20 * i, 20 * i + 20));
  const area = (low, high, c) =>
    '<path d="M' +
    [...low, ...high.toReversed()].map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L') +
    `Z" fill="${c}" opacity="0.32"/>`;
  const at = (f) => blocks.map((b, i) => [X(20 * i + 10), Y(f(b))]);
  const zero = at(() => 0),
    wins = at((b) => b[0]),
    safe = at((b) => b[0] + b[1]);
  return (
    area(zero, wins, ice) +
    area(wins, safe, amber) +
    curve(wins, ice) +
    curve(safe, amber) +
    axes(110, 200, 470, 184) +
    label(646, Y(0.15), t('Vinte', 'Won'), ice, 17) +
    label(646, Y(0.5), t('Pari', 'Drawn'), amber, 17) +
    label(646, Y(0.85), t('Perdute', 'Lost'), paper, 17) +
    [0, 100, 200, 300, 400].map((g) => label(X(g), 226, g, paper, 16)).join('') +
    [0, 0.5, 1].map((p) => label(76, Y(p) + 6, 100 * p + '%', paper, 16)).join('')
  );
}
function routes() {
  const dot = (x, y, s, on) =>
    `<circle cx="${x}" cy="${y}" r="25" fill="${on ? '#214047' : '#161511'}" stroke="${on ? ice : dim}" stroke-width="2"/>` +
    label(x, y + 6, s, on ? ice : paper, 18);
  return (
    dot(110, 122, 's', true) +
    arrow(138, 108, 296, 66, ice, 2.4) +
    arrow(138, 136, 296, 184, amber, 2.4) +
    dot(326, 60, 's′', true) +
    dot(326, 190, '', false) +
    arrow(354, 60, 520, 60, ice, 2.4) +
    label(212, 66, '+1', ice, 20) +
    label(212, 192, '+2', amber, 20) +
    label(436, 48, '+3', ice, 20) +
    dot(550, 60, '', false) +
    label(460, 108, '1 + 3γ', ice, 20) +
    label(460, 196, '2', amber, 20) +
    label(120, 172, t('Partenza', 'Departure'), dim, 15) +
    label(326, 236, t('Fine', 'End'), dim, 15) +
    label(550, 108, t('Fine', 'End'), dim, 15)
  );
}
export const now = (gamma, k) => gamma ** k;
function patience() {
  const X = (k) => 110 + 15.4 * k,
    Y = (v) => 200 - 170 * v;
  return (
    axes(110, 200, 480, 186) +
    [
      [0.5, amber],
      [0.9, ice],
      [0.99, paper],
    ]
      .map(([g, c]) =>
        curve(
          series(31, (k) => [X(k), Y(now(g, k))]),
          c,
        ),
      )
      .join('') +
    label(650, 62, 'γ = ' + decimal(0.99), paper, 17) +
    label(650, 94, 'γ = ' + decimal(0.9), ice, 17) +
    label(650, 126, 'γ = ' + decimal(0.5), amber, 17) +
    [0, 10, 20, 30].map((k) => label(X(k), 226, k, paper, 16)).join('') +
    [0, 0.5, 1].map((v) => label(78, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
function wake() {
  const log = voyages(40),
    X = (s, k) => 90 + 112 * s + 19 * k,
    Y = (v) => 196 - 160 * v;
  const shown = [1, 3, 5, 10, 40];
  return (
    series(
      5,
      (s) =>
        shown
          .map((n, k) =>
            rect(
              X(s, k),
              Y(log[n][s]),
              15,
              Math.max(1, 196 - Y(log[n][s])),
              k === 4 ? '#214047' : '#563f21',
              k === 4 ? ice : amber,
            ),
          )
          .join('') + label(X(s, 2) + 8, 222, s + 1, paper, 17),
    ).join('') +
    line(
      [
        [80, 196],
        [650, 196],
      ],
      dim,
      1.4,
    ) +
    label(X(4, 4) + 7, Y(1) - 8, '1', ice, 15) +
    label(X(0, 4) + 7, Y(log[40][0]) - 8, decimal(0.656), ice, 15) +
    [0, 0.5, 1].map((v) => label(54, Y(v) + 6, decimal(v), paper, 16)).join('')
  );
}
export function docks(rule, { runs = 2000, length = 200, seed = 1952, p = [0.4, 0.6] } = {}) {
  const rand = random(seed),
    best = new Array(length).fill(0);
  let gained = 0;
  for (let r = 0; r < runs; r++) {
    const q = [0, 0],
      n = [0, 0];
    for (let k = 0; k < length; k++) {
      let a;
      if (k < 2) a = k;
      else if (rule === 'limite') {
        const u = [0, 1].map((i) => q[i] + Math.sqrt(Math.log(k) / 2 / n[i]));
        a = Number(u[1] > u[0]);
      } else a = rand() < rule || q[0] === q[1] ? Number(rand() < 0.5) : Number(q[1] > q[0]);
      const x = Number(rand() < p[a]);
      n[a]++;
      q[a] += (x - q[a]) / n[a];
      gained += x / runs / length;
      best[k] += a / runs;
    }
  }
  return { best, gained };
}
let trials;
export const choices = () => (trials ??= [0, 0.1, 0.5, 'limite'].map((r) => docks(r)));
function attempts() {
  const X = (k) => 110 + 2.3 * k,
    Y = (v) => 200 - 300 * (v - 0.45);
  const smooth = (a) =>
    series(20, (i) => a.slice(Math.max(2, 10 * i), 10 * i + 10)).map(
      (s) => s.reduce((x, y) => x + y) / s.length,
    );
  return (
    axes(110, 200, 470, 184) +
    choices()
      .map(({ best }, i) =>
        curve(
          smooth(best).map((v, j) => [X(10 * j + 5), Y(v)]),
          [amber, ice, rust, paper][i],
        ),
      )
      .join('') +
    [
      [t('Limite superiore', 'Upper bound'), paper],
      [t('Una prova su dieci', 'One trial in ten'), ice],
      [t('Una su due', 'One in two'), rust],
      [t('Mai', 'Never'), amber],
    ]
      .map(([s, c], i) => label(646, 48 + 30 * i, s, c, 15))
      .join('') +
    [0, 50, 100, 150, 200].map((k) => label(X(k), 226, k, paper, 16)).join('') +
    [0.5, 0.75, 1].map((v) => label(76, Y(v) + 6, 100 * v + '%', paper, 16)).join('')
  );
}
// Due premi vicini, 11 e 10. Il riferimento toglie ciò che hanno in comune.
export function climbs(reference, count, { steps = 150, eta = 0.05, seed = 1992 } = {}) {
  const rand = random(seed);
  return series(count, () => {
    let theta = 0;
    const path = [0.5];
    for (let k = 0; k < steps; k++) {
      const p = logistic(theta),
        a = rand() < p;
      theta += eta * ((a ? 11 : 10) - reference) * (a ? 1 - p : -p);
      path.push(logistic(theta));
    }
    return path;
  });
}
function baseline() {
  return [0, 10.5]
    .map((r, i) => {
      const X = (k) => 74 + 330 * i + 1.72 * k,
        Y = (p) => 196 - 160 * p;
      return (
        axes(X(0), 196, 268, 172) +
        climbs(r, 16)
          .map((path) =>
            curve(
              path.map((p, k) => [X(k), Y(p)]),
              i ? ice : amber,
              1.3,
              'opacity="0.8"',
            ),
          )
          .join('') +
        [0, 50, 100, 150].map((k) => label(X(k), 218, k, paper, 15)).join('') +
        label(
          X(75),
          240,
          i
            ? t('Con il riferimento', 'With the reference')
            : t('Senza riferimento', 'Without a reference'),
          i ? ice : amber,
          16,
        ) +
        (i ? '' : [0, 0.5, 1].map((p) => label(44, Y(p) + 6, 100 * p + '%', paper, 14)).join(''))
      );
    })
    .join('');
}
// Valore atteso della maggiore fra n campane di larghezza uno.
export function largest(n) {
  const h = 0.01;
  let sum = 0,
    F = 0;
  for (let z = -8; z < 8; z += h) {
    const f = Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);
    const next = F + f * h;
    sum += z * (next ** n - F ** n);
    F = next;
  }
  return sum;
}
function optimism() {
  const X = (n) => 80 + 25 * n,
    Y = (v) => 200 - 84 * v;
  return (
    axes(90, 200, 520, 184) +
    series(20, (i) =>
      rect(
        X(i + 1) - 8,
        Y(Math.max(0, largest(i + 1))),
        16,
        Math.max(1, 200 - Y(Math.max(0, largest(i + 1)))),
        '#563f21',
        amber,
      ),
    ).join('') +
    line(
      [
        [90, Y(0) - 1],
        [610, Y(0) - 1],
      ],
      ice,
      2.6,
    ) +
    [2, 5, 10, 20]
      .map((n) => label(X(n), Y(largest(n)) - 10, decimal(largest(n).toFixed(2)), amber, 16))
      .join('') +
    [1, 2, 5, 10, 15, 20].map((n) => label(X(n), 226, n, paper, 16)).join('') +
    [0, 1, 2].map((v) => label(64, Y(v) + 6, v, paper, 16)).join('') +
    label(660, 226, t('Scelte', 'Choices'), dim, 16)
  );
}
// Segnale al tempo 5, premio al tempo 15. Prima del segnale nulla lo annuncia.
export function foresee(rounds, paid = true, alpha = 0.2) {
  const V = new Array(17).fill(0);
  let error;
  for (let k = 0; k <= rounds; k++) {
    error = new Array(21).fill(0);
    const prize = k < rounds || paid ? 1 : 0;
    for (let s = 4; s < 15; s++) {
      const next = s + 1 < 15 ? V[s + 1] : 0;
      const e = (s === 14 ? prize : 0) + next - V[s];
      error[s + 1] = e;
      if (s > 4 && k < rounds) V[s] += alpha * e;
    }
  }
  return error;
}
function ahead() {
  const X = (s) => 170 + 21 * s;
  return (
    [
      [0, true],
      [300, true],
      [300, false],
    ]
      .map(([k, paid], r) => {
        const y = 66 + 64 * r,
          e = foresee(k, paid);
        return (
          line(
            [
              [X(0), y],
              [X(20), y],
            ],
            dim,
            1.4,
          ) +
          e
            .map((v, s) =>
              Math.abs(v) > 0.004
                ? rect(
                    X(s) - 7,
                    v > 0 ? y - 36 * v : y,
                    14,
                    36 * Math.abs(v),
                    v > 0 ? '#214047' : '#563f21',
                    v > 0 ? ice : amber,
                  )
                : '',
            )
            .join('') +
          label(
            88,
            y - 4,
            [
              t('Prima volta', 'First time'),
              t('Dopo 300 volte', 'After 300 times'),
              t('Senza premio', 'Without prize'),
            ][r],
            [paper, paper, amber][r],
            15,
          )
        );
      })
      .join('') +
    line(
      [
        [X(5), 26],
        [X(5), 224],
      ],
      faint,
      1.4,
      dash,
    ) +
    line(
      [
        [X(15), 26],
        [X(15), 224],
      ],
      faint,
      1.4,
      dash,
    ) +
    label(X(5), 20, t('Segnale', 'Signal'), ice, 15) +
    label(X(15), 20, t('Premio', 'Prize'), ice, 15)
  );
}
function pair() {
  const box = (x, y, w, s, tone) => cell(x, y, w, 46, s, tone, 18);
  return (
    box(40, 100, 110, t('Stato', 'State'), 0) +
    box(270, 44, 130, t('Attore', 'Actor'), 2) +
    box(270, 156, 130, t('Critico', 'Critic'), 1) +
    box(556, 44, 120, t('Scelta', 'Choice'), 0) +
    box(556, 156, 120, t('Premio', 'Prize'), 0) +
    arrow(152, 116, 264, 70, dim, 2) +
    arrow(152, 130, 264, 176, dim, 2) +
    arrow(402, 67, 550, 67, amber, 2.4) +
    arrow(616, 92, 616, 152, dim, 2) +
    arrow(554, 179, 406, 179, ice, 2.4) +
    line(
      [
        [335, 154],
        [335, 126],
      ],
      ice,
      2.4,
    ) +
    arrow(335, 126, 335, 94, ice, 2.4) +
    label(470, 206, 'r + γV(s′) − V(s)', ice, 16) +
    label(392, 128, 'δ', ice, 22)
  );
}

export const landings = {
  scatole: figure(
    t(
      'Due scatole prima e dopo una vittoria. Nella prima mossa un colore passa dal 33,3% al 46,7%, nell’ultima dal 33,3% al 66,7%.',
      'Two boxes before and after a victory. At the first move a colour goes from 33.3% to 46.7%, at the last from 33.3% to 66.7%.',
    ),
    t(
      'Una scatola della prima mossa, con quattro perline per colore, e una dell’ultima, con una sola. Dopo una vittoria si aggiungono in entrambe tre perline del colore uscito. La mossa più vicina alla vittoria riceve la spinta maggiore.',
      'A box for the first move, with four beads per colour, and one for the last, with a single one. After a victory three beads of the colour drawn are added to both. The move nearest to the victory receives the stronger push.',
    ),
    boxes,
  ),
  partite: figure(
    t(
      'La quota di partite perdute scende da due terzi a circa un terzo in quattrocento partite.',
      'The share of games lost falls from two thirds to about one third in four hundred games.',
    ),
    t(
      'Centocinquanta macchine di scatole simulate contro un avversario che vince quando può, para quando deve e per il resto gioca a caso. Le quote sono medie su venti partite.',
      'A hundred and fifty simulated box machines against an opponent who wins when he can, blocks when he must and otherwise plays at random. The shares are means over twenty games.',
    ),
    tournament,
  ),
  rotte: figure(
    t(
      'Dalla partenza una rotta paga 2 e finisce. L’altra paga 1 e porta a un approdo che ne vale ancora 3.',
      'From the departure one route pays 2 and ends. The other pays 1 and leads to a landing worth 3 more.',
    ),
    t(
      'Due rotte dalla stessa partenza. Quella in ambra paga subito di più. L’altra paga meno e conduce dove si guadagna ancora. Quale convenga dipende da quanto conta il domani.',
      'Two routes from the same departure. The amber one pays more at once. The other pays less and leads where there is more to earn. Which is better depends on how much tomorrow counts.',
    ),
    routes,
  ),
  pazienza: figure(
    t(
      'Il valore odierno di un premio lontano secondo lo sconto. Con 0,5 svanisce in pochi passi, con 0,99 resta quasi intero.',
      'The present value of a distant prize by the discount. With 0.5 it vanishes in a few steps, with 0.99 it stays almost whole.',
    ),
    t(
      'Quanto vale oggi un premio di uno che arriverà dopo il numero di passi indicato. La somma dei pesi, 1/(1 − γ), dice quanti passi di futuro contano, cioè 2, 10 oppure 100.',
      'What a prize of one arriving after the number of steps shown is worth today. The sum of the weights, 1/(1 − γ), says how many steps of the future count, that is 2, 10 or 100.',
    ),
    patience,
  ),
  scia: figure(
    t(
      'Il valore dei cinque approdi dopo 1, 3, 5, 10 e 40 viaggi. L’ultimo impara per primo.',
      'The value of the five landings after 1, 3, 5, 10 and 40 voyages. The last learns first.',
    ),
    t(
      'Il valore dei cinque approdi dopo 1, 3, 5, 10 viaggi, in ambra, e dopo 40, in azzurro. Il premio si trova oltre il quinto. A ogni viaggio la notizia risale di un approdo.',
      'The value of the five landings after 1, 3, 5, 10 voyages, in amber, and after 40, in blue. The prize lies beyond the fifth. At every voyage the news climbs back by one landing.',
    ),
    wake,
  ),
  banchine: figure(
    t(
      'Quanto spesso viene scelta la banchina migliore secondo quattro regole di esplorazione.',
      'How often the better quay is chosen under four rules of exploration.',
    ),
    t(
      'Due banchine riescono quattro e sei volte su dieci. Quanto spesso viene scelta la migliore, in media su duemila prove, da chi non esplora mai, da chi lo fa a caso e da chi preferisce ciò che conosce meno.',
      'Two quays succeed four and six times out of ten. How often the better one is chosen, on average over two thousand trials, by those who never explore, those who do so at random and those who prefer what they know less.',
    ),
    attempts,
  ),
  riferimenti: figure(
    t(
      'Sedici percorsi della probabilità di A. Senza riferimento si disperdono verso i due estremi, con il riferimento salgono insieme.',
      'Sixteen paths of the probability of A. Without a reference they scatter towards the two extremes, with the reference they rise together.',
    ),
    t(
      'Sedici manopole che scelgono fra un premio di 11 e uno di 10. A sinistra ogni scelta viene rafforzata, perché ogni premio è positivo. A destra si guarda di quanto il premio superi 10,5.',
      'Sixteen knobs that choose between a prize of 11 and one of 10. On the left every choice is strengthened, since every prize is positive. On the right one looks at how far the prize exceeds 10.5.',
    ),
    baseline,
  ),
  ottimismo: figure(
    t(
      'La maggiore fra n stime vale in media 0,56 con due scelte, 1,54 con dieci, 1,87 con venti.',
      'The largest of n estimates is on average 0.56 with two choices, 1.54 with ten, 1.87 with twenty.',
    ),
    t(
      'Tutte le scelte valgono zero e ciascuna stima sbaglia con uno scarto tipico di uno. In ambra il valore medio della più alta. Chi prende il massimo delle stime crede di guadagnare qualcosa.',
      'All the choices are worth zero and each estimate errs with a standard deviation of one. In amber the mean value of the highest. Whoever takes the maximum of the estimates believes he is gaining something.',
    ),
    optimism,
  ),
  anticipo: figure(
    t(
      'L’errore di previsione compare al premio la prima volta e al segnale dopo trecento. Se il premio manca, al suo posto compare un errore negativo.',
      'The prediction error appears at the prize the first time and at the signal after three hundred. If the prize is missing, a negative error appears in its place.',
    ),
    t(
      'L’errore di previsione istante per istante. La prima volta sorprende il premio. Dopo trecento volte sorprende il segnale che lo annuncia. Se allora il premio non arriva, la previsione delusa lascia un errore negativo.',
      'The prediction error moment by moment. The first time the prize surprises. After three hundred times it is the signal announcing it that surprises. If the prize then fails to arrive, the disappointed prediction leaves a negative error.',
    ),
    ahead,
  ),
  consiglieri: figure(
    t(
      'L’attore sceglie, il critico prevede. L’errore di previsione corregge entrambi.',
      'The actor chooses, the critic predicts. The prediction error corrects both.',
    ),
    t(
      'Due reti che imparano insieme. Il critico stima quanto valga uno stato, l’attore decide che cosa fare. La differenza fra ciò che accade e ciò che il critico si aspettava corregge tutti e due.',
      'Two networks that learn together. The critic estimates how much a state is worth, the actor decides what to do. The difference between what happens and what the critic expected corrects both.',
    ),
    pair,
  ),
};
