import { agree, localize as t } from '../i18n/locale.js';
import { pooling } from './visione.js';
import { ablation, context } from './linguaggio.js';
import { elbo, divergence, reverse } from './generativi.js';
import { mdl } from './bilancio.js';

export const experiments = {
  pooling,
  ablazione: ablation,
  elbo,
  discriminatore: divergence,
  inversa: reverse,
  contesto: context,
  bilancio: mdl,
};

// Casi riproducibili. Il quarto campo indica il fotogramma, contando da zero.
const presets = {
  pooling: [
    ['1×1', 4, { window: 0 }],
    ['4×4', 4, {}],
    ['4×4 · ReLU', 4, { activation: 0 }],
  ],
  ablazione: [
    ['B1 · H1', 0, {}],
    ['B2 · H2', 0, { unit: 3 }],
    [t('Integra', 'Intact'), 0, { gain: 1 }],
  ],
  elbo: [
    ['10% / 25%', 10, {}, 3],
    ['10% / 10%', 10, { decoder: 10 }, 3],
    ['50% / 50%', 50, { decoder: 50 }, 3],
  ],
  discriminatore: [
    ['50%', 50, {}, 3],
    ['90%', 90, {}, 3],
    ['100%', 100, {}, 3],
  ],
  inversa: [
    ['t = 1', 1, {}, 2],
    ['t = 6', 6, {}, 2],
    ['t = 20', 20, {}, 2],
  ],
  contesto: [
    ['5 token', 0, { history: 5 }, 3],
    ['2 token', 0, {}, 3],
    ['2 token · T = ½', 0, { temperature: 0.5 }, 3],
  ],
  bilancio: [
    ['2 bit · 10k', 2, { length: 10000 }],
    ['2 bit · 60k', 2, {}],
    ['4 bit · 60k', 4, {}],
  ],
};
for (const [id, lab] of Object.entries(experiments))
  lab.presets = presets[id].map(([name, ...rest]) => [agree(name), ...rest]);
