import { agree, localize as t } from '../i18n/locale.js';
import { bits } from '../percorso/decoder.js';
import { tile3 } from '../solidi.js';
import { text, dot, line, fmt, pct, G, C, M, T, F } from '../percorso/grafica.js';
import { logistic } from '../common/numeri.js';

// Due ingressi, due unità sigmoidi e un'uscita Bernoulli, senza bias.
// I primi quattro pesi seguono le righe di W, gli ultimi due sono v.
export const initial = Object.freeze([1, -0.5, -1, 1.5, 1.2, -0.8]);
export function forward([a, b], y, [u, v, r, s, p, q]) {
  const h = [logistic(a * u + b * v), logistic(a * r + b * s)];
  const z = h[0] * p + h[1] * q,
    probability = logistic(z);
  return { h, z, probability, loss: bits(y ? probability : 1 - probability) };
}

export function trainStep(x, y, eta, weights = initial) {
  const before = forward(x, y, weights);
  const delta = (before.probability - y) / Math.LN2;
  const hidden = before.h.map((h, i) => delta * weights[i + 4] * h * (1 - h));
  const gradient = [
    ...hidden.flatMap((d) => x.map((value) => value * d)),
    ...before.h.map((h) => h * delta),
  ];
  const next = weights.map((w, i) => w - eta * gradient[i]);
  return { before, delta, hidden, gradient, next, after: forward(x, y, next) };
}

const phases = [
  [
    'senses',
    t('Dati', 'Data'),
    t('Che cosa vedono i sensori?', 'What do the sensors see?'),
    t(
      'Umidità e copertura nuvolosa sono numeri fra zero e uno. Il diario dice se ha piovuto. Teniamo nascosto il diario alla rete.',
      'Humidity and cloud cover lie between zero and one. A diary records whether it rained. We keep the diary hidden from the network.',
    ),
  ],
  [
    'network',
    t('Strato', 'Layer'),
    t('Due letture dello stesso cielo', 'Two views of one sky'),
    t(
      'Ogni neurone pesa entrambi i segnali e comprime la somma con la sigmoide. Il secondo dà più peso alle nuvole.',
      'Each neuron combines both signals and squashes the sum with a sigmoid. The second gives clouds more weight.',
    ),
  ],
  [
    'dial',
    t('Stima', 'Forecast'),
    t('Una probabilità di pioggia', 'A probability of rain'),
    t(
      'L’uscita pesa le due attivazioni. Applica la sigmoide al punteggio z per prevedere la probabilità di pioggia.',
      'The output weights both activations. It applies the sigmoid to the score z to predict the probability of rain.',
    ),
  ],
  [
    'compare',
    t('Costo', 'Cost'),
    t('Apri il diario', 'Open the diary'),
    t(
      'Prendi la probabilità assegnata all’esito osservato. Dimezzarla aggiunge sempre un bit alla sorpresa.',
      'Take the probability assigned to the observed outcome. Halving it always adds one bit of surprise.',
    ),
  ],
  [
    'cable',
    t('Ritorno', 'Back'),
    t('Risalire ai sei pesi', 'Trace the error back to six weights'),
    t(
      'La derivata rispetto a z risale entrambi i rami. Ogni ramo la moltiplica per il proprio peso in uscita e per la pendenza della sigmoide. Leggi le sei derivate nel registro.',
      'The derivative with respect to z travels down both branches. Each branch multiplies it by its output weight and the slope of its sigmoid. Inspect all six derivatives in the register.',
    ),
  ],
  [
    'chip',
    t('Passo', 'Update'),
    t('Una seconda previsione', 'A second forecast'),
    t(
      'Aggiorna tutti i pesi insieme e ripeti il calcolo sullo stesso cielo. Un guadagno oggi non basta per prevedere il tempo di domani.',
      'Update all weights simultaneously and run the same sky through again. A gain today tells us little about the weather tomorrow.',
    ),
  ],
];
function circuit(x, y, state, i) {
  const { before, hidden, delta, after } = state;
  const now = i === 5 ? after : before;
  const ys = [65, 165];
  const unit = (cx, cy, label, value, active) =>
    tile3(cx - 48, cy - 33, 96, 66, active ? G : M, F, 6) +
    text(cx, cy - 8, label, active ? G : M, 18, 'middle', 90) +
    text(cx, cy + 18, value, T, 20, 'middle', 90);
  function wire(x1, y1, x2, y2, layer) {
    const back = i === 4,
      lit = i === layer || i === 5 || back;
    const c = back ? G : C;
    const trace = line(x1, y1, x2, y2, lit ? c : M, lit ? 3 : 1.4);
    if (!lit) return trace;
    return (
      trace +
      '<g class="signal" data-dx="' +
      (back ? -1 : 1) * (x2 - x1) +
      '" data-dy="' +
      (back ? -1 : 1) * (y2 - y1) +
      '">' +
      dot(back ? x2 : x1, back ? y2 : y1, c, 5) +
      '</g>'
    );
  }
  return (
    ys
      .map((a) => ys.map((b) => wire(113, a, 203, b, 1)).join('') + wire(305, a, 404, 115, 2))
      .join('') +
    ys
      .map(
        (a, j) =>
          unit(60, a, ['x₁', 'x₂'][j], fmt(x[j]), i === 0) +
          unit(
            251,
            a,
            (i === 4 ? 'δ' : 'h') + ['₁', '₂'][j],
            i === 0 ? '?' : fmt(i === 4 ? hidden[j] : now.h[j]),
            i === 1 || i === 4,
          ),
      )
      .join('') +
    unit(
      452,
      115,
      i === 4 ? 'δ' : 'P(y=1)',
      i < 2 ? '?' : i === 4 ? fmt(delta) : pct(now.probability),
      i >= 2,
    ) +
    text(449, 47, 'y = ' + (i < 3 ? '?' : y), G, 19) +
    text(449, 192, i < 3 ? '− log₂' : fmt(now.loss) + ' bit', C, 18)
  );
}

export const network = {
  control: [
    t('Diario · esito y', 'Diary · outcome y'),
    [t('Asciutto · 0', 'Dry · 0'), t('Pioggia · 1', 'Rain · 1')],
    1,
  ],
  params: [
    { key: 'a', name: t('Umidità x₁', 'Humidity x₁'), min: 0, max: 1, step: 0.05, start: 0.8 },
    { key: 'b', name: t('Nuvole x₂', 'Clouds x₂'), min: 0, max: 1, step: 0.05, start: 0.4 },
    { key: 'eta', name: t('Passo η', 'Step size η'), min: 0, max: 2, step: 0.05, start: 0.5 },
  ],
  run(y, { a = 0.8, b = 0.4, eta = 0.5 } = {}) {
    const x = [a, b],
      state = trainStep(x, y, eta);
    const { before, after, delta } = state;
    const formulas = [
      'x = (' + fmt(a) + ', ' + fmt(b) + ')',
      'h₁ = σ(x₁ − x₂/2) = ' + fmt(before.h[0]) + ' · h₂ = σ(−x₁ + 3x₂/2) = ' + fmt(before.h[1]),
      'z = ' + fmt(before.z) + ' · σ(z) = ' + pct(before.probability),
      '−log₂ ' + (y ? 'p' : '(1 − p)') + ' = ' + fmt(before.loss) + ' bit',
      'δ = (p − y) / ln 2 = ' + fmt(delta) + ' · ∂L/∂v₁ = δ h₁ = ' + fmt(state.gradient[4]),
      'L = ' +
        fmt(before.loss) +
        ' → ' +
        fmt(after.loss) +
        ' bit · ΔL = ' +
        fmt(after.loss - before.loss) +
        ' bit',
    ];
    return phases.map(([icon, short, name, body], i) => ({
      icon,
      short,
      name,
      body,
      diagram: agree(circuit(x, y, state, i)),
      calc: agree(formulas[i]),
      measures: state,
    }));
  },
};
