// Figure del settimo capitolo. Le curve usano i registri veri e le funzioni del laboratorio.
import {
  ahead,
  chance,
  echo,
  follow,
  fractional,
  late,
  leap,
  levels,
  mean,
  orders,
  share,
  storage,
  strangers,
  today,
} from '../../assets/percorso/serie.js';
import { nile, sunspots } from '../../assets/common/annali.js';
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
export const round = (v, k = 3) => decimal(Number(v.toFixed(k)));
export const span = (a, b, y, c, w = 1.4, extra) =>
  line(
    [
      [a, y],
      [b, y],
    ],
    c,
    w,
    extra,
  );
export const upright = (x, a, b, c, w = 1.4, extra) =>
  line(
    [
      [x, a],
      [x, b],
    ],
    c,
    w,
    extra,
  );

// A sinistra un pendolo misurato male, a destra un pendolo colpito dai piselli.
export function pendulums() {
  const { normal } = chance(1911);
  const steady = range(61, (i) => Math.sin((2 * Math.PI * i) / 12)),
    marks = steady.map((v) => v + 0.32 * normal());
  let [a, b] = [0, 1];
  const struck = range(61, () => {
    const next = 1.7 * b - 0.965 * a + 0.13 * normal();
    [a, b] = [b, next];
    return next;
  });
  const top = Math.max(...struck.map(Math.abs));
  const bob = (x, side) =>
    span(x - 22, x + 22, 40, dim, 3) +
    line(
      [
        [x, 40],
        [x + 16 * side, 104],
      ],
      paper,
      1.6,
    ) +
    oval(x + 17 * side, 112, 10, 10, bronze, amber, 1.8);
  const panel = (x, values, c) =>
    span(x, x + 250, 172, dim, 1.2) +
    curve(
      values.map((v, i) => [x + (250 * i) / 60, 172 - 30 * v]),
      c,
      2,
    );
  return (
    bob(72, 1) +
    panel(72, steady, ice) +
    marks.map((v, i) => (i % 3 ? '' : node(72 + (250 * i) / 60, 172 - 30 * v, false, 3))).join('') +
    label(222, 66, t('Letture imprecise', 'Imprecise readings'), amber, 17) +
    label(222, 92, t('Il moto resta regolare', 'The motion stays regular'), ice, 16) +
    upright(360, 34, 216, faint, 1.2) +
    bob(414, 1) +
    [
      [470, 70],
      [492, 92],
      [506, 62],
    ]
      .map(
        ([x, y]) => oval(x, y, 4, 4, sea, ice, 1.4) + arrow(x - 4, y + 5, x - 22, y + 20, dim, 1.2),
      )
      .join('') +
    panel(
      398,
      struck.map((v) => (1.35 * v) / top),
      ice,
    ) +
    label(600, 62, t('Colpi di piselli', 'Blows from peas'), amber, 17) +
    label(600, 118, t('Il moto stesso cambia', 'The motion itself changes'), ice, 16)
  );
}

function float() {
  return (
    rect(70, 60, 250, 150, ink, dim) +
    rect(72, 142, 246, 66, sea, ice) +
    span(52, 338, 100, amber, 1.8, dash) +
    label(376, 106, t('Segno', 'Mark'), amber, 17) +
    oval(196, 138, 26, 10, bronze, amber, 1.8) +
    line(
      [
        [196, 128],
        [240, 52],
        [330, 52],
      ],
      paper,
      2,
    ) +
    rect(326, 36, 34, 32, bronze, amber) +
    arrow(400, 52, 364, 52, ice, 2.2) +
    label(462, 58, t('Condotta', 'Conduit'), ice, 17) +
    upright(100, 100, 142, rust, 2) +
    label(126, 126, '−5', rust, 18) +
    label(556, 100, t('Sera', 'Evening'), dim, 16) +
    label(650, 100, t('Mattino', 'Morning'), dim, 16) +
    cell(520, 116, 72, 40, '−5', 0, 20) +
    arrow(596, 136, 612, 136, dim) +
    cell(616, 116, 72, 40, '−3', 1, 20) +
    label(604, 192, t('Ne resta il 60%', '60% of it is left'), paper, 17)
  );
}

export function correlograms() {
  const bars = (x, values, c, name, fill) =>
    span(x, x + 270, 188, dim) +
    values
      .map(
        (v, k) =>
          (v
            ? rect(x + 16 + 52 * k, 188 - 190 * v, 30, 190 * v, fill, c)
            : node(x + 31 + 52 * k, 188, c === ice, 4)) +
          label(x + 31 + 52 * k, 180 - 190 * v - (v ? 0 : 4), round(v), c, 16) +
          label(x + 31 + 52 * k, 212, k + 1, paper, 16),
      )
      .join('') +
    label(x + 190, 58, name, c, 17);
  return (
    bars(
      58,
      range(5, (k) => share ** (k + 1)),
      ice,
      t('Valvola, φ = 0,6', 'Valve, φ = 0.6'),
      sea,
    ) +
    bars(
      398,
      range(5, (k) => (k ? 0 : late(0.5))),
      amber,
      t('Registro, θ = 0,5', 'Ledger, θ = 0.5'),
      bronze,
    ) +
    label(360, 238, t('Giorni di distanza', 'Days apart'), dim, 15)
  );
}

const pairShown = 7;
function strangersPlate() {
  const { levels: pair, apparent, real, steps } = strangers(pairShown);
  const all = pair.flat(),
    lo = Math.min(...all),
    hi = Math.max(...all);
  const X = (i) => 62 + (330 * i) / 99,
    Y = (v) => 196 - (150 * (v - lo)) / (hi - lo);
  const dots = steps[0].map((v, i) => [v, steps[1][i]]);
  const tally = [-1, 1].flatMap((a) =>
    [-1, 1].map((b) => [a, b, dots.filter(([p, q]) => p === a && q === b).length]),
  );
  return (
    axes(62, 200, 336, 162) +
    pair
      .map((p, j) =>
        curve(
          p.map((v, i) => [X(i), Y(v)]),
          j ? amber : ice,
          2.2,
        ),
      )
      .join('') +
    label(230, 228, t('Cento giorni', 'A hundred days'), dim, 16) +
    label(230, 32, t('Livelli, r = ', 'Levels, r = ') + round(apparent, 2), paper, 17) +
    upright(430, 34, 216, faint, 1.2) +
    label(576, 32, t('Variazioni, r = ', 'Changes, r = ') + round(real, 2), paper, 17) +
    tally
      .map(([a, b, n]) => cell(a < 0 ? 492 : 580, b < 0 ? 134 : 70, 80, 56, n, a === b ? 1 : 0, 21))
      .join('') +
    label(532, 216, '−1', ice, 17) +
    label(620, 216, '+1', ice, 17) +
    label(466, 104, '+1', amber, 17) +
    label(466, 168, '−1', amber, 17)
  );
}

export const spotted = { from: 1749, turn: 1924 };
function spots() {
  const from = 49,
    values = sunspots.slice(from),
    X = (year) => 62 + (600 * (year - 1749)) / 259,
    Y = (v) => 190 - (138 * v) / 200;
  return (
    axes(62, 190, 604, 152) +
    curve(
      values.slice(0, 176).map((v, i) => [X(1749 + i), Y(v)]),
      ice,
      1.8,
    ) +
    curve(
      values.slice(175).map((v, i) => [X(1924 + i), Y(v)]),
      amber,
      1.8,
    ) +
    upright(X(1924.5), 34, 190, dim, 1.4, dash) +
    [1749, 1800, 1850, 1900, 1950, 2000]
      .map((y) => label(X(y) + (y === 1749 ? 8 : 0), 214, y, paper, 16))
      .join('') +
    [0, 100, 200].map((v) => label(40, Y(v) + 6, v, paper, 15)).join('') +
    label(
      270,
      38,
      t('Regolazione, errore ', 'Fitting, error ') + round(orders[2].error, 1),
      ice,
      17,
    ) +
    label(X(1967), 30, t('Prova, ', 'Trial, ') + round(orders[2].trial, 1), amber, 17)
  );
}

function lengths() {
  const Y = (v) => 192 - (150 * (v - 1000)) / 250;
  return (
    span(80, 660, 192, dim) +
    orders
      .map((o, p) => {
        const x = 104 + 92 * p,
          best = p === 2;
        return (
          rect(x, Y(o.total), 58, 192 - Y(o.total), best ? sea : ink, best ? ice : dim) +
          rect(x, Y(o.total), 58, (150 * o.description) / 250, bronze, amber) +
          label(x + 29, Y(o.total) - 10, thousands(Math.round(o.total)), best ? ice : paper, 18) +
          label(x + 29, 218, p, best ? ice : paper, 18)
        );
      })
      .join('') +
    label(
      440,
      48,
      t('In ambra la descrizione del modello', 'In amber, the description of the model'),
      amber,
      16,
    ) +
    label(380, 240, t('Anni precedenti usati', 'Preceding years used'), dim, 15)
  );
}

function reservoir() {
  const { path, size } = storage(nile),
    hi = Math.max(...path),
    X = (i) => 70 + (510 * i) / 100,
    Y = (v) => 196 - (148 * v) / hi;
  return (
    axes(70, 196, 516, 164) +
    curve(
      path.map((v, i) => [X(i), Y(v)]),
      ice,
    ) +
    span(X(28), 612, Y(hi), dim, 1.2, dash) +
    upright(606, Y(hi), 196, amber, 2) +
    span(599, 613, Y(hi), amber, 2) +
    span(599, 613, 196, amber, 2) +
    label(660, 114, thousands(Math.round(size)), amber, 20) +
    label(660, 136, '10⁸ m³', amber, 15) +
    node(X(28), Y(hi), false, 6) +
    label(X(28), 34, '1898', amber, 17) +
    [
      [0, '1870'],
      [50, '1920'],
      [100, '1970'],
    ]
      .map(([i, s]) => label(X(i), 220, s, paper, 16))
      .join('') +
    label(262, 178, t('Il serbatoio si riempie', 'The reservoir fills'), dim, 16) +
    label(476, 72, t('Il serbatoio si vuota', 'The reservoir empties'), dim, 16)
  );
}

function fractions() {
  const rowOf = (y, d, tone) => {
    const w = fractional(d, 6);
    return (
      label(96, y + 26, 'd = ' + decimal(d), tone === 2 ? amber : tone ? ice : paper, 18) +
      w.map((v, k) => cell(156 + 86 * k, y, 80, 40, round(v), v ? tone : 3, 18)).join('') +
      (d % 1 ? label(692, y + 26, '…', amber, 20) : '')
    );
  };
  return (
    range(6, (k) =>
      label(
        196 + 86 * k,
        40,
        k
          ? t(k + (k > 1 ? ' giorni' : ' giorno'), k + (k > 1 ? ' days' : ' day'))
          : t('Oggi', 'Today'),
        dim,
        15,
      ),
    ).join('') +
    rowOf(56, 0, 0) +
    rowOf(112, 0.4, 2) +
    rowOf(168, 1, 1)
  );
}

function decay() {
  const X = (k) => 80 + 250 * Math.log10(k),
    Y = (v) => 40 - 38 * Math.log10(v),
    ks = range(61, (i) => 10 ** ((2 * i) / 60)),
    smooth = (k) => {
      const a = Math.floor(k),
        u = k - a;
      return Math.exp((1 - u) * Math.log(echo(0.4, a)) + u * Math.log(echo(0.4, a + 1)));
    };
  const drop = ks.filter((k) => (2 / 3) ** k > 7e-5);
  return (
    axes(80, 196, 540, 164) +
    curve(
      ks.map((k) => [X(k), Y(smooth(k))]),
      amber,
    ) +
    curve(
      drop.map((k) => [X(k), Y((2 / 3) ** k)]),
      ice,
    ) +
    [1, 10, 100]
      .map((k) => label(X(k), 220, k, paper, 16) + node(X(k), Y(echo(0.4, k)), false, 5))
      .join('') +
    [
      [1, '1'],
      [0.01, t('0,01', '0.01')],
      [0.0001, t('0,0001', '0.0001')],
    ]
      .map(([v, s]) => label(48, Y(v) + 6, s, paper, 15))
      .join('') +
    label(X(100) + 36, Y(echo(0.4, 100)) + 6, round(echo(0.4, 100)), amber, 17) +
    label(470, 44, t('Differenza d = 0,4', 'Difference d = 0.4'), amber, 17) +
    label(232, 150, t('Valvola', 'Valve'), ice, 17) +
    label(650, 220, t('Giorni', 'Days'), dim, 15)
  );
}

function fans() {
  const Y = (v) => 150 - 9.4 * v,
    panel = (x, phi, c, fill, name) => {
      const X = (h) => x + 23 * h,
        at = range(13, (h) => (h ? ahead(phi, h) : { value: today, error: 0 }));
      const band = [
        ...at.map((a, h) => [X(h), Y(a.value + 2 * a.error)]),
        ...at.map((a, h) => [X(h), Y(a.value - 2 * a.error)]).toReversed(),
      ];
      return (
        '<path d="M' +
        band.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') +
        'Z" fill="' +
        fill +
        '" fill-opacity=".7"/>' +
        axes(x, 206, 284, 176) +
        span(x, x + 280, Y(0), dim, 1.2, dash) +
        curve(
          at.map((a, h) => [X(h), Y(a.value)]),
          c,
        ) +
        node(x, Y(today), c === ice, 6) +
        [1, 6, 12].map((h) => label(X(h), 230, h, paper, 16)).join('') +
        label(x + 146, 24, name, c, 17)
      );
    };
  return (
    panel(64, share, ice, sea, t('Valvola funzionante', 'Valve working')) +
    panel(400, 1, amber, bronze, t('Valvola bloccata', 'Valve stuck')) +
    label(38, Y(0) + 5, '0', paper, 15) +
    label(38, Y(4) + 5, '4', paper, 15)
  );
}

export const between = 1 / (1 + share * share);
function trials() {
  const hidden = [3, 7, 10],
    strip = (y, off) =>
      range(14, (i) =>
        off(i)
          ? cell(196 + 34 * i, y, 30, 36, '?', 2, 18)
          : rect(196 + 34 * i, y, 30, 36, sea, ice),
      ).join('');
  return (
    label(104, 76, t('Giorni a caso', 'Days at random'), amber, 17) +
    strip(52, (i) => hidden.includes(i)) +
    label(
      434,
      118,
      t('Fra due giorni noti l’errore tipico è ', 'Between two known days the typical error is ') +
        round(Math.sqrt(between)),
      amber,
      17,
    ) +
    label(104, 172, t('Giorni finali', 'Final days'), ice, 17) +
    strip(148, (i) => i > 10) +
    label(
      434,
      214,
      t(
        'Il giorno che segue si prevede con errore 1',
        'The day that follows is predicted with error 1',
      ),
      ice,
      17,
    )
  );
}

function twoHeights() {
  const X = (i) => 70 + (596 * i) / 99,
    Y = (v) => 196 - (160 * (v - 400)) / 1000,
    [a, b] = levels.map(mean);
  return (
    axes(70, 196, 604, 166) +
    curve(
      nile.map((v, i) => [X(i), Y(v)]),
      dim,
      1.6,
    ) +
    nile.map((v, i) => node(X(i), Y(v), i < leap ? false : true, 2.6)).join('') +
    span(X(0), X(leap - 0.5), Y(a), amber, 2.6) +
    span(X(leap - 0.5), X(99), Y(b), ice, 2.6) +
    label(X(33), Y(a) - 8, thousands(Math.round(a)), amber, 18) +
    label(X(99) + 26, Y(b) + 6, round(b, 0), ice, 18) +
    [
      [0, 1871],
      [27, 1898],
      [59, 1930],
      [99, 1970],
    ]
      .map(([i, s]) => label(X(i), 220, s, paper, 16))
      .join('') +
    [500, 1000].map((v) => label(42, Y(v) + 6, thousands(v), paper, 15)).join('')
  );
}
export const fortnight = follow(share);

export const cisterns = {
  piselli: figure(
    t(
      'Due pendoli con le loro curve. A sinistra i punti si dispongono attorno a un’onda regolare, a destra l’onda cambia ampiezza e passo.',
      'Two pendulums with their curves. On the left the points lie about a regular wave, on the right the wave changes in height and pace.',
    ),
    t(
      'I due casi distinti da Yule. L’errore di lettura si aggiunge a un moto che lo ignora. L’urto entra nel moto e ne modifica tutto il seguito.',
      'The two cases distinguished by Yule. An error of reading is added to a motion that ignores it. A blow enters the motion and alters all that follows.',
    ),
    pendulums,
  ),
  galleggiante: figure(
    t(
      'Sezione di una cisterna con un galleggiante collegato alla valvola della condotta. L’acqua è cinque centimetri sotto il segno.',
      'Section of a cistern with a float linked to the valve of the conduit. The water is five centimetres below the mark.',
    ),
    t(
      'La cisterna di Helion-9. La sera mancano cinque centimetri, al mattino tre. I prelievi del giorno aggiungeranno uno scarto nuovo.',
      'The cistern of Helion-9. In the evening five centimetres are missing, in the morning three. The withdrawals of the day will add a new deviation.',
    ),
    float,
  ),
  correlogrammi: figure(
    t(
      'Due serie di barre. A sinistra si riducono gradualmente, a destra ne compare una sola.',
      'Two sets of bars. On the left they shrink gradually, on the right only one appears.',
    ),
    t(
      'Le correlazioni secondo la distanza. La valvola lascia una traccia che si attenua, il ritardo del registro una traccia che cessa dopo un giorno.',
      'The correlations by distance. The valve leaves a trace that fades, the delay of the ledger one that ceases after a day.',
    ),
    correlograms,
  ),
  sorelle: figure(
    t(
      'Due linee che salgono insieme per cento giorni e una tabella con i quattro casi delle loro variazioni.',
      'Two lines rising together over a hundred days, and a table with the four cases of their changes.',
    ),
    t(
      'La settima coppia del laboratorio. I livelli sembrano legati. Le novantanove variazioni si distribuiscono fra i quattro casi quasi in parti uguali.',
      'The seventh pair of the lab. The levels seem bound together. The ninety-nine changes fall into the four cases in almost equal parts.',
    ),
    strangersPlate,
  ),
  macchie: figure(
    t(
      'Numero annuo delle macchie solari dal 1749 al 2008, con una linea verticale dopo il 1924.',
      'Yearly number of sunspots from 1749 to 2008, with a vertical line after 1924.',
    ),
    t(
      'Le macchie solari. Due anni precedenti bastano a prevedere il successivo. L’errore tipico è di 15,3 sugli anni usati da Yule e di 20,8 sugli ottantaquattro venuti dopo.',
      'The sunspots. Two preceding years are enough to predict the next. The typical error is 15.3 over the years used by Yule and 20.8 over the eighty-four that came after.',
    ),
    spots,
  ),
  ordini: figure(
    t(
      'Sei colonne per zero, uno, due, tre, quattro e cinque anni precedenti. La terza è la più bassa.',
      'Six columns for zero, one, two, three, four and five preceding years. The third is the lowest.',
    ),
    t(
      'Bit necessari per 171 anni di macchie solari, compresa la descrizione dei numeri del modello. Le colonne partono da 1.000.',
      'Bits needed for 171 years of sunspots, including the description of the numbers of the model. The columns start from 1,000.',
    ),
    lengths,
  ),
  serbatoio: figure(
    t(
      'Una curva che sale fino al 1898 e poi scende fino al 1970. Una graffa ne misura l’altezza, 4.995.',
      'A curve that rises until 1898 and then falls until 1970. A bracket measures its height, 4,995.',
    ),
    t(
      'L’acqua in un serbatoio che riceva il Nilo e ne restituisca ogni anno la media del secolo. L’altezza della curva è la capienza necessaria.',
      'The water in a reservoir that receives the Nile and gives back every year the mean of the century. The height of the curve is the capacity needed.',
    ),
    reservoir,
  ),
  decimi: figure(
    t(
      'Tre file di caselle con i pesi di oggi e dei cinque giorni precedenti, per d uguale a 0, 0,4 e 1.',
      'Three rows of boxes with the weights of today and of the five preceding days, for d equal to 0, 0.4 and 1.',
    ),
    t(
      'I pesi di una differenza. Per d intero si arrestano. Per d = 0,4 continuano, sempre più piccoli, fino all’inizio della serie.',
      'The weights of a difference. For a whole d they stop. For d = 0.4 they go on, ever smaller, back to the beginning of the series.',
    ),
    fractions,
  ),
  lontano: figure(
    t(
      'Due curve in scala logaritmica che partono insieme. Una scende diritta, l’altra precipita.',
      'Two curves on a logarithmic scale that start together. One falls in a straight line, the other plunges.',
    ),
    t(
      'La correlazione fra due misure secondo la distanza, in scala logaritmica. A cento giorni la valvola non lascia nulla e la differenza frazionaria lascia 0,267.',
      'The correlation between two measurements by distance, on a logarithmic scale. At a hundred days the valve leaves nothing and the fractional difference leaves 0.267.',
    ),
    decay,
  ),
  ventaglio: figure(
    t(
      'Due previsioni a dodici giorni con la loro fascia. A sinistra la fascia si ferma, a destra continua ad allargarsi.',
      'Two forecasts twelve days ahead with their bands. On the left the band stops, on the right it goes on widening.',
    ),
    t(
      'La previsione partendo da quattro centimetri sopra il segno. La fascia comprende due errori tipici per parte.',
      'The forecast starting from four centimetres above the mark. The band covers two typical errors on each side.',
    ),
    fans,
  ),
  ammanchi: figure(
    t(
      'Due strisce di quattordici giorni. Nella prima i giorni nascosti sono sparsi, nella seconda sono gli ultimi tre.',
      'Two strips of fourteen days. In the first the hidden days are scattered, in the second they are the last three.',
    ),
    t(
      'Due modi di mettere alla prova una previsione. Nascondere giorni sparsi lascia al modello anche il giorno seguente, che nell’uso non avrebbe.',
      'Two ways of testing a prediction. Hiding scattered days leaves the model the following day as well, which in use it would not have.',
    ),
    trials,
  ),
  portate: figure(
    t(
      'Le portate annue del Nilo dal 1871 al 1970, con una media di 1.098 fino al 1898 e di 850 in seguito.',
      'The yearly flows of the Nile from 1871 to 1970, with a mean of 1,098 up to 1898 and of 850 afterwards.',
    ),
    t(
      'Il Nilo ad Assuan, in centinaia di milioni di metri cubi l’anno. Le due medie sono calcolate prima e dopo la fine del 1898.',
      'The Nile at Aswan, in hundreds of millions of cubic metres a year. The two means are calculated before and after the end of 1898.',
    ),
    twoHeights,
  ),
};
