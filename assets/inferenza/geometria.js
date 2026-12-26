// Ogni posizione del quadrante rappresenta una legge di Bernoulli.
// L'informazione è riferita alla coordinata p e a una singola osservazione.
export const fisher = (p) => 1 / (p * (1 - p));
export const angle = (p) => Math.asin(Math.sqrt(p));
export const distance = (p, q) => 2 * Math.abs(angle(q) - angle(p));

// Dopo ogni prova la massa del conteggio k si ripartisce fra k e k+1.
// Si procede a ritroso per conservare i valori del passo precedente.
export function counts(p, n) {
  const mass = Array(n + 1).fill(0);
  mass[0] = 1;
  for (let i = 1; i <= n; i++) {
    for (let k = i; k > 0; k--) mass[k] = (1 - p) * mass[k] + p * mass[k - 1];
    mass[0] *= 1 - p;
  }
  return mass;
}

// Si sceglie una delle due tarature con probabilità 1/2 e la si conserva
// per l'intera serie. A parità di costo si sceglie la più verosimile.
export function compareCalibrations(p, q, n) {
  if (
    ![p, q].every((x) => Number.isFinite(x) && x > 0 && x < 1) ||
    !Number.isInteger(n) ||
    n < 1 ||
    n > 100
  )
    throw new RangeError('calibration');
  const first = counts(p, n),
    second = counts(q, n);
  const overlap = first.map((x, k) => Math.min(x, second[k]));
  const error = overlap.reduce((a, b) => a + b, 0) / 2;
  return { p, q, n, first, second, overlap, error, arc: distance(p, q) };
}
