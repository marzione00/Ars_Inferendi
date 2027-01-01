import { bells } from './curve.js';
import { localize as t } from '../i18n/locale.js';
import { softmax } from '../percorso/decoder.js';
import { text, line, rect, dot, fmt, pct, G, C, M, bars, flow } from '../percorso/grafica.js';
import { step } from './matematica.js';
import { evolve } from './popolazione.js';
import { plane } from '../solidi.js';
import { range, logistic, sum } from '../common/numeri.js';
import { bits } from '../common/informazione.js';

const decimal = (x) => fmt(x);
const split = (x, threshold) => Number(x > threshold);

// Sezioni orizzontali di una scena. Il filtro orizzontale è condiviso fra le righe.
export function scan(edge) {
  const pixels = range(6, (i) => Number(i >= edge));
  const outputs = pixels.slice(1).map((v, i) => v - pixels[i]);
  return outputs.map((value, i) => {
    const { box } = plane(128, 48, 0.94);
    const img = range(4, (r) =>
      range(6, (c) =>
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
    const strip = range(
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

// Le sei schede del primo fascio che nessuno contesta, tre per stazione.
function margin(b) {
  const X = (x) => 50 + (x - 4) * 60;
  const plot =
    line(35, 133, 485, 133) +
    [4, 5, 6, 9, 10, 11].map((x) => dot(X(x), 133, x < 7 ? G : C, 11)).join('') +
    range(8, (i) => text(X(4 + i), 176, 4 + i, M, 16)).join('') +
    line(X(b), 65, X(b), 159, C, 3);
  const d = Math.min(b - 6, 9 - b);
  return [
    step(
      'choice',
      t('Confine', 'Boundary'),
      t(
        'Ogni soglia fra 6 e 9 tacche divide le sei schede senza errori. Guarda la scheda più vicina.',
        'Every threshold between 6 and 9 notches divides the six cards without errors. Look at the nearest card.',
      ),
      plot + text(260, 34, 'x = ' + fmt(b)),
      'b = ' + fmt(b),
    ),
    step(
      'compare',
      t('Margine', 'Margin'),
      t(
        'La fascia in verde è vuota e arriva alla scheda più vicina. È larga il doppio del margine.',
        'The green band is empty and reaches the nearest card. It is twice as wide as the margin.',
      ),
      plot + line(X(b - d), 95, X(b + d), 95, G, 5) + text(260, 34, '2d = ' + fmt(2 * d), G),
      'd = min(b − 6, 9 − b) = ' + fmt(d),
      d,
    ),
  ];
}
function forest(x) {
  // Le tre soglie vengono dai sacchetti della figura. Si osserva soltanto il voto.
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
      t('Giudice ', 'Judge ') + (i + 1),
      t(
        'Oltre la propria soglia il giudice vota Nereide-7. I tre voti contano allo stesso modo.',
        'Beyond its own threshold the judge votes for Nereide-7. The three votes count equally.',
      ),
      [5, 6, 8].map(tree).join('') + text(260, 206, 'Nereide-7 · ' + n + '/' + (i + 1), G),
      t('Quota di voti per Nereide-7 ', 'Share of votes for Nereide-7 ') + pct(n / (i + 1)),
      { votes, n },
    );
  });
}
function boosting(rate) {
  let F = 0;
  return range(4, (i) => {
    const p = logistic(F),
      residual = 1 - p;
    const frame = step(
      'bars',
      i ? '+' + i : t('Base', 'Base'),
      t(
        'Una sola scheda di Nereide-7. Il residuo 1 − p è ciò che manca alla certezza, e il nuovo albero lo moltiplica per η e lo aggiunge al punteggio.',
        'A single card from Nereide-7. The residual 1 − p is what is missing from certainty, and the next tree multiplies it by η and adds it to the score.',
      ),
      bars(['p', '1 − p', 'L (bit)'], [p, residual, bits(p)], 1, 'F = ' + fmt(F), decimal),
      'F = ' + fmt(F) + ' · p = ' + pct(p) + ' · L = ' + fmt(bits(p)) + ' bit',
      { F, p, loss: bits(p) },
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
        'Ruota la retta verde attorno al livello medio. I punti azzurri sono le quattro maree.',
        'Rotate the green line about the mean level. The blue points are the four tides.',
      ),
      plot,
      'u = (' + fmt(u[0]) + ', ' + fmt(u[1]) + ')',
    ),
    step(
      'lens',
      t('Ombra', 'Shadow'),
      t(
        'I tratti perpendicolari sono la parte perduta. Quando due ombre coincidono si vede un solo punto verde.',
        'The perpendicular segments are the part lost. When two shadows coincide a single green dot is seen.',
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
// Un neurone lineare legge una marea alla volta. Il freno è il termine −y²w di Oja.
export const tides = [
  [2, 1],
  [1, 2],
  [-1, -2],
  [-2, -1],
];
export function train(w, eta, brake, count) {
  const path = [w];
  for (let k = 0; k < count; k++) {
    const x = tides[k % 4],
      y = w[0] * x[0] + w[1] * x[1];
    w = w.map((v, i) => v + eta * y * (x[i] - (brake ? y * v : 0)));
    path.push(w);
  }
  return path;
}
function oja(mode) {
  const path = train(mode === 2 ? [-1, 0.2] : [1, 0], 0.05, mode !== 1, 16);
  const norm = ([a, b]) => Math.hypot(a, b);
  return path.map((w, k) => {
    const seen = path.slice(0, k + 1);
    const unit = 88 / Math.max(1.15, ...seen.map(norm));
    const X = (x) => 150 + unit * x,
      Y = (y) => 115 - unit * y;
    const x = tides[(k + 3) % 4];
    const y = k ? path[k - 1][0] * x[0] + path[k - 1][1] * x[1] : 0;
    const plot =
      line(45, 115, 255, 115) +
      line(150, 10, 150, 220) +
      '<circle cx="150" cy="115" r="' +
      unit.toFixed(2) +
      '" fill="none" stroke="' +
      M +
      '" stroke-dasharray="4 4"/>' +
      seen
        .slice(1)
        .map((p, i) => line(X(seen[i][0]), Y(seen[i][1]), X(p[0]), Y(p[1]), C, 2))
        .join('') +
      line(150, 115, X(w[0]), Y(w[1]), G, 3) +
      dot(X(w[0]), Y(w[1]), G, 6) +
      text(390, 62, k ? 'x = (' + x.map((value) => fmt(value)).join(', ') + ')' : 'x = ?', C, 18) +
      text(390, 107, k ? 'y = ' + fmt(y) : 'y = ?', C, 18) +
      text(390, 152, 'w = (' + fmt(w[0]) + ', ' + fmt(w[1]) + ')', G, 18);
    return step(
      k ? 'chip' : 'dial',
      k ? t('Marea ', 'Tide ') + k : t('Partenza', 'Start'),
      k
        ? mode === 1
          ? t(
              'Al vettore dei pesi si aggiunge il vettore della marea moltiplicato per il passo e per la risposta. Il cerchio tratteggiato ha raggio uno e la scala si restringe.',
              'Add the tide vector multiplied by the step size and the response to the weight vector. The dashed circle has radius one and the scale shrinks.',
            )
          : t(
              'Al contributo della marea si accompagna il freno. Il vettore dei pesi perde una frazione di sé proporzionale al quadrato della risposta.',
              'Along with the contribution of the tide comes the brake. The weight vector loses a fraction of itself proportional to the square of the response.',
            )
        : t(
            'Il neurone comincia da una direzione qualunque. Il cerchio tratteggiato ha raggio uno.',
            'The neuron begins from any direction. The dashed circle has radius one.',
          ),
      plot,
      t('Lunghezza ', 'Length ') +
        fmt(norm(w)) +
        ' · ' +
        t('direzione ', 'direction ') +
        fmt((Math.atan2(w[1], w[0]) * 180) / Math.PI, 1) +
        '°',
      { w, norm: norm(w) },
    );
  });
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
        'Leggi l’altezza delle due campane alla temperatura scelta. Il fattore comune è omesso.',
        'Read the height of the two bells at the temperature chosen. The common factor is left out.',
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
        'I due gruppi sono supposti ugualmente frequenti. Dividi ciascuna altezza per la loro somma.',
        'The two groups are taken to be equally frequent. Divide each height by their sum.',
      ),
      bars(['A', 'B'], r, 1, 'P(Z ∣ x)'),
      'P(B ∣ x) = ' + pct(r[1]),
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
        t('Due letture entrano insieme.', 'Two readings enter together.'),
        t('Invia solo la loro media.', 'Send only their mean.'),
        t(
          'Copia la media su entrambe le letture. Nella ricostruzione la loro differenza è sempre zero.',
          'Copy the mean to both readings. In the reconstruction their difference is always zero.',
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
  return [-1, 0, 1].map((e) =>
    step(
      'coins',
      'ε = ' + fmt(e),
      t(
        'La linea verticale segue il codice estratto. Cambia il valore di ε. Il costo KL riguarda l’intera distribuzione e rimane identico nei tre casi.',
        'The vertical line tracks the sampled code. Change the value of ε. The KL cost concerns the entire distribution and stays fixed in these three cases.',
      ),
      bells({
        means: [0, mu],
        sd: 1,
        position: mu + e,
        domain: [-5, 5],
        labels: ['p · μ = 0', 'q · μ = ' + fmt(mu)],
      }),
      'z = ' + fmt(mu) + ' + (' + fmt(e) + ') = ' + fmt(mu + e) + ' · KL = ' + fmt(kl) + ' bit',
      { z: mu + e, kl },
    ),
  );
}
function gan(theta) {
  const d = logistic(theta),
    loss = bits(d);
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
  return range(4, (i) => {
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
// Cinque approdi in fila e un premio oltre l'ultimo. Una sola rotta, corretta a ogni viaggio.
export function voyages(count, gamma = 0.9, alpha = 0.5) {
  const values = new Array(5).fill(0),
    log = [values.slice()];
  for (let k = 0; k < count; k++) {
    for (let s = 0; s < 5; s++) {
      const target = s === 4 ? 1 : gamma * values[s + 1];
      values[s] += alpha * (target - values[s]);
    }
    log.push(values.slice());
  }
  return log;
}
function corridor(gamma) {
  return voyages(12, gamma).map((values, k) =>
    step(
      k ? 'flow' : 'table',
      k ? t('Viaggio ', 'Voyage ') + k : t('Partenza', 'Start'),
      k
        ? t(
            'Ogni approdo si avvicina di metà strada a ciò che vale il seguente, scontato. L’ultimo guarda il premio.',
            'Every landing moves halfway towards what the next one is worth, discounted. The last looks at the prize.',
          )
        : t(
            'Cinque approdi in fila e un premio di uno oltre l’ultimo. Nessuno sa ancora che cosa lo aspetti.',
            'Five landings in a row and a prize of one beyond the last. None yet knows what awaits it.',
          ),
      bars(
        ['1', '2', '3', '4', '5'],
        values,
        Math.max(0, 5 - k),
        k ? t('Viaggio ', 'Voyage ') + k : 'V = 0',
        decimal,
      ),
      'V₁ = ' + fmt(values[0]) + ' · V₅ = ' + fmt(values[4]),
      { values },
    ),
  );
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
      'P′(A) = ' + pct(p) + ' · −log₂ P′(A) = ' + fmt(bits(p)) + ' bit',
      { gradient, p },
    ),
  ];
}
// Sessantaquattro nastri di sessantaquattro posizioni. Se ne disegna una parte.
function herd(options) {
  return evolve({ size: 64, length: 64, ...options }).map(
    ({ t: age, mean, bits, entropy, tapes }) => {
      const grid = range(12, (r) =>
        range(22, (c) => {
          const on = (tapes[2 * r + (c >> 5)] >>> (c & 31)) & 1;
          return rect(
            20 + 10 * c,
            18 + 16 * r,
            8,
            13,
            on ? C : M,
            on ? C : 'var(--deep)',
            on ? 0.75 : 0.4,
          );
        }).join(''),
      ).join('');
      const gauge = [
        [t('Merito', 'Fitness'), mean, C],
        [t('Bit acquisiti', 'Bits acquired'), Math.max(0, bits), G],
        [t('Varietà', 'Variety'), entropy, M],
      ]
        .map(
          ([name, value, c], i) =>
            text(270, 42 + 66 * i, name, c, 17, 'start') +
            text(500, 42 + 66 * i, fmt(value, 1), c, 17, 'end') +
            rect(270, 52 + 66 * i, 230, 12, M, 'var(--deep)') +
            rect(270, 52 + 66 * i, Math.max(1, (230 * value) / 64), 12, c, c, 0.8),
        )
        .join('');
      return step(
        age ? 'flow' : 'table',
        age ? t('Generazione ', 'Generation ') + age : t('Partenza', 'Start'),
        age
          ? t(
              'Da 64 nastri sono nati 128 figli. Il controllore ha tenuto i 64 con più posizioni giuste, segnate in azzurro.',
              'The 64 tapes have produced 128 children. The inspector has kept the 64 with the most correct positions, shown in blue.',
            )
          : t(
              'I nastri sono scritti a caso, e circa metà delle posizioni è giusta. Si vedono dodici nastri e ventidue posizioni.',
              'The tapes are written at random, and about half of the positions are right. Twelve tapes and twenty-two positions are shown.',
            ),
        grid + gauge,
        'F = ' + fmt(mean, 1) + ' · 64 log₂ (2F/64) = ' + fmt(bits, 1) + ' bit',
        { mean, bits, entropy },
      );
    },
  );
}
const slider = (run, label, min, max, inc, start, suffix = '') => ({
  run,
  control: [label, min, max, inc, start, suffix],
});
export const models = {
  svm: slider(margin, t('Soglia b', 'Threshold b'), 6.1, 8.9, 0.1, 7.5),
  foresta: slider(forest, t('Umidità', 'Humidity'), 4, 11, 1, 7),
  boosting: slider(boosting, t('Passo η', 'Step size η'), 0, 2, 0.1, 1),
  pca: slider(pca, t('Angolo', 'Angle'), -90, 90, 5, 45, '°'),
  oja: {
    run: oja,
    control: [
      t('Regola', 'Rule'),
      [
        t('Con il freno', 'With the brake'),
        t('Senza freno', 'Without a brake'),
        t('Partenza opposta', 'Opposite start'),
      ],
    ],
  },
  miscela: slider(mixture, t('Temperatura x', 'Temperature x'), 0, 10, 0.5, 5, ' °C'),
  cnn: slider(scan, t('Colonne scure', 'Dark columns'), 1, 5, 1, 3),
  resnet: slider(residual, t('Fattore k', 'Factor k'), -1, 1, 0.1, 0),
  autoencoder: slider(auto, t('Seconda lettura', 'Second reading'), 0, 8, 1, 6),
  vae: slider(vae, t('Media μ', 'Mean μ'), -2, 2, 0.25, 1),
  gan: slider(gan, t('Posizione θ', 'Location θ'), -3, 3, 0.25, -1),
  diffusione: slider(diffusion, t('Errore su ε', 'Error in ε'), -0.5, 0.5, 0.05, 0.2),
  qlearning: slider(qlearning, t('Sconto γ', 'Discount γ'), 0, 0.95, 0.05, 0.5),
  corridoio: slider(corridor, t('Sconto γ', 'Discount γ'), 0, 1, 0.1, 0.9),
  policy: slider(policy, t('Vantaggio', 'Advantage'), -3, 3, 0.25, 2),
  popolazione: slider(
    (flips) => herd({ flips, generations: 120, every: 10 }),
    t('Errori medi per nastro', 'Mean errors per tape'),
    0,
    6,
    0.5,
    1,
  ),
  incrocio: {
    run: (mode) => herd({ cross: mode > 0, flips: mode === 2 ? 1 : 0, generations: 24, every: 2 }),
    control: [
      t('Riproduzione', 'Reproduction'),
      [
        t('Solo copie', 'Copies only'),
        t('Incrocio', 'Crossing'),
        t('Incrocio e un errore in media', 'Crossing and one error on average'),
      ],
      1,
    ],
  },
};
