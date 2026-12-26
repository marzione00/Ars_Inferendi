import { lens } from '../../assets/misure/letture.js';
import { tour } from '../../assets/misure/percorsi.js';
import { linksFor, sectionsFor } from './approfondimenti.mjs';
import { readFileSync } from 'node:fs';
import { localize as t } from '../../assets/i18n/locale.js';
import { escape } from '../../assets/solidi.js';
import { volumes, machines } from '../../assets/atlante/indice.js';
import { lessons as original } from '../../assets/lessons.js';
import { traces, settings } from '../../assets/experiments.js';
import { network } from '../../assets/atlante/rete.js';
import { maths } from '../../assets/atlante/matematica.js';
import { models } from '../../assets/atlante/modelli.js';
import { exercises } from './esercizi.mjs';
import { lessons } from './testi.mjs';
import { guides, links } from './percorsi.mjs';
import { glossary } from './glossario.mjs';
import { cover } from './tavole.mjs';

const root = t('', 'en/');
const assets = t('../', '../../') + 'assets/';
const sources = t('Letture guidate', 'Guided reading');
const practice = t('Metti alla prova le idee', 'Test your understanding');
const glossaryTitle = t('Glossario matematico', 'Mathematical glossary');
const forward = t('Continua', 'Continue');
const custom = { ...maths, ...models, neuroni: network };
const name = (id) => lessons[id]?.title ?? machines.find((m) => m[0] === id)[1];
const nextLink = (url, title) => `<a href="../${url}">${title}</a>`;

// Il guscio condiviso conserva CSP, preferenze, navigazione e licenza delle due edizioni.
const base = readFileSync(root + 'strutture/index.html', 'utf8');
const footer = base.slice(base.indexOf('<footer'));
const prefs = base.slice(base.indexOf('<div class="prefs js">'), base.indexOf('</aside>'));
function header({ path, title }, intro) {
  return base
    .slice(0, base.indexOf('<header class="cover">'))
    .trimEnd()
    .replaceAll('strutture/', path + '/')
    .replace(' aria-current="location"', '')
    .replace(/<title>.*?<\/title>/, `<title>${title} · Ars Inferendi</title>`)
    .replace(/<meta name="description".*?>/, `<meta name="description" content="${intro}">`)
    .replace('assets/libro.js', 'assets/atlante/studio.js')
    .replace('</head>', `  <link rel="stylesheet" href="${assets}atlante/studio.css">\n</head>`);
}
function panel(id) {
  const experiment = custom[id];
  const [, options, max, , start] = experiment?.control ?? settings[id];
  const value = Array.isArray(options) ? (max ?? 0) : start;
  const frames = experiment ? experiment.run(value) : traces[id](value, 1);
  const still = frames.at(-1);
  const register =
    id === 'neuroni'
      ? `<div class="register js">
 <div class="strip">${t('Registro dei pesi', 'Weight register')} <output data-cost></output></div>
 <table data-register><thead><tr><th>θ</th><th>${t('Prima', 'Before')}</th><th>∂L/∂θ</th><th>${t('Dopo', 'After')}</th></tr></thead>
 <tbody>${['W₁₁', 'W₁₂', 'W₂₁', 'W₂₂', 'v₁', 'v₂'].map((k) => `<tr><th scope="row">${k}</th><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
 </div>`
      : '';
  return `<figure class="panel lab" data-lesson="${id}">
 <div class="strip">${t('Esperimento', 'Experiment')} <span class="position"></span></div>
 <div class="still"><p>${t('Esempio iniziale · ultimo passo', 'Default example · final step')}</p><svg role="img" aria-label="${escape(still.name + ' · ' + still.body).replaceAll('"', '&quot;')}" viewBox="0 0 520 230">${still.diagram}</svg><p>${escape(still.calc)}</p></div>
 <div class="playground js"></div>${register}
 <figcaption>${lessons[id]?.try ?? original[id]?.try ?? t('Cambia l’esito y e confronta i segni dei gradienti al quinto passo. Ogni modifica ripete il calcolo dai sei pesi iniziali.', 'Switch the outcome y and compare gradient signs at step five. Each change repeats the calculation from the six initial weights.')}</figcaption>
 </figure>`;
}
function theory({ eq, math, limit }, id) {
  const expression = escape(eq).replaceAll(' · ', '<br>').replace(/ {3,}/g, '<br>');
  const term = glossary.find(([key]) => key === terms[id]);
  let formula = '<div class="eq">' + expression + '</div>';
  if (term) {
    const [, it, en, , definition, translation] = term;
    const hint = t(definition, translation);
    formula =
      '<div class="formula-box">' +
      formula +
      '<div class="lookup-term js"><button type="button" aria-pressed="false" data-term="' +
      hint +
      '">' +
      t(it, en) +
      '</button> <span class="gloss">' +
      t('Seleziona il termine per leggere la definizione.', 'Select the term for its definition.') +
      '</span></div></div>';
  }
  return `<details data-depth="2" open><summary>${t('Segui il calcolo', 'Work through the calculation')}</summary>
 ${formula}
 <p>${math}</p></details>
 <details data-depth="3"><summary>${t('Derivazione e limiti', 'Derivation and limits')}</summary>
 <p>${limit}</p></details>`;
}
// Nei calcoli i termini rinviano alla definizione completa e all'esempio.
const terms = {
  neuroni: 'backprop',
  bayes: 'posteriore',
  regressione: 'grad',
  alberi: 'mutua',
  gruppi: 'mse',
  attenzione: 'attenzione',
  completa: 'token',
  probabilita: 'prob',
  vettori: 'vettore',
  gradiente: 'derivata',
  ottimizzazione: 'grad',
  logaritmi: 'sorpresa',
  statistica: 'posteriore',
  svm: 'margine',
  foresta: 'varianza',
  boosting: 'sigmoide',
  pca: 'varianza',
  miscela: 'densita',
  cnn: 'vettore',
  resnet: 'jacobiana',
  autoencoder: 'mse',
  vae: 'kl',
  gan: 'incrociata',
  diffusione: 'mse',
  qlearning: 'ritorno',
  policy: 'policy',
};
function concept(id) {
  const [key, it, en, symbol] = glossary.find(([key]) => key === terms[id]);
  return nextLink('mathematica/#voce-' + key, t(it, en) + ' · ' + symbol);
}
function topic(id, path) {
  const lesson = lessons[id];
  return `<section id="${id}">
 <h2>${lesson.title}</h2>
 <p>${lesson.lead}</p>
 ${panel(id)}
 ${lens(id, path)}
 ${theory(lesson, id)}
 <p class="concept">${t('Nel glossario', 'Glossary')} · ${concept(id)}</p>
 </section>`;
}
const net = {
  lead: t(
    'Due sensori danno umidità e copertura nuvolosa su una scala da zero a uno. La rete assegna una probabilità alla pioggia. Fissa il cielo e cambia solo la pagina del diario. In quale direzione si sposteranno i pesi?',
    'Two sensors report humidity and cloud cover on a scale from zero to one. The network predicts a probability of rain. Hold the sky fixed and change only the diary entry. Which way will the weights move?',
  ),
  eq: 'h = σ(Wx) · p = σ(vᵀh) · L = −log₂ P(y | x)',
  math: t(
    'Le due righe di W sono (1, −0,5) e (−1, 1,5). Le uscite nascoste incontrano i pesi v = (1,2, −0,8). La sigmoide σ trasforma un punteggio z in 1/(1 + exp(−z)). Con x = (0,8, 0,4) si ottiene p ≈ 0,602. Per un giorno di pioggia il costo è 0,732 bit. Un passo di 0,5 lo porta a 0,621 bit.',
    'The two rows of W are (1, −0.5) and (−1, 1.5). The hidden outputs meet weights v = (1.2, −0.8). The sigmoid σ turns a score z into 1/(1 + exp(−z)). Input x = (0.8, 0.4) gives p ≈ 0.602. A rainy day costs 0.732 bits. A step size of 0.5 reduces this to 0.621 bits.',
  ),
  limit: t(
    'Per la cross-entropy binaria in bit, la derivata rispetto al punteggio di uscita è δ = (p − y)/ln 2. Ogni peso finale riceve δhᵢ. Per Wᵢⱼ il gradiente è δ vᵢ hᵢ(1 − hᵢ)xⱼ. Usiamo sempre i vecchi valori a destra e sottraiamo η volte il gradiente. Questa rete didattica senza bias esegue un passo su un solo esempio. La perdita media su molti casi stima l’entropia incrociata se sono rappresentativi.',
    'For binary cross-entropy in bits the output score derivative is δ = (p − y)/ln 2. Each final weight receives δhᵢ. The gradient for Wᵢⱼ is δ vᵢ hᵢ(1 − hᵢ)xⱼ. We use old values throughout the right side and subtract η times the gradient. This teaching network has no biases and takes one step on one example. Mean loss over many representative cases estimates cross-entropy.',
  ),
};

function machine() {
  return `${tour('../')}<nav data-machine aria-label="${t('Scegli un modello', 'Choose a model')}">${machines.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
 ${machines
   .map(([id, title, link]) => {
     const l = original[id];
     const lesson =
       id === 'neuroni'
         ? net
         : (lessons[id] ?? { lead: l.intro, eq: l.formula, math: l.math, limit: l.bridge });
     return `<section id="${id}" class="mode" data-index="neuroni">
 <h2>${title}</h2><p>${lesson.lead}</p>
 ${panel(id)}
 ${theory(lesson, id)}
 ${lens(id)}<p>${nextLink(link, t('Apri il capitolo', 'Read the chapter'))} · ${nextLink('mathematica/#glossario', glossaryTitle)}</p>
 </section>`;
   })
   .join('\n')}`;
}
function dictionary() {
  return `<section id="glossario">
 <h2>${glossaryTitle}</h2>
 <p>${t('Cerca in entrambe le lingue, anche per simbolo. Ogni termine porta a un esempio.', 'Search in either language or by symbol. Every entry links to an example.')}</p>
 <div class="lookup js"><label for="cerca">${t('Cerca', 'Search')}</label><input type="search" id="cerca" maxlength="100"><output id="matches" for="cerca"></output></div>
 <div class="lexicon">${glossary
   .map(
     ([id, it, en, s, def, english, path]) => `<details id="voce-${id}" data-alias="${t(en, it)}">
 <summary>${t(it, en)} · <code>${s}</code></summary>
 <p>${t(def, english)} ${nextLink(path, t('Vai all’esempio', 'See example'))}</p></details>`,
   )
   .join('\n')}</div>
 </section>`;
}
function grade(path) {
  const levels = t(
    ['Riconosci', 'Calcola', 'Applica', 'Deduci'],
    ['Recognize', 'Calculate', 'Apply', 'Deduce'],
  );
  return `<section id="verifica"><h2>${practice}</h2>
 ${exercises[path]
   .map(
     ({ correct, prompt, answers, hint, why }, i) => `<div class="quiz" data-hint="${hint}">
 <h3>${i + 1} · ${levels[i]}</h3>
 <p>${prompt}</p>
 <div class="tools js">${answers.map((answer, j) => `<button${j === correct ? ' data-ok' : ''}>${answer}</button>`).join('')}</div>
 <p class="feedback" role="status"></p>
 <details><summary>${t('Soluzione ragionata', 'Worked solution')}</summary><p>${why}</p></details>
 </div>`,
   )
   .join('\n')}
 <div class="row js"><output id="score">${t('0 di 4 risolti', '0 of 4 solved')}</output><button id="retry">${t('Ripeti gli esercizi', 'Try again')}</button></div></section>`;
}

export function renderPage(volume, i) {
  const { path, title, labs } = volume;
  const guide = guides[path];
  const machinePage = path === 'macchina',
    mathPage = path === 'mathematica';
  const next = volumes[i + 1] ?? volumes[0];
  const sections = machinePage
    ? [[labs[0], t('Scegli un modello', 'Choose a model')]]
    : labs.map((id) => [id, name(id)]);
  if (mathPage) sections.push(['glossario', glossaryTitle]);
  sections.push(...linksFor(path));
  sections.push(['verifica', practice], ['letture', sources]);
  const html = `${header(volume, guide.ask)}
 <header class="cover">
 <div>
 <p class="eyebrow"><a href="../#libro">Ars Inferendi</a> / ${i < 2 ? '' : '<a href="../#quaderni">' + t('Quaderni', 'Notebooks') + '</a> / '}${i < 2 ? t('Strumenti', 'Tools') : '0' + (i - 1)}</p>
 <h1>${title}</h1>
 <p class="ask">${guide.ask}</p>
 <p class="lead">${guide.lead}</p>
 <div class="tools"><a class="button primary" href="#${labs[0]}">${machinePage ? t('Apri la macchina', 'Open the machine') : t('Inizia a leggere', 'Start reading')}</a>
 <a class="button" href="${mathPage ? '#glossario' : '../mathematica/#glossario'}">${glossaryTitle}</a></div>
 </div>
 <figure class="clima"><img src="tavola.svg" alt="${name(labs[0])} · ${guide.caption.join(' → ')}" width="640" height="286"><figcaption>${guide.caption.map((label) => `<div><strong>${label}</strong></div>`).join('')}</figcaption></figure>
 </header>
 <div class="reading-grid">
 <aside class="rail" aria-label="${t('Percorso', 'Learning path')}">
 <details class="index" open>
 <summary>${t('In questa pagina', 'On this page')}</summary>
 <nav>${sections.map(([key, text]) => `<a href="#${key}">${text}</a>`).join('\n')}</nav>
 </details>
 ${prefs}</aside>
 <article id="lettura">
 <noscript><p>${t('Le figure mostrano il risultato dell’esempio iniziale. Attiva JavaScript per cambiare i dati.', 'Figures show the result for the default example. Enable JavaScript to change the inputs.')}</p></noscript>
 ${machinePage ? machine() : labs.map((id) => topic(id, path)).join('\n')}
${mathPage ? dictionary() : ''}
${sectionsFor(path)}
 ${grade(path)}
 <section id="letture"><h2>${sources}</h2>
 <ul class="sources">${guide.sources.map(([key, author, note]) => `<li><a href="${links[key]}">${escape(author)}</a>. ${note}</li>`).join('\n')}</ul>
 <h3>${t('Nel libro', 'In the book')}</h3>
 <p>${guide.related.map(([link, label]) => nextLink(link, label)).join(' · ')}</p>
 <nav class="step-nav"><a href="../#libro">${t('Indice del libro', 'Book contents')}</a><a class="button primary" href="../${next.path}/">${forward} · ${next.title}</a></nav>
 </section></article></div></main>
${footer}`;
  return { [root + path + '/index.html']: html, [root + path + '/tavola.svg']: cover(volume) };
}
