// Costi ideali in bit per distribuzioni discrete. Gli zeri di P hanno peso nullo.
export const bits = (p) => (p === 1 ? 0 : -Math.log2(p));
export const binary = (p) => [1 - p, p];
export const entropy = (probabilities) =>
  probabilities.reduce((total, p) => (p ? total + p * bits(p) : total), 0);
export const binaryEntropy = (p) => entropy(binary(p));
export const kl = (p, q) =>
  p.reduce((total, x, i) => (x ? total + x * Math.log2(x / q[i]) : total), 0);
