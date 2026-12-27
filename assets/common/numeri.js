// Operazioni elementari condivise da laboratori, figure e glossario.
export const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const sum = (a) => a.reduce((x, y) => x + y, 0);
export const logistic = (x) => 1 / (1 + Math.exp(-x));
/** Campana di Gauss con media m e scarto tipico s. */
export const bell = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));
/** Valori estratti da una campana di media zero e scarto uno, da un generatore uniforme fra 0 e 1. */
export const normal = (uniform) => () =>
  Math.sqrt(-2 * Math.log(1 - uniform())) * Math.cos(2 * Math.PI * uniform());
