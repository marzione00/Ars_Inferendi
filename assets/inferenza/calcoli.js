import { binary, binaryEntropy, bits, entropy, kl } from '../common/informazione.js';

// Il banco permette di fissare la composizione del campione, indipendentemente
// dal clima. Le frequenze condizionate sono le ipotesi del modello di Eidra.
export const relay = Object.freeze({ dry: 0.1, rain: 0.3 });
export function bench(dry) {
  const wet = 100 - dry;
  return { dry, wet, falseHits: dry * relay.dry, hits: wet * relay.rain };
}

export function relayReading(prior, active = true) {
  const dry = active ? relay.dry : 1 - relay.dry;
  const rain = active ? relay.rain : 1 - relay.rain;
  const evidence = dry * (1 - prior) + rain * prior;
  const posterior = (rain * prior) / evidence;
  return {
    evidence,
    posterior,
    factor: rain / dry,
    weight: Math.log2(rain / dry),
    surprise: bits(evidence),
    information: kl(binary(posterior), binary(prior)),
    remaining: binaryEntropy(posterior),
  };
}

export function relayChannel(prior) {
  const on = relayReading(prior),
    off = relayReading(prior, false);
  const initial = binaryEntropy(prior);
  const residual = on.evidence * on.remaining + off.evidence * off.remaining;
  return { on, off, initial, residual, mutual: initial - residual };
}

// Si somma sulla presenza dell'ombrello prima di normalizzare.
export function camera(error) {
  const rain = 0.8 * (1 - error) + 0.2 * error;
  const dry = 0.1 * (1 - error) + 0.9 * error;
  return { rain, dry, posterior: (0.3 * rain) / (0.3 * rain + 0.7 * dry) };
}

export const days = 30;
export const opening = 13;
export const evidenceSteps = ['count', 'pulse', 'first', 'copy', 'image'];
// Una sola pioggia nel mese. Finché si osserva il primo scatto, i giorni
// successivi sono censurati. La copia non introduce alcun fattore indipendente.
export function inquiry(trigger, step) {
  if (!Number.isInteger(trigger) || trigger < 1 || trigger > days || !evidenceSteps.includes(step))
    throw new RangeError('inquiry');
  const photo = camera(0.1);
  const weights = Array.from({ length: days }, (_, i) => {
    const day = i + 1;
    if (step === 'count') return 1;
    const wet = trigger === day;
    // Come nella tabella, si cancellano i silenzi comuni e si lavora in
    // decimi. Se piove prima dello scatto resta un silenzio con pioggia.
    let weight = 10 * (wet ? relay.rain : relay.dry);
    if (step === 'pulse') return weight;
    weight *= 10 * (1 - (day < trigger ? relay.rain : relay.dry));
    if (step === 'image') weight *= 100 * (wet ? photo.rain : photo.dry);
    return weight;
  });
  const sum = weights.reduce((s, x) => s + x, 0);
  const distribution = weights.map((x) => x / sum);
  return {
    distribution,
    sameDay: distribution[trigger - 1],
    early: distribution.slice(0, opening - 1).reduce((s, x) => s + x, 0),
    remaining: entropy(distribution),
  };
}

// Soglia uniforme sul tavolo di Bayes, prove di Bernoulli scambiabili.
export function threshold(successes, failures) {
  const total = successes + failures;
  let normalizer = total + 1;
  for (let j = 1; j <= successes; j++) normalizer *= (failures + j) / j;
  // L’integrale della Beta(k+1,n-k+1) da p a 1 è la probabilità di
  // osservare al più k successi in n+1 prove di parametro p.
  function tail(p) {
    let mass = 0,
      coefficient = 1;
    for (let j = 0; j <= successes; j++) {
      mass += coefficient * p ** j * (1 - p) ** (total + 1 - j);
      coefficient *= (total + 1 - j) / (j + 1);
    }
    return mass;
  }
  return {
    interval: (low, high) => Math.min(1, Math.max(0, tail(low) - tail(high))),
    density: (p) => normalizer * p ** successes * (1 - p) ** failures,
    prediction: (successes + 1) / (total + 2),
  };
}
