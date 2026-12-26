import { localize as t } from '../i18n/locale.js';

export const routes = [
  ['visione', 'pooling', 'CNN', t('Che cosa dimentica la CNN?', 'What does a CNN forget?')],
  ['transformer', 'ablazione', 'Transformer', t('Spegni una testa', 'Switch off one head')],
  ['sintesi', 'elbo', 'VAE', t('Il prezzo del codice latente', 'The price of the latent code')],
  ['sintesi', 'discriminatore', 'GAN', t('Quanto sa il giudice?', 'What does the judge know?')],
  [
    'sintesi',
    'inversa',
    t('Diffusione', 'Diffusion'),
    t('Tornare indietro con Bayes', 'Going back with Bayes'),
  ],
  [
    'gpt',
    'contesto',
    'GPT',
    t('Il costo di dimenticare il soggetto', 'The cost of forgetting the subject'),
  ],
  [
    'scala',
    'bilancio',
    'LLM',
    t('Pesi e parole nello stesso conto', 'Counting weights and words together'),
  ],
];
export const tour = (base = '') =>
  `<nav class="bit-path" aria-label="${t('Misure in bit', 'Measurements in bits')}"><strong>${t('Sette esperimenti in bit', 'Seven experiments in bits')}</strong>${routes.map(([path, id, label, title]) => `<a href="${base}${path}/#${id}" title="${title}">${label}</a>`).join('')}</nav>`;
