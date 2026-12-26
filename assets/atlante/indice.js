import { localize as t } from '../i18n/locale.js';

export const machines = [
  ['neuroni', t('Rete neurale', 'Neural network'), 'strati/'],
  ['bayes', 'Bayes', 'inferenza/'],
  ['regressione', t('Regressione', 'Regression'), 'apprendimento/'],
  ['alberi', t('Albero di decisione', 'Decision tree'), 'strutture/'],
  ['gruppi', 'K-means', 'strutture/#centri'],
  ['cnn', 'CNN', 'visione/#cnn'],
  ['attenzione', 'Transformer', 'transformer/#riga'],
  ['completa', t('Piccolo GPT', 'Tiny GPT'), 'gpt/#banco'],
];
export const volumes = [
  {
    path: 'macchina',
    title: t('La macchina dell’inferenza', 'The inference machine'),
    labs: machines.map(([id]) => id),
  },
  {
    path: 'mathematica',
    title: 'Mathematica',
    labs: ['probabilita', 'vettori', 'gradiente', 'ottimizzazione', 'logaritmi', 'statistica'],
  },
  {
    path: 'confini',
    title: t('Margini, foreste e correzioni', 'Margins, forests and corrections'),
    labs: ['svm', 'foresta', 'boosting'],
  },
  {
    path: 'proiezioni',
    title: t('Proiezioni e miscele', 'Projections and mixtures'),
    labs: ['pca', 'oja', 'miscela'],
  },
  {
    path: 'visione',
    title: t('Come vede una rete', 'How a network sees'),
    labs: ['cnn', 'resnet', 'autoencoder'],
  },
  {
    path: 'sintesi',
    title: t('Imparare a generare', 'Learning to generate'),
    labs: ['gan', 'vae', 'diffusione'],
  },
  {
    path: 'azioni',
    title: t('Imparare a scegliere', 'Learning to choose'),
    labs: ['qlearning', 'corridoio', 'policy'],
  },
  {
    path: 'selezione',
    title: t('Popolazioni che imparano', 'Populations that learn'),
    labs: ['popolazione', 'incrocio'],
  },
];
export const notebooks = volumes.slice(2);
