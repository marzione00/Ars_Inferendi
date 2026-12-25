import { bells } from './curve.js';
import { localize as t } from '../i18n/locale.js';
import { series, logistic, softmax, sum } from '../percorso/decoder.js';
import { text, line, dot, fmt, pct, G, C, M, bars, flow } from '../percorso/grafica.js';
import { step } from './matematica.js';
import { plane } from '../solidi.js';

const decimal = (x) => fmt(x);
const cost = (p) => -Math.log2(p);
const split = (x, threshold) => Number(x > threshold);

// Sezioni orizzontali di una scena. Il filtro orizzontale è condiviso fra le righe.
export function scan(edge) {
  const pixels = series(6, (i) => Number(i >= edge));
  const outputs = pixels.slice(1).map((v, i) => v - pixels[i]);
  return outputs.map((value, i) => {
    const { box } = plane(128, 48, 0.94);
    const img = series(4, (r) =>
      series(6, (c) =>
        box(
          c * 33,
          r * 33,
          0,
          31,
          31,
          pixels[c] ? 18 : 5,
          c === i || c === i + 1 ? (pixels[c] ? 'sun' : 'brass') : pixels[c] ? 'cyan' : 'dark',
        ),
      ).join(''),
    ).join('');
    const strip = series(
      5,
      (j) =>
        dot(305 + 42 * j, 152, j <= i ? (outputs[j] ? C : G) : M, 8) +
        text(305 + 42 * j, 190, j <= i ? outputs[j] : '?', C),
    ).join('');
    return step(
      'lens',
      t('Coppia ', 'Pair ') + (i + 1),
      t(
        'La stessa coppia di pesi legge due colonne vicine. Un salto da scuro a chiaro accende l’uscita.',
        'The same pair of weights reads adjacent columns. A dark-to-light transition activates the output.',
      ),
      img +
        text(395, 57, '[−1, +1]', G, 22) +
        text(395, 103, pixels[i + 1] + ' − ' + pixels[i] + ' = ' + value) +
        strip,
      'u' + (i + 1) + ' = ' + pixels[i + 1] + ' − ' + pixels[i] + ' = ' + value,
      { pixels, outputs, i },
    );
  });
}

function margin(b) {
  const X = (x) => 50 + x * 70;
  const plot =
    line(45, 133, 475, 133) +
    series(4, (i) => dot(X([0, 2, 4, 6][i]), 133, i < 2 ? G : C, 11)).join('') +
    series(7, (i) => text(X(i), 176, i, M, 16)).join('') +
    line(X(b), 65, X(b), 159, C, 3);
  const d = Math.min(b - 2, 4 - b);
  return [
    step(
      'choice',
      t('Confine', 'Boundary'),
      t(
        'Tutti i confini interni separano i quattro esempi. Confronta la distanza dal più vicino.',
        'All interior boundaries separate these four examples. Compare the distance to the closest one.',
      ),
      plot + text(260, 34, 'x = ' + fmt(b)),
      'b = ' + fmt(b),
    ),
    step(
      'compare',
      t('Margine', 'Margin'),
      t(
        'Allontanati dal punto più vicino senza cambiare classe. Il massimo è a metà fra i due supporti.',
        'Move away from the closest point without changing class. The maximum is halfway between the support vectors.',
      ),
      plot + line(X(b - d), 95, X(b + d), 95, G, 5) + text(260, 34, '2d = ' + fmt(2 * d), G),
      'd = min(b − 2, 4 − b) = ' + fmt(d),
      d,
    ),
  ];
}
function forest(x) {
  // Tre ceppi già stimati. Si osserva soltanto il voto in previsione.
  const votes = [5, 6, 8].map((b) => split(x, b));
  return votes.map((_, i) => {
    const n = sum(votes.slice(0, i + 1));
    const tree = (b, j) => {
      const cx = 97 + 164 * j;
      return (
        line(cx, 68, cx - 41, 124) +
        line(cx, 68, cx + 41, 124) +
        text(cx, 49, 'x > ' + b + '?', j === i ? G : M) +
        [0, 1]
          .map(
            (a) =>
              dot(cx + 82 * a - 41, 124, j <= i && votes[j] === a ? C : M, 10) +
              text(cx + 82 * a - 41, 160, a),
          )
          .join('')
      );
    };
    return step(
      'flow',
      t('Albero ', 'Tree ') + (i + 1),
      t(
        'Il ramo destro vota pera. Ogni albero pesa uguale. Prima del terzo voto può esserci parità.',
        'The right branch votes pear. All trees have equal weight. The first two may tie.',
      ),
      [5, 6, 8].map(tree).join('') +
        text(260, 206, t('Pera', 'Pear') + ' · ' + n + '/' + (i + 1), G),
      t('Quota di voti per la pera ', 'Share of votes for pear ') + pct(n / (i + 1)),
      { votes, n },
    );
  });
}
function boosting(rate) {
  let F = 0;
  return series(4, (i) => {
    const p = logistic(F),
      residual = 1 - p;
    const frame = step(
      'bars',
      i ? '+' + i : t('Base', 'Base'),
      t(
        'Una foglia con un solo caso positivo stima il residuo y − p. Il nuovo albero somma una correzione al punteggio.',
        'A leaf with one positive case estimates the residual y − p. The next tree adds a correction to the score.',
      ),
      bars(['p', '1 − p', 'L (bit)'], [p, residual, cost(p)], 1, 'F = ' + fmt(F), decimal),
      'F = ' + fmt(F) + ' · p = ' + pct(p) + ' · L = ' + fmt(cost(p)) + ' bit',
      { F, p, loss: cost(p) },
    );
    F += rate * residual;
    return frame;
  });
}
function pca(angle) {
  const u = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
  const samples = [
    [-2, -1],
    [-1, -2],
    [1, 2],
    [2, 1],
  ];
  const projection = samples.map(([a, b]) => a * u[0] + b * u[1]);
  const retained = sum(projection.map((s) => s * s)) / 4;
  const X = (x) => 260 + 36 * x,
    Y = (y) => 115 - 36 * y;
  const plot =
    line(X(-3 * u[0]), Y(-3 * u[1]), X(3 * u[0]), Y(3 * u[1]), G, 2) +
    samples.map(([a, b]) => dot(X(a), Y(b), C)).join('');
  const residuals = projection
    .map((s, i) => {
      const [x, y] = samples[i],
        a = s * u[0],
        b = s * u[1];
      return line(X(x), Y(y), X(a), Y(b), M) + dot(X(a), Y(b), G, 5);
    })
    .join('');
  return [
    step(
      'dial',
      t('Asse', 'Axis'),
      t(
        'Ruota la retta dorata attorno alla media dei quattro punti azzurri.',
        'Rotate the gold line about the mean of the four blue points.',
      ),
      plot,
      'u = (' + fmt(u[0]) + ', ' + fmt(u[1]) + ')',
    ),
    step(
      'lens',
      t('Proiezione', 'Projection'),
      t(
        'Le distanze perpendicolari misurano ciò che perdi. Quando due proiezioni coincidono si vede un solo punto dorato.',
        'Perpendicular distances measure what is lost. Coincident projections appear as one gold dot.',
      ),
      plot + residuals,
      t('Varianza conservata ', 'Variance retained ') +
        pct(retained / 5) +
        ' · MSE = ' +
        fmt(5 - retained),
      { retained, projection },
    ),
  ];
}
function mixture(x) {
  const logits = [2, 8].map((mu) => -((x - mu) ** 2) / 8);
  const r = softmax(logits),
    density = logits.map((a) => Math.exp(a));
  return [
    step(
      'bars',
      t('Densità', 'Density'),
      t(
        'Confronta le altezze delle due campane nello stesso punto, omettendo il fattore comune.',
        'Compare both bell heights at the same point, dropping the common factor.',
      ),
      bells({
        means: [2, 8],
        sd: 2,
        position: x,
        domain: [0, 10],
        labels: ['A · μ = 2', 'B · μ = 8'],
      }),
      'x = ' + fmt(x) + ' · ' + 'A ≈ ' + fmt(density[0], 5) + ' · B ≈ ' + fmt(density[1], 5),
    ),
    step(
      'coins',
      t('Quote', 'Shares'),
      t(
        'A priori i gruppi pesano uguale. Normalizza le due altezze per distribuire un caso fra i due gruppi.',
        'Both groups have equal prior weights. Normalize the two heights to share one observation between them.',
      ),
      bars(['A', 'B'], r, 1, 'P(Z | x)'),
      'P(B | x) = ' + pct(r[1]),
      r,
    ),
  ];
}
function residual(k) {
  const a = 2;
  return [0, 1].map((i) =>
    step(
      i ? 'cable' : 'flow',
      i ? t('Somma', 'Sum') : t('Ramo', 'Branch'),
      i
        ? t(
            'La scorciatoia somma l’ingresso senza modificarlo. La derivata include uno.',
            'The shortcut adds the input unchanged. The derivative includes one.',
          )
        : t(
            'Segui il solo ramo che moltiplica per k.',
            'Trace just the branch that multiplies by k.',
          ),
      flow(['x', 'F(x)', 'x + F'], [a, fmt(k * a), i ? fmt(a * (1 + k)) : '?'], i + 1, 'F(x) = kx'),
      i ? 'dy/dx = 1 + k = ' + fmt(1 + k) : 'dF/dx = ' + fmt(k),
      { k, out: a * (1 + k) },
    ),
  );
}
function auto(b) {
  const m = (2 + b) / 2,
    error = (b - 2) ** 2 / 4;
  return [0, 1, 2].map((i) =>
    step(
      ['table', 'chip', 'compare'][i],
      [t('Dati', 'Data'), t('Codice', 'Code'), t('Ritorno', 'Decode')][i],
      [
        t('Due pixel entrano insieme.', 'Two pixels enter together.'),
        t('Invia solo la loro media.', 'Send only their mean.'),
        t(
          'Copia la media su entrambi i pixel. La differenza fra i pixel è persa.',
          'Copy the mean to both pixels. The difference between pixels is lost.',
        ),
      ][i],
      flow(
        ['x', 'z', 'x̂'],
        ['2, ' + b, i ? fmt(m) : '?', i === 2 ? fmt(m) + ', ' + fmt(m) : '?'],
        i,
      ),
      ['x = (2, ' + b + ')', 'z = ' + fmt(m), 'MSE = ' + fmt(error)][i],
      { m, error },
    ),
  );
}
function vae(mu) {
  const kl = (mu * mu) / (2 * Math.LN2);
  return [-1, 0, 1].map((e, i) =>
    step(
      'coins',
      'ε = ' + e,
      t(
        'La linea verticale segue il codice estratto. Cambia la realizzazione del rumore. Il costo KL riguarda l’intera distribuzione e rimane identico nei tre casi.',
        'The vertical line tracks the sampled code. Change the noise realization. The KL cost concerns the entire distribution and stays fixed in these three cases.',
      ),
      bells({
        means: [0, mu],
        sd: 1,
        position: mu + e,
        domain: [-5, 5],
        labels: ['p · μ = 0', 'q · μ = ' + fmt(mu)],
      }),
      'z = ' + fmt(mu) + ' + (' + e + ') = ' + fmt(mu + e) + ' · KL = ' + fmt(kl) + ' bit',
      { z: mu + e, kl },
    ),
  );
}
function gan(theta) {
  const d = logistic(theta),
    loss = cost(d);
  return [
    step(
      'chip',
      t('Genera', 'Generate'),
      t(
        'G emette un punto. Il discriminatore fisso restituisce un punteggio fra zero e uno.',
        'G emits one point. The fixed discriminator outputs a score between zero and one.',
      ),
      flow(['θ', 'G', 'D'], [fmt(theta), fmt(theta), pct(d)], 2),
      'D = σ(θ) = ' + fmt(d),
    ),
    step(
      'dial',
      t('Correggi', 'Adjust'),
      t(
        'Il generatore cerca di far classificare il punto come reale. Il gradiente negativo spinge θ verso destra.',
        'The generator wants the point classified as real. The negative gradient pushes θ to the right.',
      ),
      bars(['D', 'L (bit)'], [d, loss], 1, t('Generatore', 'Generator'), decimal),
      '∂L/∂θ = ' + fmt((d - 1) / Math.LN2),
      { d, loss },
    ),
  ];
}
function diffusion(error) {
  const noise = -1;
  return [1, 0.8, 0.2, 0.04].map((a, i) => {
    const s = Math.sqrt(a),
      n = Math.sqrt(1 - a),
      noisy = 2 * s + noise * n,
      estimate = (noisy - n * (noise + error)) / s;
    return step(
      'signal',
      't' + i,
      t(
        'Confronta livelli di rumore usando lo stesso ε. L’ultima barra usa una stima del rumore con errore controllato.',
        'Compare noise levels using the same ε. The last bar uses a noise estimate with controlled error.',
      ),
      bars(['x₀', 'xₜ', 'x̂₀'], [2, noisy, estimate], 2, 'ᾱ = ' + fmt(a), decimal),
      'xₜ = ' + fmt(noisy) + ' · x̂₀ − x₀ = ' + fmt(estimate - 2),
      { a, noisy, estimate },
    );
  });
}
function qlearning(gamma) {
  const target = 1 + 3 * gamma;
  let q = 0;
  return series(4, (i) => {
    const diff = target - q;
    const frame = step(
      'choice',
      i ? '+' + i : t('Base', 'Start'),
      t(
        'Ripeti la transizione con una ricompensa di uno. La migliore azione nello stato successivo ha valore tre, tenuto fisso.',
        'Repeat a transition with reward one. The best next action has value three, held fixed.',
      ),
      bars(['Q', t('Bersaglio', 'Target'), 'δ'], [q, target, diff], 2, 'α = ½', decimal),
      'Q = ' + fmt(q) + ' · δ = ' + fmt(diff),
      { q, target, diff },
    );
    q += diff / 2;
    return frame;
  });
}
function policy(advantage) {
  const gradient = 0.5 * advantage,
    p = logistic(gradient);
  return [
    step(
      'choice',
      t('Estrai', 'Sample'),
      t(
        'Le azioni sono equiprobabili. Osserviamo A. Il vantaggio confronta il ritorno con un riferimento.',
        'The two actions are equally likely. We observe A. Advantage compares return with a baseline.',
      ),
      bars(['A', 'B'], [0.5, 0.5], 0, 'θ = 0'),
      'Aₜ = ' + fmt(advantage),
    ),
    step(
      'dial',
      t('Aggiorna', 'Update'),
      t(
        'Il passo di salita usa il logaritmo naturale. Un vantaggio negativo rende meno probabile l’azione scelta.',
        'The ascent step uses the natural logarithm. A negative advantage makes the chosen action less likely.',
      ),
      bars(['A', 'B'], [p, 1 - p], 0, 'θ′ = ' + fmt(gradient)),
      'P′(A) = ' + pct(p) + ' · −log₂ P′(A) = ' + fmt(cost(p)) + ' bit',
      { gradient, p },
    ),
  ];
}
const slider = (run, label, min, max, inc, start, suffix = '') => ({
  run,
  control: [label, min, max, inc, start, suffix],
});
export const models = {
  svm: slider(margin, t('Confine b', 'Boundary b'), 2.1, 3.9, 0.1, 3),
  foresta: slider(forest, t('Lunghezza', 'Length'), 4, 11, 1, 7, ' cm'),
  boosting: slider(boosting, t('Passo η', 'Step size η'), 0, 2, 0.1, 1),
  pca: slider(pca, t('Angolo', 'Angle'), -90, 90, 5, 45, '°'),
  miscela: slider(mixture, t('Posizione x', 'Location x'), 0, 10, 0.5, 5, ' km'),
  cnn: slider(scan, t('Colonne scure', 'Dark columns'), 1, 5, 1, 3),
  resnet: slider(residual, t('Fattore k', 'Factor k'), -1, 1, 0.1, 0),
  autoencoder: slider(auto, t('Secondo pixel', 'Second pixel'), 0, 8, 1, 6),
  vae: slider(vae, t('Media μ', 'Mean μ'), -2, 2, 0.25, 1),
  gan: slider(gan, t('Posizione θ', 'Location θ'), -3, 3, 0.25, -1),
  diffusione: slider(diffusion, t('Errore su ε', 'Error in ε'), -0.5, 0.5, 0.05, 0.2),
  qlearning: slider(qlearning, t('Sconto γ', 'Discount γ'), 0, 0.95, 0.05, 0.5),
  policy: slider(policy, t('Vantaggio', 'Advantage'), -3, 3, 0.25, 2),
};
