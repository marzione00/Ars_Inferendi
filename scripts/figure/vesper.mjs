// Figure di «inferenza». I luoghi e gli strumenti di misura.
import { plate, face } from '../../assets/solidi.js';
import {
  plane,
  ice,
  amber,
  ink,
  paper,
  sea,
  bronze,
  copper,
  dim,
  line,
  oval,
  repeat,
  rect,
  label,
  link,
  signal,
  wheel,
  figure,
  t,
} from './incisione.mjs';
import { sky, giant, trace, group, cupola, spire, rim } from './eidra.mjs';
import { angle, compareCalibrations } from '../../assets/inferenza/geometria.js';
import { dial, histogram } from '../../assets/inferenza/quadrante.js';
import { evidencePlates } from './indizi.mjs';

const drop = (x, y, k = 1) =>
  group(
    `translate(${x} ${y}) scale(${k})`,
    trace('M0-14Q-14 3-6 8Q0 14 6 8Q14 3 0-14Z', ice, sea, 1.4) + trace('M-3 1Q-6 6 0 7', paper),
  );

function gauge(p, raining) {
  const edge = raining ? ice : amber;
  let s = p.base(175, 144, raining ? 'teal' : 'plate', 0);
  s +=
    p.disc(-26, -6, 0, 39, 9, 'brass') +
    p.disc(-26, -6, 9, 30, 44, 'teal') +
    repeat(4, (i) => p.ring(-26, -6, 15 + i * 9, 30, 'none', rim, 1.1));
  for (const i of [-1, 1]) s += p.box(-30 + i * 32, -10, 9, 8, 8, 64, 'wood');
  s += p.disc(-26, -6, 53, 35, 6, 'brass') + p.ring(-26, -6, 59, 27, ink, amber);
  // Le due lamelle si collegano in presenza di acqua.
  for (const a of [-1, 1]) s += p.box(-26 + (a < 0 ? -18 : 2), -21, 59, 16, 30, 4, 'pale');
  const [x, y] = p.at(-26, -6, 64);
  if (raining) {
    s +=
      repeat(21, (i) => {
        const a = x - 55 + ((i * 19) % 110),
          b = y - 84 + ((i * 29) % 65);
        return line(
          [
            [a, b],
            [a - 4, b + 11],
          ],
          rim,
          1.35,
        );
      }) +
      drop(x, y - 23, 0.82) +
      drop(x - 15, y - 50, 0.5);
  } else {
    s +=
      p.ring(-26, -6, 65, 10, sea, ice) +
      repeat(4, (i) => p.ring(-38 + i * 8, -5 + (i % 2) * 6, 65, 3, ice, rim));
  }
  s +=
    p.wire(
      [
        [6, -6, 8],
        [42, -6, 8],
        [42, 8, 8],
      ],
      edge,
      2,
    ) +
    p.box(22, -12, 0, 48, 41, 12, 'wood') +
    signal(p, 46, 8, 12, true) +
    p.mark(46, 29, 6, 'R', paper, 12);
  return s;
}
export function relayCover() {
  return (
    sky(640, 152) +
    giant(325, 62, 47) +
    trace('M0 154Q320 48 640 154', dim) +
    gauge(plane(160, 184), true) +
    gauge(plane(480, 184), false)
  );
}

function table() {
  const p = plane(205, 130, 0.92);
  let s = p.base(198, 198, 'wood', 0) + p.box(-93, -93, 0, 186, 186, 2, 'teal');
  s += p.flat(
    [
      [-93, -93, 3],
      [18.6, -93, 3],
      [18.6, 93, 3],
      [-93, 93, 3],
    ],
    '#255259',
    rim,
  );
  s += p.wire(
    [
      [18.6, -93, 4],
      [18.6, 93, 4],
    ],
    paper,
    2.5,
  );
  for (const [x, y, colour] of [
    [-60, -32, ice],
    [-25, 49, ice],
    [62, 0, amber],
    [18.6, -46, paper],
  ]) {
    const [a, b] = p.at(x, y, 10);
    s += oval(a, b, 9, 9, colour, ink, 1.3) + oval(a - 3, b - 3, 2, 2, ink);
    if (colour === paper) s += label(a - 14, b - 15, 'W', paper, 19);
  }
  return (
    s +
    link(365, 412, 124) +
    label(547, 60, t('Area azzurra', 'Blue area'), ice, 22) +
    rect(435, 96, 216, 49, bronze, amber) +
    rect(435, 96, 129.6, 49, sea, ice) +
    label(500, 129, 'p', ice, 24) +
    label(608, 129, '1 − p', amber, 20) +
    label(547, 193, 'p = 3 / 5', paper, 23)
  );
}
function tickets() {
  return (
    [1, 3]
      .map((n, i) => {
        const p = plane(170 + i * 380, 137, 0.86);
        return (
          p.base(152, 120, 'plate', 0) +
          p.disc(0, 0, 0, 37, 8, 'wood') +
          p.disc(0, 0, 8, 43, 59, 'teal') +
          p.disc(0, 0, 67, 48, 8, 'brass') +
          p.ring(0, 0, 75, 38, ink, copper) +
          repeat(4, (k) =>
            p.box(-31 + k * 17, -9, 73 + 6 * (k % 2), 14, 11, 30, k < n ? 'pale' : 'dark'),
          ) +
          label(170 + i * 380, 223, n + ' / 4', i ? ice : amber, 23)
        );
      })
      .join('') +
    rect(330, 71, 55, 77, paper, copper) +
    label(358, 182, t('Avorio', 'Ivory'), paper, 19)
  );
}
function cabinet() {
  const p = plane(165, 168, 0.86);
  let s = p.base(182, 108, 'teal', 0) + p.box(-77, -43, 0, 146, 49, 78, 'wood');
  s += repeat(
    6,
    (i) =>
      p.box(-72 + i * 23, 6, 9, 18, 3, 57, 'teal') +
      p.wire(
        [
          [-64 + i * 23, 10, 40],
          [-56 + i * 23, 10, 40],
        ],
        paper,
        2.6,
      ),
  );
  s +=
    p.box(-41, 5, 21, 17, 42, 29, 'brass') +
    repeat(6, (j) => p.box(-40, 10 + 6 * j, 35, 15, 2, 26 + (j % 2) * 4, 'pale'));
  return (
    s +
    link(288, 345, 126) +
    plate(370, 46, 307, 157, copper, '#251e12') +
    label(519, 88, 'Vesper-3    /    12', paper, 23) +
    repeat(
      5,
      (i) =>
        oval(422 + 48 * i, 126, 14, 14, '01011'[i] === '1' ? ice : ink, copper, 1.4) +
        label(422 + 48 * i, 178, '01011'[i], paper, 22),
    )
  );
}
function magnet() {
  return (
    [0, 1]
      .map((i) => {
        const x = 115 + i * 490,
          p = plane(x, 141, 0.92);
        return (
          p.base(96, 98, 'plate') +
          p.disc(0, 0, 0, 30, 13, 'brass') +
          p.disc(0, 0, 13, 16, 45, 'teal') +
          group(
            `translate(${x} 94) rotate(${180 * i})`,
            trace('M0 43V-42M-14-26L0-42 14-26', i ? ice : amber, 'none', 4),
          ) +
          label(x, 227, i ? 'B' : 'A', i ? ice : amber, 22)
        );
      })
      .join('') +
    trace(
      'M245 176H477M245 70H477M344 76V170M338 83L344 76 350 83M338 163L344 170 350 163',
      dim,
      'none',
      1.8,
    ) +
    label(282, 60, 'E(B)', ice, 21) +
    label(282, 201, 'E(A)', amber, 21) +
    label(414, 127, 'kT ln 4', paper, 22)
  );
}

function walkway() {
  let s =
    sky(720, 126) +
    giant(568, 66, 47) +
    trace(
      'M0 139L95 99 155 139 260 65 321 109 433 92 575 144 685 103 720 130V223H0Z',
      dim,
      '#1c1912',
    );
  const p = plane(573, 158, 0.76);
  s +=
    p.base(166, 112, 'teal', 0) +
    spire(p, -47, -15, 0, 70, true) +
    spire(p, -12, -29, 0, 54) +
    cupola(p, 36, 12, 0, 26, true);
  s +=
    trace('M0 202H476L543 224H0Z', copper, bronze, 2) +
    repeat(12, (i) => trace(`M${i * 40} 202l26 22`, dim));
  s +=
    trace('M68 196V49H127', copper, 'none', 7) +
    face(
      [
        [175, 77],
        [380, 85],
        [313, 145],
      ],
      '#1b2c2d',
      rim,
      1,
    ) +
    group(
      'translate(144 63) rotate(18)',
      rect(-36, -20, 64, 39, bronze, amber) +
        rect(28, -11, 15, 21, sea, ice) +
        oval(-20, 0, 5, 5, amber),
    );
  s +=
    trace('M350 98V174M327 159H346M310 201L329 162 356 201', paper, 'none', 5) +
    oval(329, 134, 9, 9, paper) +
    trace('M329 149V169', paper, 'none', 16) +
    trace('M285 122Q350 31 415 122Q390 112 377 122Q350 109 326 122Q310 111 285 122Z', ice, sea, 2) +
    trace('M326 122Q328 87 350 77Q373 90 377 122M350 71V78', ice);
  for (let i = 0; i < 32; i++) {
    const x = 196 + ((i * 77) % 255),
      y = 19 + ((i * 19) % 62);
    s += line(
      [
        [x, y],
        [x - 3, y + 10],
      ],
      rim,
    );
  }
  return s + label(159, 180, t('Telecamera', 'Camera'), paper, 19);
}

function copies() {
  const p = plane(104, 168, 0.83);
  let s =
    p.base(97, 100, 'teal', 0) +
    p.box(-25, -26, 0, 55, 52, 73, 'wood') +
    wheel(p, 0, 0, 73, 25, 0.73);
  s += trace('M178 130H225V68H289M225 130V188H289', amber, 'none', 2);
  return (
    s +
    repeat(
      2,
      (i) =>
        plate(290, 34 + i * 120, 207, 69, amber, bronze) +
        repeat(5, (j) =>
          oval(322 + j * 36, 68 + 120 * i, 10, 10, '01011'[j] === '1' ? ice : ink, dim),
        ),
    ) +
    trace('M504 68H540V188H504M540 126H581', dim, 'none', 2) +
    label(628, 134, '+ 0 bit', paper, 21)
  );
}

function council() {
  const p = plane(357, 175, 0.9);
  let s =
    sky(720, 128) + giant(340, 55, 46) + trace('M0 144Q360 13 720 144V258H0Z', rim, '#101d20');
  for (const x of [30, 110, 610, 690]) s += trace(`M${x} 0v226`, dim, 'none', 4);
  s += p.disc(0, 0, 0, 90, 9, 'brass') + p.ring(0, 0, 9, 71, ink, rim);
  for (let i = 0; i < 10; i++) {
    const a = (2 * Math.PI * i) / 10;
    s += p.disc(Math.cos(a) * 81, Math.sin(a) * 81, 9, 6, 8, i % 2 ? 'teal' : 'wood');
  }
  return (
    s +
    plate(259, 124, 196, 64, copper, ink) +
    label(357, 164, t('P = 53,7 %', 'P = 53.7 %'), paper, 25) +
    label(157, 129, '1 : 1', ice, 24) +
    label(561, 129, '2 : 1', amber, 24) +
    label(155, 164, t('Aprire', 'Open'), ice, 21) +
    label(561, 164, t('Attendere', 'Wait'), amber, 21)
  );
}

// Le tacche della ghiera corrispondono a variazioni uguali di probabilità.
// Sul piano della piastra l'angolo va da 0 a π/2 prima della proiezione.
function instrument() {
  const p = plane(177, 129, 0.96);
  const point = (v, r, z) => [-12 + r * Math.sin(angle(v)), 9 - r * Math.cos(angle(v)), z];
  let s =
    p.base(183, 155, 'wood', 0) +
    p.disc(-12, 9, 0, 66, 12, 'brass') +
    p.ring(-12, 9, 12, 60, ink, amber);
  s += repeat(21, (i) =>
    p.wire([point(i / 20, i % 5 ? 49 : 44, 13), point(i / 20, 57, 13)], paper, 1.4),
  );
  s +=
    p.wire([[-12, 9, 14], point(0.1, 50, 14)], ice, 3) +
    p.wire([[-12, 9, 14], point(0.3, 50, 14)], amber, 3);
  s += p.disc(-12, 9, 13, 7, 5, 'teal');
  for (const [x, y, tone, color] of [
    [-71, -56, 'teal', ice],
    [71, 55, 'brass', amber],
  ]) {
    s +=
      p.disc(x, y, 0, 13, 13, tone) +
      p.ring(x, y, 13, 9, ink, color) +
      p.wire(
        [
          [x - 6, y, 14],
          [x + 6, y, 14],
        ],
        color,
        2,
      );
  }
  return (
    s +
    link(340, 398, 117) +
    group('translate(390 16)', dial({ p: 0.1, q: 0.3 })) +
    label(145, 232, 'p = 10%', ice, 19) +
    label(251, 232, 'q = 30%', amber, 19)
  );
}

function pairedCounts() {
  return (
    trace('M360 24V226', dim) +
    [
      [0.01, 0.06],
      [0.45, 0.5],
    ]
      .map(([p, q], i) => {
        const x = 35 + i * 342;
        return (
          label(x + 93, 36, Math.round(p * 100) + '%', ice, 22) +
          label(x + 202, 36, Math.round(q * 100) + '%', amber, 22) +
          group('translate(' + x + ' 39) scale(.91)', histogram(compareCalibrations(p, q, 100)))
        );
      })
      .join('')
  );
}

export const inferencePlates = {
  overlap: figure(
    t(
      'Su cento prove, gli scatti si raggruppano attorno a uno e sei nel primo confronto, a quarantacinque e cinquanta nel secondo.',
      'In a hundred trials, signal counts cluster around one and six on the left, and forty-five and fifty on the right.',
    ),
    t(
      'Per ciascun conteggio si sovrappongono le due colonne. La parte color sabbia appartiene a entrambe, l’azzurro e l’ocra mostrano quanto sporge la più alta. Gli assi si adattano alle due coppie di tarature.',
      'The two bars for each count are superimposed. Sand marks their common height. Blue or ochre shows how far the taller bar extends beyond it. Each pair has its own scales.',
    ),
    pairedCounts,
  ),
  dial: figure(
    t(
      'Un quadrante di Vesper-3 con due indici al 10 e al 30 per cento. Le tacche si infittiscono verso la metà della scala.',
      'A Vesper-3 dial with pointers at 10 and 30 per cent. The marks are closer together near the middle of the scale.',
    ),
    t(
      'Le tacche procedono di cinque punti percentuali alla volta. Il cerchietto pieno segna la prima taratura, l’anello la seconda. Il tratto chiaro dell’arco misura la distanza di Fisher–Rao per una sola prova.',
      'Each step on the dial is five percentage points. The solid dot marks the first setting and the ring the second. The pale arc measures the Fisher–Rao distance for one trial.',
    ),
    instrument,
  ),

  ...evidencePlates,
  table: figure(
    t(
      'Una linea per W divide il tavolo di Bayes in due parti. Due lanci su tre cadono nella parte azzurra.',
      'A line through W divides the table. Two of three throws fall in the blue region.',
    ),
    t(
      'Ricostruzione dell’esperimento di Bayes. La zona azzurra occupa tre quinti del piano. Una volta nascosta la posizione di W, all’osservatore si comunica soltanto da quale parte della linea è caduta ciascuna palla.',
      'A reconstruction of Bayes’s experiment. The blue region occupies three fifths of the table. Once the position of W is concealed, the observer is told only which side of the line each ball fell on.',
    ),
    table,
  ),
  tickets: figure(
    t(
      'Due urne contengono una e tre tessere chiare su quattro. Al centro la tessera estratta.',
      'Two urns contain one and three ivory tiles out of four. The drawn tile is in the middle.',
    ),
    t(
      'Una versione discreta del problema di Laplace. Con urne scelte alla pari, una tessera chiara rende la seconda tre volte più probabile della prima. Se cambia la regola di scelta, occorre rifare il conto.',
      'A discrete version of Laplace’s problem. If the urns are equally likely to be chosen, an ivory tile makes the second three times as probable as the first. A different selection rule changes the answer.',
    ),
    tickets,
  ),
  cabinet: figure(
    t(
      'Il cassetto dei collaudi e la copia del nastro 01011, corrispondente al giorno 12.',
      'The drawer of test records and a copy of tape 01011, denoting day 12.',
    ),
    t(
      'Il datario conta i giorni interi trascorsi. Le tre perforazioni valgono 8, 2 e 1. La data dello scatto è quindi certa, se il nastro è intatto e l’orologio è in ordine.',
      'The recorder counts complete days elapsed. The three holes stand for 8, 2 and 1. The date of the signal is certain provided the tape is intact and the clock is in working order.',
    ),
    cabinet,
  ),
  magnet: figure(
    t(
      'Due orientamenti di un magnete con livelli di energia separati da kT ln 4.',
      'Two orientations of a magnet whose energy levels differ by kT ln 4.',
    ),
    t(
      'Due stati singoli in equilibrio termico. Lo stato B, di energia superiore, ha un quarto del peso di A. Una misura tre volte più probabile in B riduce il vantaggio di A da quattro a quattro terzi.',
      'Two individual states in thermal equilibrium. The higher state B has one quarter of the weight of A. A reading three times as likely in B reduces the odds for A from four to four thirds.',
    ),
    magnet,
  ),
  walkway: figure(
    t(
      'La telecamera del passaggio coperto osserva l’ombrello di un viandante.',
      'The walkway camera observes a traveller’s umbrella.',
    ),
    t(
      'Nel campo della telecamera entra una parte della strada. Per usare l’immagine come indizio sul tempo occorrono due leggi, una per la scelta del passante, l’altra per la lettura dello strumento.',
      'The camera covers part of the street. Using its image as evidence about weather takes two probability laws, one for the traveller’s choice and one for the instrument reading.',
    ),
    walkway,
  ),
  copies: figure(
    t(
      'Un solo registratore produce due copie identiche di 01011.',
      'One recorder supplies two identical copies of 01011.',
    ),
    t(
      'Se la riproduzione è fedele, ogni cifra della seconda striscia si può prevedere conoscendo la prima. Il costo ideale per descrivere la copia, una volta noto l’originale, è nullo.',
      'With faithful reproduction every digit on the second strip can be predicted from the first. Given the original, the ideal cost of describing the copy is zero.',
    ),
    copies,
  ),
  council: figure(
    t(
      'Con la stessa probabilità del 53,7 per cento, due rapporti fra costi danno decisioni diverse.',
      'With the same probability of 53.7 per cent, two cost ratios lead to different decisions.',
    ),
    t(
      'Al Consiglio delle Acque il primo costo riguarda un’apertura prematura, il secondo un’attesa inutile. Si confrontano due regole di esercizio applicate alla stessa previsione.',
      'At the Water Council the first cost is for opening too soon and the second for waiting needlessly. The same forecast is used for both operating rules.',
    ),
    council,
  ),
};
