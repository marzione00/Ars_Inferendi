import { agree, localize as t } from '../i18n/locale.js';
import { entropy } from '../experiments.js';
import { text, line, dot, fmt, pct, G, C, M, bars, row } from '../percorso/grafica.js';
import { range } from '../common/numeri.js';

export function step(icon, name, body, diagram, calc, measures) {
  return { icon, name, body, diagram: agree(diagram), calc: agree(calc), measures };
}
const loss = (w) => (w - 3) ** 2 / 2;
function bowl(w, gradient = false, next = w) {
  const X = (x) => 50 + x * 70,
    Y = (y) => 190 - y * 34;
  return (
    line(40, 190, 485, 190) +
    range(60, (i) =>
      line(X(i / 10), Y(loss(i / 10)), X((i + 1) / 10), Y(loss((i + 1) / 10)), C, 3),
    ).join('') +
    range(7, (i) => text(X(i), 214, i, M, 15)).join('') +
    (gradient
      ? line(X(w - 0.5), Y(loss(w) - 0.5 * (w - 3)), X(w + 0.5), Y(loss(w) + 0.5 * (w - 3)), G, 3)
      : '') +
    dot(X(w), Y(loss(w)), G, 8) +
    (next === w
      ? ''
      : line(X(w), Y(loss(w)), X(next), Y(loss(next)), G, 2) + dot(X(next), Y(loss(next)), C, 9)) +
    text(260, 30, 'L(w) = (w − 3)² / 2', C)
  );
}

export const maths = {
  probabilita: {
    control: [t('Blu su dieci', 'Blue out of ten'), 0, 10, 1, 3, ''],
    run(n) {
      const p = n / 10,
        twice = [(1 - p) ** 2, 2 * p * (1 - p), p * p];
      const balls = range(10, (i) => dot(53 + 46 * i, 110, i < n ? C : G, 16)).join('');
      return [
        step(
          'drawers',
          t('Urna', 'Urn'),
          t(
            'Tutte le palline sono equiprobabili. Conta quelle blu.',
            'All balls are equally likely. Count the blue ones.',
          ),
          balls + text(260, 180, 'N = 10'),
          'p = ' + n + '/10 = ' + pct(p),
        ),
        step(
          'bars',
          t('Due prove', 'Two draws'),
          t(
            'Rimetti la prima pallina e mescola. Ci sono due ordini per ottenere un solo blu.',
            'Replace the first ball and mix. Exactly one blue can occur in two orders.',
          ),
          bars(['0', '1', '2'], twice, 1, 'P(X = k)'),
          '2p(1 − p) = ' + pct(twice[1]),
          twice,
        ),
      ];
    },
  },
  vettori: {
    control: [t('Seconda coordinata b', 'Second coordinate b'), -2, 2, 0.25, 1, ''],
    run(b) {
      const u = 2 + b,
        v = 2 - b;
      const plot = (a, c, label) =>
        line(40, 115, 480, 115) +
        line(260, 13, 260, 215) +
        line(260, 115, 260 + 40 * a, 115 - 22 * c, G, 4) +
        dot(260 + 40 * a, 115 - 22 * c, C, 7) +
        text(113, 44, label, C, 17);
      return [
        step(
          'table',
          t('Punto', 'Point'),
          t(
            'Leggi prima la coordinata orizzontale, poi la verticale. La scala verticale è compressa.',
            'Read the horizontal coordinate first, then the vertical one. The vertical scale is compressed.',
          ),
          plot(2, b, 'x = (2, ' + fmt(b) + ')'),
          'x₁ = 2 · x₂ = ' + fmt(b),
        ),
        step(
          'network',
          t('Matrice', 'Matrix'),
          t(
            'Una riga somma, l’altra sottrae. Con b negativo, la seconda coordinata supera 2.',
            'One row adds, the other subtracts. When b is negative, the second coordinate exceeds 2.',
          ),
          plot(u, v, 'Ax = (' + fmt(u) + ', ' + fmt(v) + ')'),
          'Ax = (2 + b, 2 − b) = (' + fmt(u) + ', ' + fmt(v) + ')',
          [u, v],
        ),
      ];
    },
  },
  gradiente: {
    control: [t('Peso w', 'Weight w'), 0.5, 5.5, 0.25, 1, ''],
    run(w) {
      return [
        step(
          'lens',
          t('Valore', 'Value'),
          t(
            'L’altezza indica il costo. Due punti alla stessa altezza possono richiedere mosse opposte.',
            'Height represents cost. Points at the same height may require opposite moves.',
          ),
          bowl(w),
          'L = ' + fmt(loss(w)),
        ),
        step(
          'dial',
          t('Tangente', 'Tangent'),
          t(
            'Una pendenza negativa indica che un piccolo aumento del peso riduce la perdita.',
            'A negative slope means a small increase in weight lowers the loss.',
          ),
          bowl(w, true),
          'dL/dw = w − 3 = ' + fmt(w - 3),
          w - 3,
        ),
      ];
    },
  },
  ottimizzazione: {
    control: [t('Passo η', 'Step size η'), 0, 2.5, 0.1, 0.5, ''],
    run(eta) {
      const next = 1 + 2 * eta;
      return [
        step(
          'dial',
          t('Partenza', 'Start'),
          t('Parti da uno. La pendenza vale meno due.', 'Start at one. The slope is minus two.'),
          bowl(1, true),
          'w = 1 · L = 2',
        ),
        step(
          'signal',
          t('Spostamento', 'Move'),
          t(
            'Confronta le altezze agli estremi del segmento. Prova un passo superiore a due.',
            'Compare heights at both ends of the segment. Try a step size greater than two.',
          ),
          bowl(1, false, next),
          'w′ = ' + fmt(next) + ' · L(w′) = ' + fmt(loss(next)),
          [next, loss(next)],
        ),
      ];
    },
  },
  logaritmi: {
    control: [t('Domande binarie k', 'Binary questions k'), 1, 8, 1, 3, ''],
    run(k) {
      const p = 2 ** -k;
      const count = 2 ** k;
      const cols = 2 ** Math.ceil(k / 2),
        rows = count / cols;
      const pitch = Math.min(34, 176 / rows, 232 / cols);
      return range(k + 1, (i) => {
        const n = count / 2 ** i;
        const grid = range(count, (j) =>
          dot(
            132 + ((j % cols) - (cols - 1) / 2) * pitch,
            115 + (Math.floor(j / cols) - (rows - 1) / 2) * pitch,
            j < n ? C : M,
            pitch * (j < n ? 0.33 : 0.13),
          ),
        ).join('');
        const plot =
          grid +
          text(384, 75, 'p = 1 / ' + count, G) +
          text(384, 118, t('Cassetti ', 'Drawers ') + n, C) +
          text(384, 159, 'k = ' + i + ' / ' + k);
        return step(
          i ? 'choice' : 'drawers',
          String(i),
          i
            ? t(
                'Una risposta elimina metà dei candidati. Segui quanti ne restano.',
                'One answer rules out half the candidates. Track how many remain.',
              )
            : t(
                'Ogni punto indica un cassetto possibile. Il primo dimezzamento deve ancora avvenire.',
                'Each dot marks one possible drawer. No halving has taken place yet.',
              ),
          plot,
          '−log₂(1/' + count + ') = ' + k + ' bit · ' + t('cassetti rimasti ', 'drawers left ') + n,
          { p, n },
        );
      });
    },
  },
  statistica: {
    control: [t('Piogge su otto giorni', 'Rainy days out of eight'), 0, 8, 1, 6, ''],
    run(n) {
      const p = n / 8,
        mean = (n + 1) / 10;
      return [
        step(
          'table',
          t('Campione', 'Sample'),
          t(
            'Le giornate sono ordinate per esito. Conta i simboli di pioggia.',
            'Days are sorted by outcome. Count the rain symbols.',
          ),
          row(
            range(8, (i) => (i < n ? '☂' : '☀')),
            range(n, (i) => i),
            110,
          ),
          'f = ' + n + '/8 = ' + pct(p),
        ),
        step(
          'bars',
          t('Previsione', 'Prediction'),
          t(
            'Con una distribuzione iniziale uniforme sul parametro, aggiungi un caso per ciascun esito per prevedere domani.',
            'Under a uniform prior on the parameter, add one count per outcome to predict tomorrow.',
          ),
          bars(['f', 'P'], [p, mean], 1, t('Domani', 'Tomorrow')),
          'P = ' + (n + 1) + '/10 · H₂(P) = ' + fmt(entropy(mean)) + ' bit',
          { p, mean },
        ),
      ];
    },
  },
};
