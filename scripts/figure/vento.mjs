// Figure del quinto capitolo. Sere, rette e probabilità sono quelle del testo.
// I parametri si ricavano qui dagli stessi conteggi, senza ricopiare i risultati.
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
  oval,
  repeat,
  rect,
  label,
  node,
  figure,
} from './incisione.mjs';

const dash = 'stroke-dasharray="5 5"';
const rust = '#d19573',
  ember = '#513121';
const decimal = (value) => t(String(value).replace('.', ','), String(value)).replace('-', '−');
const nights = [
  [2, 6],
  [4, 8],
  [3, 5],
  [1, 3],
];
const sum = (f) => nights.reduce((s, [x, y]) => s + f(x, y), 0);
const slope = sum((x, y) => x * y) / sum((x) => x * x);
const n = nights.length,
  mx = sum((x) => x) / n,
  my = sum((x, y) => y) / n;
const b = sum((x, y) => (x - mx) * (y - my)) / sum((x) => (x - mx) ** 2),
  a = my - b * mx;
const samples = (from, to, f, k = 120) =>
  Array.from({ length: k + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / k;
    return f(x);
  });
// Assi con le tacche di entrambe le grandezze.
function axes(X, Y, xs, ys, right, top) {
  return (
    line(
      [
        [X(xs[0]), top],
        [X(xs[0]), Y(ys[0])],
        [right, Y(ys[0])],
      ],
      dim,
      1.4,
    ) +
    xs.map((v) => label(X(v), Y(ys[0]) + 23, v, paper, 17)).join('') +
    ys.map((v) => label(X(xs[0]) - 19, Y(v) + 6, v, paper, 17)).join('')
  );
}

// Le stazioni sono disposte secondo la latitudine, arrotondata al decimo di grado.
function meridian() {
  const stations = [
    [t('Dunkerque', 'Dunkirk'), 51.0],
    [t('Parigi', 'Paris'), 48.8],
    ['Évaux', 46.2],
    ['Carcassonne', 43.2],
    ['Montjouy', 41.4],
  ];
  const X = (lat) => 88 + ((51 - lat) * 544) / 9.6,
    Y = (x) => 92 + ((x - 360) / 272) ** 2 * 46;
  return (
    line(
      samples(50, 670, (x) => [x, Y(x)]),
      copper,
      2.4,
    ) +
    line(
      samples(50, 670, (x) => [x, Y(x) + 9]),
      dim,
      1,
    ) +
    stations
      .map(([name, lat], i) => {
        const x = X(lat),
          y = Y(x);
        return (
          line(
            [
              [x, y - 38],
              [x, y + 38],
            ],
            ice,
            1.3,
            dash,
          ) +
          rect(x - 9, y - 6, 18, 12, ember, rust) +
          node(x, y, true, 5) +
          label(x, y - 48, decimal(lat.toFixed(1)) + '°', ice, 18) +
          label(x, y + 61, name, paper, 18) +
          (i
            ? label(
                (x + X(stations[i - 1][1])) / 2,
                Y((x + X(stations[i - 1][1])) / 2) - 13,
                i,
                amber,
                19,
              )
            : '')
        );
      })
      .join('')
  );
}

// Cento zeri in cinque righe. Le sei posizioni alterate sono scelte per la figura.
function zeros() {
  const altered = new Set([7, 23, 41, 58, 66, 92]);
  return (
    repeat(100, (i) => {
      const x = 76 + (i % 20) * 29.4,
        y = 27 + Math.floor(i / 20) * 34,
        on = altered.has(i);
      return (
        rect(x - 12, y - 1, 24, 28, on ? ember : ink, on ? rust : '#5c4a28') +
        label(x, y + 20, on ? 1 : 0, on ? rust : dim, 18)
      );
    }) +
    label(230, 224, t('Vento di forza 2', 'Wind of force 2'), ice, 20) +
    label(500, 224, t('Sei cifre alterate', 'Six altered digits'), rust, 20)
  );
}

// La prima regola passa sotto tutti i punti.
function evenings() {
  const X = (x) => 104 + 112 * x,
    Y = (y) => 205 - 20 * y;
  return (
    axes(X, Y, [0, 1, 2, 3, 4], [0, 2, 4, 6, 8], 590, 24) +
    line(
      [
        [X(0), Y(0)],
        [X(4.25), Y(4.25)],
      ],
      ice,
      2.6,
    ) +
    nights
      .map(
        ([x, y]) =>
          line(
            [
              [X(x), Y(x)],
              [X(x), Y(y)],
            ],
            rust,
            2.2,
            dash,
          ) +
          node(X(x), Y(y), false, 7) +
          label(X(x) + 24, (Y(x) + Y(y)) / 2 + 6, '−' + (y - x), rust, 18),
      )
      .join('') +
    label(638, Y(4.25) + 6, 'w = 1', ice, 20) +
    label(638, 210, t('Vento', 'Wind'), dim, 18) +
    label(190, 38, t('Cifre alterate', 'Altered digits'), dim, 18)
  );
}

// Il lato di ogni quadrato è lo scarto, nella scala verticale del grafico.
function squares() {
  const panel = (left, w, name, c) => {
    const X = (x) => left + 58 * x,
      Y = (y) => 199 - 19 * y;
    const total = sum((x, y) => (w * x - y) ** 2);
    return (
      line(
        [
          [X(0), 28],
          [X(0), Y(0)],
          [X(4.7), Y(0)],
        ],
        dim,
        1.3,
      ) +
      nights
        .map(([x, y]) => {
          const side = Math.abs(w * x - y) * 19,
            top = Math.min(Y(y), Y(w * x));
          return (
            `<rect x="${(X(x) - side).toFixed(2)}" y="${top.toFixed(2)}" width="${side.toFixed(2)}" height="${side.toFixed(2)}" fill="${ember}" fill-opacity=".72" stroke="${rust}" stroke-width="1.3"/>` +
            node(X(x), Y(y), false, 5)
          );
        })
        .join('') +
      line(
        [
          [X(0), Y(0)],
          [X(4.15), Y(4.15 * w)],
        ],
        c,
        2.4,
      ) +
      label(left + 128, 228, name + ' · ' + decimal(total.toFixed(2)), c, 19)
    );
  };
  return (
    panel(52, 2.2, 'w = ' + decimal('2.2'), ice) +
    panel(398, slope, 'w = ' + decimal(slope.toFixed(3)), amber)
  );
}

// Le richieste delle singole sere e il cammino del peso.
function path() {
  const X = (w) => 92 + 268 * (w - 0.9),
    rate = 0.1;
  let w = 1;
  const rows = nights.map(([x, y]) => {
    const before = w;
    w -= rate * (w * x - y) * x;
    return [x, y, before, w];
  });
  return (
    line(
      [
        [X(0.95), 205],
        [X(3.1), 205],
      ],
      dim,
      1.4,
    ) +
    [1, 1.5, 2, 2.5, 3]
      .map(
        (v) =>
          line(
            [
              [X(v), 200],
              [X(v), 210],
            ],
            dim,
            1.4,
          ) + label(X(v), 231, decimal(v), paper, 17),
      )
      .join('') +
    rows
      .map(([x, y, from, to], i) => {
        const h = 40 + 42 * i,
          s = Math.sign(to - from);
        return (
          label(53, h + 6, t('Sera ', 'Evening ') + (i + 1), dim, 17) +
          line(
            [
              [X(from), h],
              [X(to), h],
            ],
            ice,
            2.6,
          ) +
          line(
            [
              [X(to) - 8 * s, h - 5],
              [X(to), h],
              [X(to) - 8 * s, h + 5],
            ],
            ice,
            2.6,
          ) +
          (i < 3
            ? line(
                [
                  [X(to), h + 5],
                  [X(to), h + 37],
                ],
                copper,
                1,
                dash,
              )
            : '') +
          oval(X(y / x), h, 7, 7, bronze, amber, 1.8) +
          label(X(to) + (s > 0 ? 38 : -42), h + (s > 0 ? -7 : 20), decimal(+to.toFixed(4)), ice, 17)
        );
      })
      .join('')
  );
}

// Le due famiglie di rette, con le sere aggiunte in seguito.
function calm() {
  const X = (x) => 104 + 96 * x,
    Y = (y) => 205 - 16.8 * y;
  return (
    axes(X, Y, [0, 1, 2, 3, 4, 5], [0, 2, 4, 6, 8, 10], 612, 22) +
    line(
      [
        [X(0), Y(0)],
        [X(5), Y(5 * slope)],
      ],
      dim,
      2.2,
      dash,
    ) +
    line(
      [
        [X(0), Y(a)],
        [X(5), Y(a + 5 * b)],
      ],
      ice,
      2.8,
    ) +
    nights.map(([x, y]) => node(X(x), Y(y), false, 7)).join('') +
    node(X(0), Y(a), true, 5) +
    label(X(0) + 26, Y(a) - 9, decimal(a.toFixed(0)), ice, 18) +
    label(655, Y(5 * slope) + 6, 'w x', dim, 18) +
    label(655, Y(a + 5 * b) + 12, 'a + b x', ice, 18) +
    label(655, 210, t('Vento', 'Wind'), dim, 18)
  );
}

// Interpolazione di Newton sui quattro punti ordinati.
function cubic() {
  const X = (x) => 104 + 96 * x,
    Y = (y) => 144 - 4.9 * y;
  const f = (x) => {
    const s = x - 1;
    return 3 + 3 * s - 2 * s * (s - 1) + (4 / 3) * s * (s - 1) * (s - 2);
  };
  return (
    line(
      [
        [X(0), 18],
        [X(0), 219],
      ],
      dim,
      1.4,
    ) +
    line(
      [
        [X(0), Y(0)],
        [612, Y(0)],
      ],
      dim,
      1.4,
    ) +
    [-10, 0, 10, 20].map((v) => label(X(0) - 25, Y(v) + 6, decimal(v), paper, 17)).join('') +
    [0, 1, 2, 3, 4, 5].map((v) => label(X(v), 239, v, paper, 17)).join('') +
    line(
      samples(0, 5, (x) => [X(x), Y(f(x))]),
      rust,
      2.8,
    ) +
    line(
      [
        [X(0), Y(a)],
        [X(5), Y(a + 5 * b)],
      ],
      ice,
      2.4,
    ) +
    nights.map(([x, y]) => node(X(x), Y(y), false, 6)).join('') +
    [
      [0, 1],
      [5, 9],
    ]
      .map(
        ([x, y]) =>
          `<path d="M${X(x)} ${Y(y) - 9}l9 9l-9 9l-9 -9Z" fill="${ink}" stroke="${paper}" stroke-width="2.4"/>`,
      )
      .join('') +
    label(X(0) + 39, Y(f(0)) + 6, decimal(f(0)), rust, 18) +
    label(X(5) + 32, Y(f(5)) + 6, decimal(f(5)), rust, 18) +
    label(655, Y(9) + 7, t('Retta', 'Line'), ice, 18) +
    label(655, 239, t('Vento', 'Wind'), dim, 18)
  );
}

// Dieci schede e la probabilità che ciascun impiegato lascia ai due esiti.
function cards() {
  const bar = (y, q, c) =>
    label(97, y + 21, Math.round(100 * q) + '%', c, 21) +
    rect(150, y, 500 * q, 30, sea, ice) +
    rect(150 + 500 * q, y, 500 * (1 - q), 30, bronze, amber);
  return (
    repeat(10, (i) => {
      const x = 124 + i * 48,
        ok = i < 8;
      return (
        rect(x, 25, 38, 52, ok ? sea : bronze, ok ? ice : amber) +
        repeat(3, (j) =>
          line(
            [
              [x + 8, 38 + 12 * j],
              [x + (ok || j !== 1 ? 30 : 16), 38 + 12 * j],
            ],
            ok ? ice : amber,
            2,
          ),
        )
      );
    }) +
    label(320, 104, t('Otto salve', 'Eight saved'), ice, 19) +
    label(553, 104, t('Due perdute', 'Two lost'), amber, 19) +
    bar(126, 0.6, paper) +
    bar(180, 0.99, paper) +
    label(
      360,
      235,
      t('Fiducia dichiarata nella scheda salva', 'Declared confidence in a saved card'),
      dim,
      18,
    )
  );
}

// Minimo del costo sulle ottanta schede, trovato con il metodo di Newton.
const saved = [
  [1, 20],
  [2, 18],
  [3, 18],
  [4, 16],
];
export function logistic() {
  let p = 0,
    q = 0;
  for (let i = 0; i < 40; i++) {
    let g0 = 0,
      g1 = 0,
      h00 = 0,
      h01 = 0,
      h11 = 0;
    for (const [x, k] of saved) {
      const m = 1 / (1 + Math.exp(-p - q * x)),
        v = 20 * m * (1 - m);
      g0 += k - 20 * m;
      g1 += (k - 20 * m) * x;
      h00 += v;
      h01 += v * x;
      h11 += v * x * x;
    }
    const d = h00 * h11 - h01 * h01;
    p += (h11 * g0 - h01 * g1) / d;
    q += (h00 * g1 - h01 * g0) / d;
  }
  return [p, q];
}
function sigmoid() {
  const [p, q] = logistic(),
    X = (x) => 104 + 64 * x,
    Y = (v) => 203 - 172 * v,
    f = (x) => 1 / (1 + Math.exp(-p - q * x));
  return (
    axes(X, Y, [0, 1, 2, 3, 4, 5, 6, 7, 8], [0], 640, 20) +
    [0.5, 1]
      .map(
        (v) =>
          line(
            [
              [X(0), Y(v)],
              [X(8), Y(v)],
            ],
            '#5c4a28',
            1,
            dash,
          ) + label(X(0) - 32, Y(v) + 6, 100 * v + '%', paper, 17),
      )
      .join('') +
    line(
      samples(1, 4, (x) => [X(x), Y(f(x))]),
      ice,
      3,
    ) +
    line(
      samples(4, 8, (x) => [X(x), Y(f(x))]),
      ice,
      2.2,
      dash,
    ) +
    saved.map(([x, k]) => node(X(x), Y(k / 20), false, 7)).join('') +
    node(X(5), Y(f(5)), true, 6) +
    label(X(5) + 47, Y(f(5)) - 7, decimal((100 * f(5)).toFixed(1)) + '%', ice, 19) +
    label(677, 209, t('Vento', 'Wind'), dim, 18)
  );
}

// La campana e il sovraccosto in bit a una e a due larghezze.
function bell() {
  const X = (s) => 360 + 92 * s,
    Y = (v) => 178 - 142 * v,
    f = (s) => Math.exp((-s * s) / 2);
  return (
    line(
      [
        [X(-3.2), Y(0)],
        [X(3.2), Y(0)],
      ],
      dim,
      1.4,
    ) +
    line(
      samples(-3.2, 3.2, (s) => [X(s), Y(f(s))]),
      ice,
      2.8,
    ) +
    [-2, -1, 0, 1, 2]
      .map((s) => {
        const bits = (s * s) / (2 * Math.LN2),
          c = s ? amber : ice;
        return (
          line(
            [
              [X(s), Y(0)],
              [X(s), Y(f(s))],
            ],
            c,
            1.4,
            dash,
          ) +
          node(X(s), Y(f(s)), !s, 6) +
          label(
            X(s),
            203,
            s ? (s < 0 ? '−' : '+') + (Math.abs(s) > 1 ? 2 : '') + 'σ' : 'ŷ',
            paper,
            19,
          ) +
          label(X(s), 231, s ? '+' + decimal(bits.toFixed(3)) : '0', c, 19)
        );
      })
      .join('') +
    label(676, 231, 'bit', dim, 18)
  );
}

export const winds = {
  meridiano: figure(
    t(
      'Cinque stazioni, da Dunkerque a Montjouy, dividono il meridiano in quattro archi.',
      'Five stations, from Dunkirk to Montjouy, divide the meridian into four arcs.',
    ),
    t(
      'Le cinque stazioni del meridiano di Francia e i quattro archi misurati. I rettangoli rossi indicano, fuori scala, il piccolo errore che Legendre ammise in ogni latitudine.',
      'The five stations on the meridian of France and the four arcs measured. The red rectangles indicate, not to scale, the small error that Legendre allowed in every latitude.',
    ),
    meridian,
  ),
  zeri: figure(
    t(
      'Cento caselle con novantaquattro zeri e sei uni.',
      'A hundred cells with ninety-four zeros and six ones.',
    ),
    t(
      'La prima serie ricevuta a Mneme. Dal faro sono partiti soltanto zeri, perciò ogni uno rivela un’alterazione. Le posizioni sono scelte per il disegno.',
      'The first series received at Mneme. Only zeros left the lighthouse, so every one reveals an alteration. The positions are chosen for the drawing.',
    ),
    zeros,
  ),
  sere: figure(
    t(
      'Quattro punti sopra la retta di peso uno, con scarti −2, −4, −2 e −4.',
      'Four points above the line of weight one, with residuals −2, −4, −2 and −4.',
    ),
    t(
      'Le quattro sere e la prima regola del contabile. I tratti verticali misurano di quanto la previsione è inferiore al conteggio.',
      'The four evenings and the clerk’s first rule. The vertical strokes show by how much the prediction falls short of the count.',
    ),
    evenings,
  ),
  quadrati: figure(
    t(
      'Quadrati costruiti sugli scarti per i pesi 2,2 e 2,067. Le somme sono 6,40 e 5,87.',
      'Squares built on the residuals for weights 2.2 and 2.067. The sums are 6.40 and 5.87.',
    ),
    t(
      'Il lato di ogni quadrato è uno scarto. A sinistra gli scarti positivi e negativi si compensano. A destra l’area complessiva è la più piccola che si possa ottenere con una retta per l’origine.',
      'The side of each square is a residual. On the left positive and negative residuals cancel. On the right the total area is the smallest that a line through the origin can give.',
    ),
    squares,
  ),
  passi: figure(
    t(
      'Il peso passa da 1 a 1,8, 2,12, 1,712 e 1,8408 nel corso di quattro sere.',
      'The weight passes from 1 to 1.8, 2.12, 1.712 and 1.8408 in the course of four evenings.',
    ),
    t(
      'Il cammino del peso con tasso 0,1. Il disco di ciascuna riga indica il peso che avrebbe previsto esattamente quella sera. Ogni freccia si muove verso il proprio disco. Nella seconda sera lo oltrepassa.',
      'The path of the weight with learning rate 0.1. The disc in each row marks the weight that would have predicted that evening exactly. Every arrow moves towards its own disc. On the second evening it goes past it.',
    ),
    path,
  ),
  calma: figure(
    t(
      'Quattro punti, una retta per l’origine e una retta che parte da due cifre.',
      'Four points, a line through the origin and a line that starts from two digits.',
    ),
    t(
      'Le due rette migliori delle rispettive famiglie. Quella tratteggiata deve passare per l’origine. L’altra prevede due cifre alterate anche in assenza di vento.',
      'The best line of each family. The dashed one must pass through the origin. The other predicts two altered digits even in the absence of wind.',
    ),
    calm,
  ),
  cubica: figure(
    t(
      'La curva di terzo grado passa per i quattro punti e scende a −12 con vento 0 e sale a 23 con vento 5.',
      'The third-degree curve passes through the four points, falls to −12 at wind 0 and rises to 23 at wind 5.',
    ),
    t(
      'La curva dell’impiegato e la retta del contabile. I dischi sono le sere usate per costruirle, i rombi le due sere successive. Fra una e quattro la curva rispetta ogni conteggio.',
      'The assistant’s curve and the clerk’s line. The discs are the evenings used to build them, the diamonds the two that followed. Between one and four the curve respects every count.',
    ),
    cubic,
  ),
  schede: figure(
    t(
      'Otto schede salve e due perdute. Le due barre dividono la probabilità in 60 e 40 e in 99 e 1.',
      'Eight cards saved and two lost. The two bars divide the probability into 60 and 40, and into 99 and 1.',
    ),
    t(
      'Le dieci schede di una sera di forza 4 e le previsioni dei due impiegati. La parte ambra è la probabilità lasciata alla perdita della scheda. Nella seconda barra è appena visibile.',
      'The ten cards of an evening of force 4 and the predictions of the two assistants. The amber part is the probability left to the loss of the card. In the second bar it is barely visible.',
    ),
    cards,
  ),
  sigmoide: figure(
    t(
      'La fiducia nella scheda salva diminuisce con il vento e vale il 64,1% a forza 5.',
      'Confidence in a saved card decreases with the wind and is 64.1% at force 5.',
    ),
    t(
      'La regressione logistica sulle ottanta schede. I dischi ambra sono le frequenze osservate. Oltre forza 4 la curva è tratteggiata, poiché nessuna scheda la conferma.',
      'Logistic regression on the eighty cards. The amber discs are the observed frequencies. Beyond force 4 the curve is dashed, since no card confirms it.',
    ),
    sigmoid,
  ),
  campana: figure(
    t(
      'Campana centrata sulla previsione. Il costo aumenta di 0,721 bit a una larghezza e di 2,885 a due.',
      'Bell curve centred on the prediction. The cost rises by 0.721 bits at one width and by 2.885 at two.',
    ),
    t(
      'La legge degli errori attorno alla previsione. In basso si legge il costo in bit che ciascuno scarto aggiunge a quello di una previsione esatta. Raddoppiando lo scarto il costo aggiunto quadruplica.',
      'The law of errors around the prediction. Below is the cost in bits that each residual adds to that of an exact prediction. When the residual doubles, the added cost is four times as great.',
    ),
    bell,
  ),
};
