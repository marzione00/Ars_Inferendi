import { localize as t } from '../i18n/locale.js';
import { bits } from '../percorso/decoder.js';
import { bars, flow, graph, fmt, pct, rect, text, C, G } from '../percorso/grafica.js';
import { step, param, channel, h, kl, binary, bit } from './strumenti.js';
import { range, sum, logistic } from '../common/numeri.js';

function variational(noise, { decoder = 25 } = {}) {
  const e = noise / 100,
    d = decoder / 100;
  const rate = 1 - h(e),
    distortion = (1 - e) * bits(1 - d) + e * bits(d);
  const bound = rate + distortion,
    gap = kl(binary(e), binary(d));
  return [
    step(
      'X → Z',
      'cable',
      t('Nascondi la faccia della moneta', 'Hide the face of the coin'),
      t(
        'Un osservatore vede una moneta equa X e lascia una traccia Z. A volte inverte la faccia. I rami più spessi portano più casi. Quanto puoi dedurre guardando solo Z?',
        'An observer sees a fair coin X and leaves a trace Z. Sometimes they flip the face. Thicker paths carry more cases. How much can you infer from Z alone?',
      ),
      channel('X', 'Z', 0.5, e),
      'q(Z ≠ X ∣ X) = ' + pct(e) + ' · q(Z = 1) = 50%',
      { e },
    ),
    step(
      t('Costo', 'Rate'),
      'parcel',
      t('Quanto rivela il codice?', 'How much does the code reveal?'),
      t(
        'Prima di vedere X, i due codici sono equiprobabili. Dopo, resta l’incertezza del canale. La differenza è l’informazione media sul dato che passa attraverso Z.',
        'Before seeing X both codes are equally likely. Afterwards the channel still has uncertainty. The difference is the average information about the input carried by Z.',
      ),
      bars(['H(Z)', 'H(Z|X)', 'I(X; Z)'], [1, h(e), rate], 2, 'q(Z) = p(Z)', bit),
      'R = 1 − ' + fmt(h(e)) + ' = ' + bit(rate),
      { rate },
    ),
    step(
      'Z → X',
      'readout',
      t('Leggi la traccia con un altro modello', 'Read the trace with another model'),
      t(
        'Il decoder attribuisce probabilità d alla faccia opposta. Paghiamo la sorpresa della faccia vera, pesata con le frequenze dell’encoder. Cambia d e osserva quanto costa sbagliare la fiducia.',
        'The decoder assigns probability d to the opposite face. Pay for the true face using the frequencies of the encoder. Change d to see the cost of misplaced confidence.',
      ),
      channel('Z', 'X', 0.5, d),
      'D = ' +
        fmt(1 - e) +
        ' × ' +
        fmt(bits(1 - d)) +
        ' + ' +
        fmt(e) +
        ' × ' +
        fmt(bits(d)) +
        ' = ' +
        bit(distortion),
      { distortion, d },
    ),
    step(
      'ELBO',
      'compare',
      t('Quanto paghi in più?', 'How much extra do you pay?'),
      t(
        'Con questo decoder simmetrico una moneta latente equa genera sempre una moneta equa. Il modello costa un bit per osservazione. Il costo variazionale supera quel bit quando l’encoder non coincide con il posteriore.',
        'With this symmetric decoder a fair latent coin always generates a fair coin. The model costs one bit per observation. The variational cost exceeds one when the encoder differs from the posterior.',
      ),
      bars(
        ['−log₂ p(x)', 'R + D', 'KL'],
        [1, bound, gap],
        2,
        t('Costo e scarto', 'Cost and gap'),
        bit,
      ),
      '−ELBO = ' + bit(bound) + ' · KL(q ∥ p(· ∣ x)) = ' + bit(gap),
      { bound, gap, rate, distortion },
    ),
    step(
      t('Adatta', 'Fit'),
      'dial',
      t('Un passo verso il minimo', 'One step towards the minimum'),
      t(
        'Lungo la curva varia solo d, dall’1 al 50%. Muovi il decoder per cercare il minimo. A destra del punto più basso il decoder si fida troppo poco del codice.',
        'Only d varies along the curve, from 1 to 50%. Adjust the decoder to find the minimum. To the right of the lowest point the decoder trusts the code too little.',
      ),
      objective(d, e, rate),
      'd* = ' + pct(e) + ' · Δ = ' + bit(gap),
      { bound, gap, rate, distortion },
    ),
  ];
}
function objective(d, e, rate) {
  const curve = range(
    50,
    (i) => rate + (1 - e) * bits(1 - (i + 1) / 100) + e * bits((i + 1) / 100),
  );
  const x = 52 + ((100 * d - 1) * 420) / 49;
  return (
    graph([curve], ['d →'], 49, '−ELBO · bit') +
    rect(x - 4, 180 - (125 * curve[Math.round(d * 100) - 1]) / Math.max(...curve) - 4, 8, 8, C, C) +
    text(55, 215, '1%', C, 16) +
    text(467, 215, '50%', C, 16)
  );
}
export const elbo = {
  control: [t('Errore encoder e', 'Encoder error e'), 1, 50, 1, 10, '%'],
  params: [param('decoder', t('Errore decoder d (%)', 'Decoder error d (%)'), 50, 25, 1)],
  run: variational,
};

export function judge(q) {
  const p = [0.5, 0.5],
    fake = binary(q),
    mix = p.map((v, i) => (v + fake[i]) / 2);
  const real = p.map((v, i) => v / (2 * mix[i]));
  const remaining = sum(mix.map((v, i) => v * h(real[i])));
  return { q, mix, real, remaining, js: (kl(p, mix) + kl(fake, mix)) / 2 };
}
function game(percent, { rate = 4 } = {}) {
  const q = percent / 100,
    info = judge(q);
  const { mix, real, remaining, js } = info;
  // Obiettivo ridotto dopo l'ottimizzazione di D. Si aggiorna il logit della Bernoulli.
  const slope =
    q > 0 && q < 1 ? 0.5 * q * (1 - q) * Math.log2((q * mix[0]) / ((1 - q) * mix[1])) : 0;
  const next = q === 0 || q === 1 ? q : logistic(Math.log(q / (1 - q)) - rate * slope);
  const labels = [t('Cerchio', 'Circle'), t('Quadrato', 'Square')];
  return [
    step(
      t('Origini', 'Sources'),
      'choice',
      t('Due atelier, due forme', 'Two workshops, two shapes'),
      t(
        'L’atelier vero consegna tanti quadrati quanti cerchi. Il generatore regola la quota di quadrati. Una moneta equa sceglie l’atelier prima di ogni consegna.',
        'The real workshop ships as many squares as circles. The generator controls its fraction of squares. A fair coin selects the workshop for each delivery.',
      ),
      bars(
        ['P(○)', 'P(□)', 'Q(○)', 'Q(□)'],
        [0.5, 0.5, 1 - q, q],
        3,
        t('Probabilità per atelier', 'Probabilities by workshop'),
      ),
      'H(C) = 1 bit · Q(□) = ' + pct(q),
      { q },
    ),
    step(
      t('Miscela', 'Mixture'),
      'stack',
      t('Togli le etichette', 'Remove the labels'),
      t(
        'Mescola le due consegne in parti uguali. Per ogni forma la parte azzurra viene dall’atelier vero e la parte verde dal generatore. La loro lunghezza complessiva dà la frequenza di quella forma.',
        'Mix the two deliveries equally. Within each shape blue represents real items and green generated ones. Their combined length gives the frequency of that shape.',
      ),
      text(260, 30, 'M = (P + Q) / 2') +
        mix
          .map((m, i) => {
            const y = 70 + i * 81;
            return (
              text(75, y + 20, labels[i], C, 18) +
              rect(137, y, 85, 27, C, C, 0.6) +
              rect(222, y, (m - 0.25) * 340, 27, G, G, 0.65) +
              text(449, y + 20, pct(m), G, 18)
            );
          })
          .join(''),
      'M(□) = ' + pct(mix[1]),
      { mix },
    ),
    step(
      t('Giudice', 'Judge'),
      'lens',
      t('Chi ha prodotto il pezzo?', 'Who made the item?'),
      t(
        'Osserva solo la forma. Dividi la parte reale per il totale della sua riga. È la probabilità di provenienza reale che minimizza la perdita logaritmica del giudice.',
        'Observe only the shape. Divide the real contribution by the row total. This is the probability of real origin that minimises the judge’s log loss.',
      ),
      bars(labels, real, 1, 'D*(x) = P(C = 1 ∣ X = x)'),
      'D*(□) = ' + fmt(0.25) + ' / ' + fmt(mix[1]) + ' = ' + pct(real[1]),
      { real },
    ),
    step(
      'JS',
      'bars',
      t('Misura quanto tradisce la forma', 'Measure how much shape gives away'),
      t(
        'Calcola l’incertezza sulla provenienza dopo ogni forma e fai la media con le frequenze del miscuglio. Ogni bit risparmiato dal giudice rivela una differenza fra gli atelier.',
        'Compute uncertainty about origin after each shape and average using the mixture frequencies. Every bit saved by the judge reveals a difference between the workshops.',
      ),
      bars(['H(C)', 'H(C ∣ X)', 'I(C; X)'], [1, remaining, js], 2, 'I(C; X) = JS(P,Q)', bit),
      '1 − ' + fmt(remaining, 4) + ' = ' + bit(js),
      info,
    ),
    step(
      t('Aggiorna', 'Update'),
      'dial',
      t('Sposta la leva del generatore', 'Move the generator’s lever'),
      q === 0 || q === 1
        ? t(
            'Agli estremi il logit sarebbe infinito. Qui mostriamo il limite del passo, che si annulla. Rientra al 5% o al 95% per ripristinare il movimento.',
            'At an endpoint the logit would be infinite. We show the limiting step, which vanishes. Return to 5% or 95% to restore motion.',
          )
        : t(
            'Applichiamo un passo di discesa al logit che regola i quadrati. A quote uguali il gradiente è nullo. Ricalcoliamo il giudice ideale. La prova riparte sempre dal valore scelto.',
            'Take one descent step on the logit controlling the share of squares. At equal shares the gradient is zero. Recompute the ideal judge. Each trial starts from the selected value.',
          ),
      flow(
        ['Q(□)', 'Q′(□)', 'P(□)'],
        [pct(q), pct(next), '50%'],
        1,
        'η = ' + rate + ' · ∂JS/∂a = ' + fmt(slope, 5),
      ),
      'JS = ' + bit(js) + ' → ' + bit(judge(next).js),
      { ...info, slope, next },
    ),
  ];
}
export const divergence = {
  control: [t('Quadrati generati', 'Generated squares'), 0, 100, 5, 90, '%'],
  params: [param('rate', t('Ampiezza del passo η', 'Step size η'), 8, 4)],
  run: game,
};

// Catena binaria simmetrica. Per la legge inversa serve anche la distribuzione
// al tempo precedente. L'informazione è fra il primo e l'ultimo fotogramma.
export function chain(prior, e, s) {
  const flip = (1 - (1 - 2 * e) ** s) / 2;
  const p = prior * (1 - flip) + (1 - prior) * flip;
  return { flip, p, mutual: h(p) - h(flip) };
}
function noise(s, { prior = 80, error = 10, observation = 1, draw = 60 } = {}) {
  const x = prior / 100,
    e = error / 100;
  const path = range(s + 1, (j) => chain(x, e, j));
  const { flip, p, mutual } = path[s],
    before = path[s - 1].p;
  const joint = binary(before).map((v, i) => v * (i === observation ? 1 - e : e));
  const evidence = sum(joint),
    posterior = joint[1] / evidence;
  const original = (x * (observation ? 1 - flip : flip)) / evidence;
  const sample = Number(draw / 100 < posterior);
  const state = {
    prior: x,
    e,
    s,
    flip,
    p,
    mutual,
    before,
    joint,
    posterior,
    original,
    observation,
    sample,
  };
  return [
    step(
      t('Rumore', 'Noise'),
      'signal',
      t('Un pixel che può cambiare stato', 'A pixel that can switch state'),
      t(
        'Un pixel acceso può spegnersi e uno spento può accendersi. A ogni passo la moneta del rumore è nuova. Mostriamo solo l’ultimo passaggio in avanti.',
        'An on pixel can turn off and an off pixel can turn on. Each step uses a fresh noise coin. This shows only the final forward step.',
      ),
      channel('Xₜ₋₁', 'Xₜ', before, e),
      't = ' + s + ' · P(Xₜ = 1) = ' + pct(p),
      state,
    ),
    step(
      t('Catena', 'Chain'),
      'cable',
      t('Due inversioni si annullano', 'Two flips cancel'),
      t(
        'Sostituisci la catena con un unico canale. Il pixel finale è diverso dal primo soltanto dopo un numero dispari di inversioni.',
        'Replace the chain by a single channel. The last pixel differs from the original only after an odd number of flips.',
      ),
      channel('X₀', 'Xₜ', x, flip),
      'P(Xₜ ≠ X₀) = ' + pct(flip),
      state,
    ),
    step(
      t('Memoria', 'Memory'),
      'memory',
      t('Quanto resta del primo pixel?', 'How much of the first pixel survives?'),
      t(
        'L’incertezza del pixel osservato può crescere proprio mentre la memoria dell’originale svanisce. L’asse orizzontale va da zero al passo scelto.',
        'Uncertainty in the observed pixel can rise even as memory of the original fades. The horizontal axis runs from zero to the selected step.',
      ),
      graph(
        [path.map((z) => h(z.p)), path.map((z) => z.mutual)],
        ['H(Xₜ)', 'I(X₀; Xₜ)'],
        s,
        '0 → ' + s + ' · bit',
      ),
      'I = ' + fmt(h(p), 4) + ' − ' + fmt(h(flip), 4) + ' = ' + bit(mutual),
      state,
    ),
    step(
      'Bayes',
      'lens',
      t('Quale stato ha preceduto l’osservazione?', 'Which state preceded the observation?'),
      t(
        'Tieni solo i due cammini compatibili con il pixel osservato. Le barre mostrano probabilità congiunte. Dividile per la loro somma per ottenere la distribuzione inversa.',
        'Keep only the two paths leading to the observed pixel. The bars show joint probabilities. Divide by their sum to get the reverse distribution.',
      ),
      bars(['0 → ' + observation, '1 → ' + observation], joint, 1, 'Xₜ = ' + observation),
      'P(Xₜ₋₁ = 1 ∣ Xₜ) = ' + fmt(joint[1], 5) + ' / ' + fmt(evidence, 5) + ' = ' + pct(posterior),
      state,
    ),
    step(
      t('Estrai', 'Draw'),
      'coins',
      t('Simula un passo indietro', 'Sample one reverse step'),
      t(
        'Estrai 1 quando il numero u è nella fascia azzurra. Stai simulando un predecessore plausibile. La probabilità del pixel iniziale è un’altra domanda, salvo al primo passo.',
        'Draw 1 if u lies in the blue region. This simulates a plausible predecessor. Inferring the original pixel is a different question except at the first step.',
      ),
      text(260, 30, 'P(Xₜ₋₁ = 1 ∣ Xₜ) = ' + pct(posterior)) +
        rect(40, 90, 440 * posterior, 38, C, C, 0.7) +
        rect(40 + 440 * posterior, 90, 440 * (1 - posterior), 38, G, G, 0.65) +
        text(40 + 4.4 * draw, 80, '▼', C) +
        text(260, 174, 'u = ' + fmt(draw / 100) + ' → ' + sample) +
        text(260, 208, 'P(X₀ = 1 ∣ Xₜ) = ' + pct(original), G, 18),
      'Xₜ = ' + observation + ' → Xₜ₋₁ = ' + sample + ' · P(X₀ = 1 ∣ Xₜ) = ' + pct(original),
      state,
    ),
  ];
}
export const reverse = {
  control: [t('Passi di rumore', 'Noise steps'), 1, 20, 1, 6, ''],
  params: [
    param('prior', t('Pixel accesi all’inizio (%)', 'Initially on (%)'), 95, 80, 5, 5),
    param('error', t('Inversione a ogni passo (%)', 'Flip probability per step (%)'), 50, 10),
    param('observation', t('Pixel osservato', 'Observed pixel'), 1, 1),
    param('draw', t('Numero di prova u (%)', 'Trial number u (%)'), 99, 60),
  ],
  run: noise,
};
