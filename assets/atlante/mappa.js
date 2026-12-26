import { localize as t } from '../i18n/locale.js';
import { notebooks } from './indice.js';

const label = t('Quaderni', 'Notebooks');
const machine = t('Macchina', 'Machine');
const glossary = t('Glossario', 'Glossary');
const indexLink = `<a class="button" href="#quaderni">${t('6 quaderni', '6 notebooks')}</a>`;
export const toolsLink = `<a class="button" href="mathematica/">Mathematica</a><a class="button" href="glossario/">${glossary}</a>${indexLink}`;
export const heading = t('Sei quaderni di modelli', 'Six model notebooks');
export function shelf() {
  const topics = [
    ['SVM', 'Random Forest', 'Gradient boosting'],
    ['PCA', t('Regola di Oja', 'Oja’s rule'), t('Miscele gaussiane', 'Gaussian mixtures')],
    ['CNN', 'ResNet', 'Autoencoder'],
    ['GAN', 'VAE', t('Diffusione', 'Diffusion')],
    ['Q-learning', t('Premi lontani', 'Distant prizes'), 'Policy gradient'],
    [t('Mutazione', 'Mutation'), t('Incrocio', 'Crossover')],
  ];
  const questions = t(
    [
      'Quanto conta la distanza dal confine?',
      'Quale informazione resta in una proiezione?',
      'Come riconosci un bordo che si sposta?',
      'Che cosa impara una rete dal rumore?',
      'Come cambia una scelta dopo un premio?',
      'Quanti bit acquista una popolazione che viene selezionata?',
    ],
    [
      'How much does distance from a boundary matter?',
      'What survives a projection?',
      'How can you recognise a moving edge?',
      'What can a network learn from noise?',
      'How does a reward change a choice?',
      'How many bits does a population under selection acquire?',
    ],
  );
  return `<div class="crumb"><a href="#libro">${t('Indice del libro', 'Book contents')}</a><span>/</span>${label}</div>
 <h1>${heading}</h1>
 <p class="lead">${t('Scegli una domanda oppure segui i quaderni in ordine. Per ogni modello puoi osservare il calcolo e verificare una previsione.', 'Pick a question or read the notebooks in order. Each model lets you follow a calculation and check a prediction.')}</p>
 <div class="tools map-links"><a class="button primary" href="macchina/">${machine}</a><a class="button" href="mathematica/">Mathematica</a><a class="button" href="glossario/">${glossary}</a></div>
 <ol class="shelf">${notebooks
   .map(
     ({ path, title, labs }, i) => `<li>
 <a href="${path}/" class="chapter-link">
 <img src="${path}/tavola.svg" alt="" width="640" height="286"><div><span class="eyebrow">${label} / 0${i + 1}</span><h2>${title}</h2><p>${questions[i]}</p></div></a>
 <nav aria-label="${title}">${labs.map((id, j) => `<a href="${path}/#${id}">${topics[i][j]}</a>`).join('')}</nav>
 </li>`,
   )
   .join('')}</ol>
 <h2 class="map-links">${t('Prosegui nel libro', 'Continue in the book')}</h2>
 <div class="tools map-links">${[
   ['memoria/#lstm', 'LSTM'],
   ['scala/#esperti', 'Mixture of Experts'],
   ['scala/#posizione', 'RoPE'],
   ['scala/#cache', 'KV cache'],
   ['assistente/#lora', 'LoRA'],
   ['assistente/#preferenze', 'RLHF'],
 ]
   .map(([link, text]) => `<a class="button" href="${link}">${text}</a>`)
   .join('')}</div>`;
}
