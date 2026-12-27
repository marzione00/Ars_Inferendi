// Figure dell'ottavo capitolo. Le probabilità provengono dalle funzioni del laboratorio.
import {
  alone,
  change,
  lasting,
  pass,
  path,
  read,
  signals,
  start,
  study,
  tapes,
  weigh,
} from '../../assets/percorso/catena.js';
import { nile } from '../../assets/common/annali.js';
import { round, span, upright } from './cisterna.mjs';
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
  oval,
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
  thousands,
} from './tratti.mjs';

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const tape = tapes[0],
  days = range(10, (i) => i);
export const forward = pass(read(tape));
const percent = (p, k = 1) => decimal(Number((100 * p).toFixed(k))) + '%';

function curtain() {
  const urn = (x, y, balls) =>
    line(
      [
        [x - 34, y - 46],
        [x - 40, y + 26],
        [x - 26, y + 40],
        [x + 26, y + 40],
        [x + 40, y + 26],
        [x + 34, y - 46],
      ],
      dim,
      2,
    ) +
    oval(x, y - 46, 34, 8, ink, dim, 2) +
    balls
      .map((on, i) =>
        oval(
          x - 22 + 22 * (i % 3),
          y + 24 - 20 * Math.floor(i / 3),
          9,
          9,
          on ? bronze : sea,
          on ? amber : ice,
          1.5,
        ),
      )
      .join('');
  return (
    urn(110, 118, [0, 0, 1, 0, 0, 0, 0]) +
    urn(250, 118, [1, 1, 0, 1, 0, 1, 0]) +
    arrow(154, 84, 206, 84, rust) +
    arrow(206, 150, 154, 150, rust) +
    range(9, (i) =>
      line(
        [
          [336 + 11 * i, 30],
          [331 + 11 * i + (i % 2 ? 6 : 0), 112],
          [336 + 11 * i, 190],
        ],
        i % 2 ? faint : dim,
        2,
      ),
    ).join('') +
    span(322, 440, 30, amber, 3) +
    [...'0010110']
      .map((s, i) =>
        oval(480 + 32 * i, 112, 12, 12, s === '1' ? bronze : sea, s === '1' ? amber : ice, 1.8),
      )
      .join('') +
    span(462, 690, 136, dim, 1.4) +
    label(180, 206, t('Le urne, mai viste', 'The urns, never seen'), rust, 17) +
    label(576, 172, t('I colori annunciati', 'The colours announced'), paper, 17)
  );
}

function hidden() {
  const x = (i) => 150 + 140 * i,
    names = ['A', 'P', 'P', 'A'].map((s) =>
      s === 'A' ? t('Asciutto', 'Dry') : t('Pioggia', 'Rain'),
    ),
    marks = [0, 1, 0, 0];
  return (
    names
      .map(
        (s, i) =>
          '<g opacity=".92">' +
          rect(x(i) - 52, 48, 104, 44, ink, rust).replace('/>', ' ' + dash + '/>') +
          label(x(i), 76, s, rust, 18) +
          '</g>' +
          arrow(x(i), 94, x(i), 150, dim) +
          cell(x(i) - 30, 154, 60, 44, marks[i], marks[i] ? 2 : 1, 21) +
          (i < 3 ? arrow(x(i) + 54, 70, x(i + 1) - 56, 70, rust) : ''),
      )
      .join('') +
    [round(change[0][1]), round(change[1][1]), round(change[1][0])]
      .map((v, i) => label(x(i) + 70, 54, v, paper, 16))
      .join('') +
    [1 - signals[0], signals[1], 1 - signals[1], 1 - signals[0]]
      .map((v, i) => label(x(i) + 26, 128, round(v), dim, 16))
      .join('') +
    label(58, 76, t('Stato', 'State'), rust, 16) +
    label(58, 182, t('Segno', 'Mark'), ice, 16) +
    label(360, 230, t('Si vede soltanto la riga in basso', 'Only the lower line is seen'), dim, 16)
  );
}

function trellis() {
  const x = (i) => 96 + 58 * i,
    y = [70, 158];
  return (
    days
      .slice(1)
      .map((i) =>
        [0, 1]
          .flatMap((a) =>
            [0, 1].map((b) =>
              line(
                [
                  [x(i - 1), y[a]],
                  [x(i), y[b]],
                ],
                dim,
                0.8 + 2.4 * change[a][b],
              ),
            ),
          )
          .join(''),
      )
      .join('') +
    days
      .map((i) =>
        [0, 1]
          .map((s) => oval(x(i), y[s], 11, 11, s ? bronze : sea, s ? amber : ice, 1.8))
          .join(''),
      )
      .join('') +
    [...tape].map((s, i) => label(x(i), 214, s, s === '1' ? amber : paper, 19)).join('') +
    label(48, 76, t('A', 'D'), ice, 19) +
    label(48, 164, t('P', 'R'), amber, 19) +
    label(664, 76, thousands(1024), paper, 20) +
    label(664, 100, t('storie', 'stories'), dim, 16) +
    label(664, 150, '20', paper, 20) +
    label(664, 174, t('caselle', 'boxes'), dim, 16)
  );
}

const place = (x0, w) => (i) => x0 + (w * i) / 9;
function beliefs() {
  const X = place(110, 540),
    Y = (p) => 176 - 150 * p;
  const { expected, filtered } = forward,
    zig = days.flatMap((i) => [
      [X(i) - 14, Y(expected[i][1])],
      [X(i) + 6, Y(filtered[i][1])],
    ]);
  return (
    axes(84, 176, 590, 152) +
    span(84, 674, Y(0.5), dim, 1.2, dash) +
    curve(zig, dim, 1.6) +
    days
      .map(
        (i) =>
          node(X(i) - 14, Y(expected[i][1]), true, 4) + node(X(i) + 6, Y(filtered[i][1]), false, 6),
      )
      .join('') +
    [...tape].map((s, i) => label(X(i) - 2, 206, s, s === '1' ? amber : paper, 19)).join('') +
    label(52, Y(0.5) + 6, '50%', paper, 16) +
    label(52, 182, '0', paper, 16) +
    label(206, 38, t('Prima della lettura', 'Before the reading'), ice, 16) +
    label(206, 60, t('Dopo la lettura', 'After the reading'), amber, 16) +
    label(X(6) + 6, Y(filtered[6][1]) - 14, percent(filtered[6][1]), amber, 17) +
    label(360, 234, t('I dieci segni del nastro', 'The ten marks of the tape'), dim, 15)
  );
}

function rethink() {
  const X = place(110, 540),
    Y = (p) => 186 - 180 * p;
  const { filtered, smoothed } = forward;
  return (
    axes(84, 186, 590, 158) +
    span(84, 674, Y(0.5), dim, 1.2, dash) +
    curve(
      filtered.map((p, i) => [X(i), Y(p[1])]),
      ice,
    ) +
    curve(
      smoothed.map((p, i) => [X(i), Y(p[1])]),
      amber,
    ) +
    days
      .map((i) => node(X(i), Y(filtered[i][1]), true, 4) + node(X(i), Y(smoothed[i][1]), false, 4))
      .join('') +
    arrow(X(3), Y(filtered[3][1]) - 8, X(3), Y(smoothed[3][1]) + 10, rust, 2) +
    label(X(3) + 38, Y(filtered[3][1]) + 14, percent(filtered[3][1], 0), ice, 17) +
    label(X(3) - 34, Y(smoothed[3][1]) - 8, percent(smoothed[3][1], 0), amber, 17) +
    [...tape].map((s, i) => label(X(i), 212, s, s === '1' ? amber : paper, 18)).join('') +
    label(52, Y(0.5) + 6, '50%', paper, 16) +
    label(430, 152, t('Con tutto il nastro', 'With the whole tape'), amber, 16) +
    label(
      430,
      174,
      t('Con i segni fino a quella sera', 'With the marks up to that evening'),
      ice,
      16,
    )
  );
}

function stories() {
  const l = read(tape),
    best = path(l),
    daily = forward.smoothed.map((p) => (p[1] > 0.5 ? 1 : 0));
  const strip = (y, states, name, cost, c) =>
    label(108, y + 26, name, c, 16) +
    states
      .map((s, i) => cell(206 + 38 * i, y, 34, 38, s ? t('P', 'R') : t('A', 'D'), s ? 2 : 1, 18))
      .join('') +
    label(640, y + 26, round(cost, 1) + t(' bit', ' bits'), c, 17);
  return (
    label(108, 60, t('Nastro', 'Tape'), paper, 16) +
    [...tape].map((s, i) => label(223 + 38 * i, 61, s, s === '1' ? amber : paper, 20)).join('') +
    strip(86, best.states, t('Storia migliore', 'Best story'), best.cost, ice) +
    strip(148, daily, t('Giorni migliori', 'Best days'), weigh(daily, l), amber) +
    label(
      396,
      220,
      t('Cinque giorni su dieci non concordano', 'Five days out of ten disagree'),
      dim,
      16,
    )
  );
}

// Quota complessiva delle storie secondo il numero dei giorni di pioggia.
export function wetDays() {
  const l = read(tape);
  let table = [
    [start[0] * l[0][0], 0],
    [0, start[1] * l[0][1]],
  ];
  for (const m of l.slice(1)) {
    const next = range(table.length + 1, () => [0, 0]);
    table.forEach((row, n) =>
      row.forEach((p, i) => [0, 1].forEach((j) => (next[n + j][j] += p * change[i][j] * m[j]))),
    );
    table = next;
  }
  const total = 2 ** -forward.bits;
  return table.map(([a, b]) => (a + b) / total);
}
function counting() {
  const p = wetDays(),
    Y = (v) => 186 - 940 * v;
  return (
    span(80, 660, 186, dim) +
    p
      .map((v, n) => {
        const x = 92 + 50 * n;
        return (
          rect(x, Y(v), 36, 186 - Y(v), n ? bronze : sea, n ? amber : ice) +
          label(x + 18, Y(v) - 9, percent(v), n ? amber : ice, 16) +
          label(x + 18, 210, n, paper, 17)
        );
      })
      .join('') +
    label(368, 236, t('Giorni di pioggia nella storia', 'Days of rain in the story'), dim, 15)
  );
}

function rounds() {
  const costs = range(13, (i) => study(i).bits),
    X = (i) => 84 + 27 * i,
    Y = (b) => 190 - (150 * (b - 905)) / 45;
  const level = (i, y) => {
    const { levels } = study(i);
    return (
      label(478, y + 6, i, paper, 17) +
      cell(516, y - 17, 74, 34, thousands(Math.round(levels[0])), 2, 17) +
      cell(604, y - 17, 74, 34, Math.round(levels[1]), 1, 17)
    );
  };
  return (
    axes(74, 190, 344, 156) +
    curve(
      costs.map((c, i) => [X(i), Y(c)]),
      ice,
    ) +
    costs.map((c, i) => node(X(i), Y(c), true, 4)).join('') +
    [0, 4, 8, 12].map((i) => label(X(i), 214, i, paper, 16)).join('') +
    [910, 930, 950].map((v) => label(46, Y(v) + 6, v, paper, 15)).join('') +
    label(268, 60, t('Bit per cento portate', 'Bits for a hundred flows'), ice, 16) +
    label(246, 238, t('Giri', 'Rounds'), dim, 15) +
    label(478, 40, t('Giro', 'Round'), dim, 15) +
    label(553, 40, t('Alto', 'High'), amber, 16) +
    label(641, 40, t('Basso', 'Low'), ice, 16) +
    [0, 1, 3, 5, 12].map((i, k) => level(i, 68 + 38 * k)).join('')
  );
}

function century() {
  const { levels, smoothed } = study(20),
    X = (i) => 70 + (596 * i) / 99,
    Y = (v) => 156 - (124 * (v - 400)) / 1000;
  return (
    axes(70, 156, 604, 130) +
    curve(
      nile.map((v, i) => [X(i), Y(v)]),
      dim,
      1.6,
    ) +
    line(
      smoothed.map((p, i) => [X(i), Y(p[0] * levels[0] + p[1] * levels[1])]),
      ice,
      2.6,
    ) +
    smoothed
      .map((p, i) =>
        rect(X(i) - 3, 174, 6, 22, p[0] > 0.5 ? bronze : sea, p[0] > 0.5 ? amber : ice),
      )
      .join('') +
    label(X(20), Y(levels[0]) - 34, thousands(Math.round(levels[0])), amber, 18) +
    label(X(92), Y(levels[1]) + 30, Math.round(levels[1]), ice, 18) +
    [
      [0, 1871],
      [27, 1898],
      [59, 1930],
      [99, 1970],
    ]
      .map(([i, s]) => label(X(i), 222, s, paper, 16))
      .join('')
  );
}

function waiting() {
  const s = study(60),
    from = 25,
    list = range(7, (i) => from + i),
    X = (k) => 104 + 82 * k,
    Y = (p) => 176 - 132 * p;
  return (
    axes(74, 176, 590, 142) +
    [s.filtered, s.smoothed]
      .map(
        (p, j) =>
          curve(
            list.map((i, k) => [X(k), Y(p[i][0])]),
            j ? amber : ice,
          ) + list.map((i, k) => node(X(k), Y(p[i][0]), !j, 5)).join(''),
      )
      .join('') +
    list
      .map(
        (i, k) =>
          label(X(k), 200, 1871 + i, paper, 16) + label(X(k), 224, thousands(nile[i]), dim, 15),
      )
      .join('') +
    label(X(3) + 40, Y(s.filtered[28][0]) + 2, percent(s.filtered[28][0], 0), ice, 17) +
    label(X(3) + 26, Y(s.smoothed[28][0]) - 9, percent(s.smoothed[28][0], 0), amber, 17) +
    label(X(4) + 38, Y(s.filtered[29][0]) - 6, percent(s.filtered[29][0], 0), ice, 17) +
    label(556, 50, t('Anno per anno', 'Year by year'), ice, 17) +
    label(556, 74, t('Con il secolo intero', 'With the whole century'), amber, 17) +
    label(46, Y(1) + 6, '1', paper, 16) +
    label(46, 182, '0', paper, 16)
  );
}

function lengths() {
  const Y = (v) => 186 - 480 * v;
  return (
    span(80, 660, 186, dim) +
    range(10, (i) => {
      const v = lasting(change[1][1], i + 1),
        x = 96 + 55 * i;
      return (
        rect(x, Y(v), 36, 186 - Y(v), bronze, amber) +
        label(x + 18, Y(v) - 9, percent(v, 0), amber, 17) +
        label(x + 18, 210, i + 1, paper, 17)
      );
    }).join('') +
    upright(96 + 55 * (1 / 0.3 - 1) + 18, 44, 186, ice, 1.6, dash) +
    label(372, 48, t('Durata media 3,3 giorni', 'Mean duration 3.3 days'), ice, 17) +
    label(368, 236, t('Giorni consecutivi di pioggia', 'Consecutive days of rain'), dim, 15)
  );
}

// Probabilità del prossimo segnale dopo k segni uguali.
export const sequel = (mark, k) => {
  const p = k ? pass(read(mark.repeat(k))).filtered.at(-1) : null;
  const next = p ? change[0].map((_, j) => p[0] * change[0][j] + p[1] * change[1][j]) : start;
  return next[0] * signals[0] + next[1] * signals[1];
};
function following() {
  const X = (k) => 110 + 66 * k,
    Y = (v) => 190 - 1500 * (v - 0.12);
  const draw = (mark, c, on) => {
    const list = range(9, (k) => sequel(mark, k));
    return (
      curve(
        list.map((v, k) => [X(k), Y(v)]),
        c,
      ) + list.map((v, k) => node(X(k), Y(v), on, 5)).join('')
    );
  };
  return (
    axes(84, 190, 580, 160) +
    draw('1', amber, false) +
    draw('0', ice, true) +
    range(9, (k) => label(X(k), 214, k, paper, 16)).join('') +
    [0.15, 0.2].map((v) => label(52, Y(v) + 6, round(v, 2), paper, 16)).join('') +
    label(480, Y(sequel('1', 6)) - 18, t('Dopo k segnali', 'After k signals'), amber, 17) +
    label(480, Y(sequel('0', 6)) + 24, t('Dopo k silenzi', 'After k silences'), ice, 17) +
    label(360, 238, 'k', dim, 16)
  );
}
export const saving = alone(tape) - forward.bits;

export const curtains = {
  genio: figure(
    t(
      'Due urne con sfere di due colori, una tenda, e davanti alla tenda sette sfere in fila.',
      'Two urns with balls of two colours, a curtain, and before the curtain seven balls in a row.',
    ),
    t(
      'Il genio passa da un’urna all’altra e annuncia soltanto il colore della sfera. Le due urne ne contengono in proporzioni diverse.',
      'The genie passes from one urn to the other and announces only the colour of the ball. The two urns hold them in different proportions.',
    ),
    curtain,
  ),
  nascosti: figure(
    t(
      'Quattro riquadri tratteggiati con il tempo, uniti da frecce, e sotto ciascuno una casella con uno zero o un uno.',
      'Four dashed boxes with the weather, joined by arrows, and under each a box with a zero or a one.',
    ),
    t(
      'La catena del tempo e i segni del relè. Sopra le frecce la probabilità di ogni passaggio, accanto a quelle verticali la probabilità del segno.',
      'The chain of the weather and the marks of the relay. Above the arrows the probability of every passage, beside the vertical ones the probability of the mark.',
    ),
    hidden,
  ),
  traliccio: figure(
    t(
      'Dieci colonne di due cerchi, ciascuno collegato ai due della colonna seguente. In basso il nastro 0010111000.',
      'Ten columns of two circles, each joined to the two of the next column. Below, the tape 0010111000.',
    ),
    t(
      'Il reticolo dei dieci giorni. Ogni storia è un percorso da sinistra a destra, e lo spessore di un tratto ne indica la probabilità.',
      'The trellis of the ten days. Every story is a path from left to right, and the thickness of a stretch marks its probability.',
    ),
    trellis,
  ),
  credenze: figure(
    t(
      'La probabilità di pioggia per dieci giorni. Sale con i segnali fino al 76,1% e poi scende.',
      'The probability of rain over ten days. It rises with the signals up to 76.1% and then falls.',
    ),
    t(
      'Ogni notte la catena riporta la probabilità verso un quarto, ogni mattina il segno la corregge.',
      'Every night the chain brings the probability back towards a quarter, every morning the mark corrects it.',
    ),
    beliefs,
  ),
  ripensamento: figure(
    t(
      'Due curve della probabilità di pioggia. Il quarto giorno la prima vale 31%, la seconda 61%.',
      'Two curves of the probability of rain. On the fourth day the first is 31%, the second 61%.',
    ),
    t(
      'Il quarto giorno il relè tacque. I tre segnali seguenti rendono probabile che piovesse già.',
      'On the fourth day the relay was silent. The three signals that followed make it probable that it was already raining.',
    ),
    rethink,
  ),
  storie: figure(
    t(
      'Il nastro e due diari. Il primo ha dieci giorni asciutti e costa 16 bit, il secondo cinque giorni di pioggia e costa 16,2 bit.',
      'The tape and two diaries. The first has ten dry days and costs 16 bits, the second five days of rain and costs 16.2 bits.',
    ),
    t(
      'La storia più probabile e i giorni più probabili. A sta per asciutto, P per pioggia.',
      'The most probable story and the most probable days. D stands for dry, R for rain.',
    ),
    stories,
  ),
  conteggio: figure(
    t(
      'Colonne con la probabilità di avere da zero a dieci giorni di pioggia.',
      'Columns with the probability of having from zero to ten days of rain.',
    ),
    t(
      'Le 1.024 storie raccolte secondo il numero dei giorni di pioggia. La prima colonna contiene una sola storia, le altre ne contengono molte.',
      'The 1,024 stories gathered by the number of days of rain. The first column holds a single story, the others hold many.',
    ),
    counting,
  ),
  riprese: figure(
    t(
      'Una curva che scende da 947 a 909 bit in dodici giri, e una tabella dei due livelli stimati.',
      'A curve falling from 947 to 909 bits in twelve rounds, and a table of the two estimated levels.',
    ),
    t(
      'La regolazione sulle portate del Nilo. I due livelli partono da valori sbagliati e si fermano a 1.097 e 851.',
      'The tuning on the flows of the Nile. The two levels start from wrong values and stop at 1,097 and 851.',
    ),
    rounds,
  ),
  secolo: figure(
    t(
      'Le portate del Nilo con una linea che scende di un gradino dopo il 1898, e sotto una fila di tessere di due colori.',
      'The flows of the Nile with a line that falls by a step after 1898, and below it a row of tiles of two colours.',
    ),
    t(
      'Il livello ricostruito dal modello, che ignorava la data del cambiamento. Le tessere indicano per ogni anno lo stato più probabile.',
      'The level reconstructed by the model, which did not know the date of the change. The tiles show the most probable state for every year.',
    ),
    century,
  ),
  attesa: figure(
    t(
      'La probabilità del livello alto dal 1896 al 1902 secondo due conti. Nel 1899 vale 51% oppure 4%.',
      'The probability of the high level from 1896 to 1902 by two calculations. In 1899 it is 51% or 4%.',
    ),
    t(
      'Il giudizio di chi segue il fiume e quello di chi rilegge il registro. Sotto ogni anno la portata.',
      'The judgement of one who follows the river and of one who rereads the register. Under each year, the flow.',
    ),
    waiting,
  ),
  durate: figure(
    t(
      'Colonne decrescenti con la probabilità delle durate da uno a dieci giorni, a partire dal 30%.',
      'Decreasing columns with the probability of durations from one to ten days, starting from 30%.',
    ),
    t(
      'Durata di una pioggia che ogni notte continua con probabilità 0,7. Ogni colonna è sette decimi della precedente.',
      'Duration of a rain that goes on every night with probability 0.7. Every column is seven tenths of the one before.',
    ),
    lengths,
  ),
  seguito: figure(
    t(
      'Due curve che partono da 0,15. Dopo segnali ripetuti una sale verso 0,22, dopo silenzi ripetuti l’altra scende verso 0,14.',
      'Two curves that start from 0.15. After repeated signals one rises towards 0.22, after repeated silences the other falls towards 0.14.',
    ),
    t(
      'La probabilità di un segnale secondo il numero dei segni uguali che lo precedono. Continua a cambiare a ogni segno, sempre meno.',
      'The probability of a signal by the number of equal marks that precede it. It goes on changing at every mark, less and less.',
    ),
    following,
  ),
};
