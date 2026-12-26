import { agree, locale, minus } from './i18n/locale.js';
import { copy } from './i18n/prove.js';
import { encode } from './experiments.js';

const fmt = (x, n = 3) =>
  minus(Number(x.toFixed(n)).toLocaleString(locale, { maximumFractionDigits: n }));
const pct = (x) => fmt(100 * x, 2) + '%';
const A = 'var(--gold)',
  B = 'var(--cyan)',
  T = 'var(--ink)',
  M = 'var(--muted)',
  R = 'var(--red)',
  F = 'var(--surface)';
const svg = (d, c, w = 2, dash = '') =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linecap="round" fill="none"/>`;
const dot = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${F}" stroke-width="1"/>`;
const txt = (x, y, str, c = T, anchor = 'middle', size = 18) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${c}" font-family="var(--sans)" font-weight="600">${str}</text>`;
const list = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const plot = (n, x, y, f, c) =>
  svg(
    list(n + 1, (i) => (i ? 'L' : 'M') + x(i) + ' ' + y(f(i))),
    c,
    3,
  );
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
export const error3 = (p) => p * p * (3 - 2 * p);
export const loss = (w) => (2 * w - 6) ** 2 / 2;
export const cost = (w, v) => -Math.log2(sigmoid(v * sigmoid(0.8 * w)));

const trials = Array.from({ length: 100 }, (_, i) => ({
  a: i < 80,
  active: i < 8 || (i >= 80 && i < 86),
}));
const rows = encode('010101010101');

// Ogni prova restituisce un disegno, una lettura testuale e un calcolo verificabile.
export const demos = {
  inferenza: {
    label: copy.referenceGroup,
    choices: [copy.all, copy.dryOnly, copy.signalsOnly, copy.quietOnly],
    show(i) {
      const keep = [() => true, (b) => b.a, (b) => b.active, (b) => !b.active][i];
      const set = trials.filter(keep),
        k = set.filter((b) => (i === 1 ? b.active : b.a)).length;
      const diagram =
        txt(36, 29, 'A', A) +
        txt(36, 191, 'B', B) +
        svg('M63 155H493', M, 1) +
        trials
          .map((b, j) => {
            const x = 75 + (j % 20) * 21.35,
              y = 27 + Math.floor(j / 20) * 35 + (b.a ? 0 : 14);
            return (
              `<g opacity="${keep(b) ? 1 : 0.15}">` +
              dot(x, y, 9, b.a ? A : B) +
              (b.active ? svg('M' + (x - 5) + ' ' + y + 'h10m-5 -5v10', F, 2.7) : '') +
              '</g>'
            );
          })
          .join('');
      return {
        diagram,
        body: [copy.wholeSample, copy.withinDryGroup, copy.signalTrials, copy.silentTrials][i],
        calc:
          (i === 1 ? copy.signals : copy.dryCount) +
          ' · ' +
          k +
          ' / ' +
          set.length +
          ' ≈ ' +
          pct(k / set.length),
      };
    },
  },
  compressione: {
    label: copy.symbolsRead,
    min: 1,
    max: 12,
    step: 1,
    start: 1,
    unit: '',
    show(n) {
      const s = rows[n - 1],
        prev = rows[n - 2] || { low: 0, high: 1 };
      const split = prev.low + (prev.high - prev.low) * s.p;
      const x = 44 + 432 * s.p;
      const line = svg('M44 76H' + x, A, 16) + svg('M' + x + ' 76H476', B, 16);
      const left = s.v ? x : 44,
        right = s.v ? 476 : x;
      return {
        diagram:
          txt(260, 30, s.sequence, T, 'middle', 22) +
          line +
          txt(44, 55, '0 · ' + pct(s.p), A, 'start') +
          txt(476, 55, '1 · ' + pct(1 - s.p), B, 'end') +
          svg('M' + left + ' 88L44 152M' + right + ' 88L476 152', M, 2, '4 4') +
          svg('M44 163H476', s.v ? B : A, 15) +
          txt(36, 203, fmt(s.low, 6), T, 'start') +
          txt(484, 203, fmt(s.high, 6), T, 'end'),
        body:
          copy.theSplitIsAt +
          fmt(split, 6) +
          copy.nextComes +
          s.v +
          copy.withProbability +
          pct(s.v ? 1 - s.p : s.p) +
          copy.belowIsAMagnifiedViewOf +
          fmt(s.cost) +
          copy.bits,
        calc: agree(copy.width + fmt(s.high - s.low, 6) + copy.totalCost + fmt(s.total) + ' bit'),
      };
    },
  },
  comunicazione: {
    label: copy.bitFlipRisk,
    min: 0,
    max: 100,
    step: 1,
    start: 10,
    unit: '%',
    modes: [copy.independentErrors, copy.sharedFault],
    show(v, m) {
      const f = m ? (p) => p : error3;
      const x = (t) => 58 + 4.05 * t,
        y = (t) => 183 - 152 * t;
      const q = f(v / 100);
      return {
        diagram:
          svg('M58 31V183H463M58 107H463M260.5 31V183', M, 1, '4 5') +
          txt(52, 36, '100%', T, 'end', 16) +
          txt(52, 112, '50%', T, 'end', 16) +
          txt(58, 207, '0%') +
          txt(261, 207, '50%') +
          txt(463, 207, '100%') +
          svg('M58 183L463 31', A, 3) +
          plot(100, x, y, (i) => f(i / 100), B) +
          svg('M' + x(v) + ' 183V' + y(q), M, 1.5, '3 4') +
          dot(x(v), y(v / 100), 8, A) +
          dot(x(v), y(q), 5, B),
        body:
          copy.horizontallyTheRiskOfACopy +
          (m
            ? copy.theFaultHitsAllCopiesTogether
            : v === 0 || v === 50 || v === 100
              ? copy.theTwoRisksAreEqualHere
              : v < 50
                ? copy.votingReducesErrors
                : copy.directVotingAmplifiesErrors),
        calc: copy.oneCopy + v + copy.vote + pct(q),
      };
    },
  },
  apprendimento: {
    label: copy.digitsPerDegree,
    min: 0,
    max: 6,
    step: 0.1,
    start: 1,
    unit: '',
    show(w) {
      const x = (t) => 44 + 72 * t,
        y = (v) => 183 - 8.5 * v,
        g = 4 * w - 12,
        a = loss(w);
      const l = Math.max(0, w - 0.85),
        r = Math.min(6, w + 0.85);
      return {
        diagram:
          svg('M44 24V183H476M260 23V183', M, 1.3, '4 5') +
          plot(
            60,
            (i) => x(i / 10),
            y,
            (i) => loss(i / 10),
            B,
          ) +
          svg('M' + x(l) + ' ' + y(a + g * (l - w)) + 'L' + x(r) + ' ' + y(a + g * (r - w)), A, 3) +
          dot(x(w), y(a), 7, A) +
          txt(35, 36, '18', T, 'end') +
          txt(44, 211, '0') +
          txt(260, 211, '3') +
          txt(476, 211, '6') +
          txt(260, 29, copy.lossOfTheEvening),
        body:
          copy.onTheHorizontalAxisTheWeight +
          (g === 0
            ? copy.theTangentIsHorizontalThisEvening
            : g < 0
              ? copy.theAmberStraightDownToThe
              : copy.theAmberStraightRisesToThe),
        calc: copy.prediction + fmt(2 * w) + copy.loss + fmt(a) + copy.slope + fmt(g),
      };
    },
  },
  strutture: {
    label: copy.humidityThreshold,
    min: 4,
    max: 10,
    step: 1,
    start: 6,
    unit: '',
    show(t) {
      const data = ['HHHNHNNN', 'HHHHNNNN'];
      const err = (row) => [...row].filter((c, i) => c !== (i + 4 <= t ? 'H' : 'N')).length;
      const x = (i) => 119 + 50 * i;
      const diagram =
        txt(119, 28, copy.leftPredictionH, A, 'start', 16) +
        txt(470, 28, copy.rightN, B, 'end', 16) +
        data
          .map((row, j) => {
            const y = 76 + 72 * j;
            return (
              txt(14, y + 6, j ? copy.second : copy.first, T, 'start') +
              [...row]
                .map(
                  (c, i) =>
                    dot(x(i), y, 17, c === 'H' ? A : B) +
                    txt(x(i), y + 6, c, F) +
                    (c !== (i + 4 <= t ? 'H' : 'N')
                      ? svg('M' + (x(i) - 12) + ' ' + (y + 22) + 'h24', R, 4)
                      : ''),
                )
                .join('')
            );
          })
          .join('') +
        svg('M' + x(t - 3.5) + ' 42V178', T, 2, '5 4') +
        list(8, (i) => txt(x(i), 204, i + 4));
      return {
        diagram,
        body: copy.theNumbersIndicateTheHumidity,
        calc: copy.errorsOnTheFirstBundle + err(data[0]) + copy.onTheSecond + err(data[1]),
      };
    },
  },
  generazione: {
    label: copy.stepSize,
    min: 0.01,
    max: 0.3,
    step: 0.01,
    start: 0.05,
    unit: '',
    modes: [copy.firstWeightW, copy.secondWeightV],
    show(e, m) {
      const f = (d) => (m ? cost(1, -1 + d) : cost(1 + d, -1));
      const l = f(-e),
        r = f(e),
        middle = f(0),
        d = (r - l) / (2 * e);
      const h = sigmoid(0.8),
        delta = (sigmoid(-h) - 1) / Math.LN2;
      const exact = m ? delta * h : -delta * h * (1 - h) * 0.8;
      const x = (t) => 260 + t * 179,
        y = (v) => 113 - (v - middle) * 300;
      return {
        diagram:
          svg('M40 113H480M260 34V193', M, 1, '4 4') +
          plot(
            50,
            (i) => x(i / 25 - 1),
            y,
            (i) => f(e * (i / 25 - 1)),
            B,
          ) +
          svg('M81 ' + y(l) + 'L439 ' + y(r), A, 2, '4 4') +
          [-1, 0, 1]
            .map((t) => {
              const v = f(t * e);
              return (
                dot(x(t), y(v), 6, A) +
                txt(x(t), y(v) - 18, fmt(v, 5), T) +
                txt(x(t), 211, t === 0 ? copy.start : t === -1 ? '−' + fmt(e) : '+' + fmt(e))
              );
            })
            .join(''),
        body:
          copy.horizontallyTheChangeInWeightVertically +
          fmt(2 * e) +
          '. ' +
          (m ? copy.theSlopeIsNegativeIncreasingV : copy.theSlopeIsPositiveDecreasingW),
        calc: copy.measuredSlope + fmt(d, 6) + copy.derivative + fmt(exact, 6),
      };
    },
  },
};
