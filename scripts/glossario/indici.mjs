// Indice analitico e indice dei nomi, ricavati leggendo i manoscritti.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { chapters } from '../../assets/indice.js';
import { notebooks, volumes } from '../../assets/atlante/indice.js';
import { lessons } from '../atlante/testi.mjs';
import { localize as t } from '../../assets/i18n/locale.js';
import { treatise } from '../libro/trattazione.mjs';
import { entries } from './voci.mjs';

const plain = (html) =>
  html
    .replace(/\{\{[^{}]*\}\}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replaceAll('&nbsp;', ' ')
    .replace(/\s+/g, ' ');
function read(folder, path, lang) {
  const theory = folder === 'chapters' ? treatise(path, lang).sections : null;
  // La trattazione si legge al suo posto. Le formule non contano come parole.
  const html = readFileSync(`content/${folder}/${path}/${lang}.html`, 'utf8').replace(
    /\{\{trattazione:([a-z0-9-]+)\}\}/g,
    (_, id) => theory.get(id).replace(/<math[^]*?<\/math>/g, ' '),
  );
  return new Map(
    html
      .split('<section id="')
      .slice(1)
      .map((block) => {
        const id = block.slice(0, block.indexOf('"'));
        const title = block.match(/<h2[^>]*>([^]*?)<\/h2>/);
        assert.ok(title, path + '#' + id);
        return [
          id,
          { title: plain(title[1]).trim(), body: plain(block.slice(block.indexOf('>') + 1)) },
        ];
      }),
  );
}

export const books = [
  ...chapters.map(({ path, title }, i) => ({
    path,
    title,
    folder: 'chapters',
    label: t('Capitolo ', 'Chapter ') + (i + 1),
  })),
  ...notebooks.map(({ path, title }, i) => ({
    path,
    title,
    folder: 'notebooks',
    label: t('Quaderno 0', 'Notebook 0') + (i + 1),
  })),
];
// Le sezioni nell'ordine del libro, con il testo nelle due lingue.
export const sections = new Map();
for (const { path, folder, label } of books) {
  const [it, en] = ['it', 'en'].map((lang) => read(folder, path, lang));
  assert.deepEqual([...it.keys()], [...en.keys()], path);
  for (const [id, { title, body }] of it)
    sections.set(path + '#' + id, {
      path,
      label,
      // Tutte le pagine chiudono con lo stesso titolo, e negli elenchi basta il contenuto.
      title:
        id === 'letture' ? t('Note e letture', 'Notes and readings') : t(title, en.get(id).title),
      it: body,
      en: en.get(id).body,
    });
}
for (const id of volumes.find((v) => v.path === 'mathematica').labs)
  sections.set('mathematica#' + id, {
    path: 'mathematica',
    label: 'Mathematica',
    title: lessons[id].title,
    it: '',
    en: '',
  });
const order = [...sections.keys()];
const rank = (key) => order.indexOf(key);

// Forme con cui un termine compare nei testi, italiane e inglesi.
const forms = {
  sorgente: ['sorgent[ei]', 'sources? of (?:symbols|outcomes)|the source'],
  bit: ['un bit', 'one bit'],
  entropia: ['entropia', 'entropy'],
  microstato: [
    'microstat[oi]|macrostat[oi]|molteplicità',
    'microstates?|macrostates?|multiplicity',
  ],
  'entropia-fisica': ['Boltzmann|Gibbs|Clausius', 'Boltzmann|Gibbs|Clausius'],
  tipica: [
    'tipic(?:a|he) (?:sequenz|strisc)|sequenz[ae] tipic(?:a|he)',
    'typical (?:sequence|strip)s?',
  ],
  mutua: ['informazione mutua', 'mutual information'],
  incrociata: ['entropia incrociata', 'cross-entropy'],
  kl: ['Kullback|KL\\(|divergenza', 'Kullback|KL\\(|divergence'],
  condizionata: ['probabilità condizionat[ae]', 'conditional probabilit(?:y|ies)'],
  prior: ['a priori', 'priors?'],
  posteriore: ['a posteriori', 'posteriors?'],
  bayes: ['regola di Bayes', 'Bayes’s rule'],
  deciban: [
    'deciban|peso dell(?:’evidenza|o scatto|a testimonianza)',
    'decibans?|weight of (?:the )?evidence',
  ],
  indipendenza: [
    'indipendenza condizionata|indipendenti dat[ao]',
    'conditional independence|conditionally independent',
  ],
  marginale: ['marginal\\w+', 'marginal\\w+'],
  fisher: ['informazione di Fisher', 'Fisher information'],
  'fisher-rao': ['Fisher–Rao', 'Fisher–Rao'],
  prefisso: ['a prefisso', 'prefix code'],
  huffman: ['Huffman', 'Huffman'],
  aritmetica: ['codifica aritmetica', 'arithmetic coding'],
  mdl: ['minima di descrizione|MDL', 'description length|MDL'],
  markov: [
    'caten[ae] di Markov|Markov (?:contò|scelse|prese)|taccuin[oi] delle transizioni',
    'Markov chains?|Markov counted|transition notebooks?',
  ],
  canale: ['canale (?:binario )?(?:a)?simmetrico', '(?:a)?symmetric channel'],
  ripetizione: ['tre copie|voto a maggioranza', 'three copies|majority vot(?:e|ing)'],
  'distanza-hamming': ['distanza di Hamming', 'Hamming distance'],
  controllo: ['cifr[ae] di controllo|codice di Hamming', 'check digits?|Hamming code'],
  interlacciamento: ['interlacciament\\w+', 'interleav\\w+'],
  capacita: ['capacità (?:del|di una) (?:canale|linea)', 'capacity of (?:the|a) (?:channel|line)'],
  rumore: ['termic[oa]|agitazione elettrica|Nyquist', 'thermal|Nyquist'],
  quadrati: ['minimi quadrati', 'least squares'],
  perdita: ['perdita', 'loss'],
  grad: ['gradient[ei]', 'gradients?'],
  tasso: ['tasso di apprendimento', 'learning rate'],
  overfitting: ['sovradattament\\w+', 'overfit\\w*'],
  validazione: ['validazione', 'validation'],
  densita: ['campana|campane|densità', 'bell|bells|density'],
  derivata: ['derivat[ae]', 'derivatives?'],
  mse: [
    'errore quadratico|MSE|quadrati degli (?:scarti|errori)',
    'squared error|MSE|squared (?:residuals|differences)',
  ],
  supervisionato: ['(?:non )?supervisionato', '(?:un)?supervised learning'],
  guadagno: ['guadagno di informazione', 'information gain'],
  albero: ['alber[oi]', 'trees?'],
  kmeans: ['centr[oi] più vicin[oi]|K-means|due centri', 'nearest centre|K-means|two centres'],
  neurone: ['neuron[ei]', 'neurons?'],
  nascosto: [
    'strat[oi] nascost[oi]|stad[io] nascost[oi]|rappresentazion[ei]',
    'hidden (?:layers?|stages?)|representations?',
  ],
  backprop: ['all’indietro|errore (?:che )?risale', 'backpropagation|error (?:that )?climbs'],
  campionamento: ['campionament\\w+', 'sampling'],
  autoregressiva: ['uscite come ingressi|modelli autoregressivi', 'outputs as inputs'],
  ngramma: ['n-gramm[ai]|trigramm[ai]|bigramm[ai]', 'n-grams?|trigrams?|bigrams?'],
  smoothing: ['smoothing|regola di Laplace', 'smoothing the sequence|Laplace’s rule'],
  'good-turing': ['regola di Turing|voci uniche', 'Turing’s rule|unique entries'],
  token: ['token', 'tokens?'],
  onehot: ['one-hot', 'one-hot'],
  vettore: ['vettor[ei]', 'vectors?'],
  percettrone: ['percettron[ei]', 'perceptrons?'],
  logit: ['logit', 'logits?'],
  sgd: ['batch|SGD', 'batch|SGD'],
  jacobiana: ['jacobian[ao]', 'Jacobian'],
  hopfield: ['Hopfield', 'Hopfield'],
  'serie-temporale': ['serie temporal[ei]', 'time series'],
  autocorrelazione: [
    'correlogramm[ai]|autoregressivo(?! con)|serie autoregressiva',
    'correlograms?|autoregressive series',
  ],
  'media-mobile': ['medi[ae] mobil[ei]', 'moving averages?'],
  passeggiata: ['passeggiat[ae] casual[ei]|valvola bloccata', 'random walks?|stuck valve'],
  arima: ['ARIMA', 'ARIMA'],
  illusoria: ['non-?sense|Yule aveva descritto', 'nonsense|Yule had described'],
  'memoria-lunga': ['memoria lunga|FARIMA', 'long memory|FARIMA'],
  hurst: ['Hurst', 'Hurst'],
  hmm: ['Markov nascosto|caten[ae] nascost[ae]', 'hidden Markov|hidden chains?'],
  'avanti-indietro': [
    'in avanti e a ritroso|lisciamento(?! esponenziale)',
    'forward and backward|(?<!exponential )smoothing (?:is|one)',
  ],
  viterbi: ['Viterbi', 'Viterbi'],
  'baum-welch': ['Baum', 'Baum'],
  kalman: ['filtro di Kalman', 'Kalman filter'],
  'guadagno-kalman': ['guadagno a regime|guadagno si ferma', 'steady gain|gain settles'],
  innovazione: ['innovazion[ei]', 'innovations?'],
  esponenziale: ['lisciamento esponenziale', 'exponential smoothing'],
  particelle: ['particell[ae]', 'particles?'],
  rnn: ['reti? ricorrent[ei]|RNN', 'recurrent networks?|RNN'],
  stato: ['stato nascosto', 'hidden state'],
  svanito: ['attenuazione del gradiente', '(?:vanishing|exploding) gradients?'],
  encoder: ['encoder', 'encoder'],
  attenzione: ['attenzione', 'attention'],
  qkv: ['query|chiave e (?:il )?valore', 'query|key and (?:the )?value'],
  maschera: ['mascher[ae]', 'mask(?:s|ed)?'],
  teste: ['test[ae]', 'heads?'],
  residua: [
    'connession[ei] residu[ae]|si chiama residuo|LayerNorm',
    'residual (?:connection|block)s?|LayerNorm',
  ],
  nucleo: ['top-[kp]', 'top-[kp]'],
  posizione: ['RoPE|posizional\\w+', 'RoPE|positional'],
  temperatura: [
    'temperatura T|T = \d|temperatura unitaria',
    'temperature T|T = \d|unit temperature',
  ],
  parametro: ['parametr[oi]', 'parameters?'],
  cache: ['cache', 'cache'],
  esperti: ['espert[oi]', 'experts?'],
  quantizzazione: ['quantizzazione', 'quanti[sz]ation'],
  sft: ['SFT', 'SFT'],
  rag: ['RAG', 'RAG'],
  soglia: ['tacere|asten\\w+|astensione', 'abstain\\w*|abstention'],
  'energia-libera': ['energia libera', 'free energy'],
  'coperta-markov': ['coperta', 'blanket'],
  'energia-attesa': ['energia libera attesa', 'expected free energy'],
  ambiguita: ['ambiguità', 'ambiguity'],
  svm: ['SVM|vettori di supporto', 'SVM|support vectors?'],
  foresta: ['forest[ae]', 'forests?'],
  pca: ['PCA|component[ei] principal[ei]', 'PCA|principal components?'],
  oja: ['Oja', 'Oja'],
  miscela: ['miscel[ae]', 'mixtures?'],
  em: ['EM', 'EM'],
  recettivo: ['camp[oi] recettiv[oi]', 'receptive fields?'],
  convoluzione: ['convoluzion\\w+|CNN', 'convolution\\w*|CNN'],
  autoencoder: ['autoencoder', 'autoencoders?'],
  gan: ['GAN|discriminatore', 'GAN|discriminator'],
  vae: ['VAE|autoencoder variazionale', 'VAE|variational autoencoder'],
  diffusione: ['diffusione', 'diffusion'],
  rinforzo: ['per rinforzo', 'reinforcement learning'],
  ritorno: ['scont\\w+', 'discount\\w*'],
  policy: ['politica', 'policy'],
  critico: ['critico', 'critic'],
  esplorazione: ['esplor\\w+', 'explor\\w+'],
  merito: ['merito', 'fitness'],
  incrocio: ['incroci\\w+', 'crossover|crossed'],
  mutazione: ['mutazion[ei]|errori di copia', 'mutations?|copying errors'],
};
const count = (body, pattern, flags = 'gu') =>
  (body.match(new RegExp(`(?<![\\p{L}\\d])(?:${pattern})(?![\\p{L}])`, flags)) ?? []).length;
const skipped = new Set(['verifica', 'letture']);

/** Per ogni voce le sezioni che la definiscono e, fra le altre, quelle che la nominano di più. */
export const analytic = entries.map(({ id, title, places }) => {
  for (const place of places) assert.ok(sections.has(place), id + ' · ' + place);
  const [it, en] = forms[id] ?? title;
  const found = order
    .filter((key) => !places.includes(key) && !skipped.has(key.split('#')[1]))
    .map((key) => {
      const s = sections.get(key);
      // Si contano le due lingue insieme, così i due indici indicano gli stessi luoghi.
      return [key, Math.max(count(s.it, it, 'giu'), count(s.en, en, 'giu'))];
    })
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1] || rank(a[0]) - rank(b[0]))
    .slice(0, 10)
    .map(([key]) => key);
  return { id, places: [...places, ...found].sort((a, b) => rank(a) - rank(b)), main: places };
});
assert.deepEqual(
  Object.keys(forms).filter((id) => !entries.some((e) => e.id === id)),
  [],
);

// Cognome, nome e, dove il cognome da solo trarrebbe in inganno, la forma da cercare nel testo italiano.
const people = [
  ['Ainslie', 'Joshua'],
  ['Austen', 'Jane'],
  ['Ba', 'Jimmy', 'Kingma e Ba|J\\. Ba'],
  ['Bahdanau', 'Dzmitry'],
  ['Baker', 'James'],
  ['Baum', 'Leonard'],
  ['Bayes', 'Thomas'],
  ['Bengio', 'Yoshua'],
  ['Bock', 'Hans-Hermann'],
  ['Boltzmann', 'Ludwig'],
  ['Boser', 'Bernhard'],
  ['Box', 'George'],
  ['Breiman', 'Leo'],
  ['Bruineberg', 'Jelle'],
  ['Burks', 'Arthur'],
  ['Cho', 'Kyunghyun'],
  ['Chow', 'C. K.'],
  ['Clausius', 'Rudolf'],
  ['Cobb', 'George'],
  ['Cordonnier', 'Jean-Baptiste'],
  ['Cramér', 'Harald'],
  ['Dayan', 'Peter'],
  ['Delambre', 'Jean-Baptiste'],
  ['Dirichlet', 'Peter Gustav Lejeune'],
  ['Dite', 'W.'],
  ['Dong', 'Yihe'],
  ['Donsker', 'Monroe'],
  ['Durbin', 'James'],
  ['Eldridge', 'R. C.'],
  ['Elhage', 'Nelson'],
  ['Elias', 'Peter'],
  ['Elman', 'Jeffrey'],
  ['Fano', 'Robert'],
  ['Ferguson', 'Jack'],
  ['Fisher', 'Ronald', '(?:Ronald|R\\. A\\.) (?:\\w+ )?Fisher|Fisher'],
  ['Floreano', 'Dario'],
  ['Forgy', 'Edward'],
  ['Forney', 'David'],
  ['Friston', 'Karl'],
  ['Gage', 'Philip'],
  ['Galton', 'Francis'],
  ['Gauss', 'Carl Friedrich'],
  ['Gibbs', 'Josiah Willard'],
  ['Gini', 'Corrado'],
  ['Goldstine', 'Herman'],
  ['Good', 'Irving John'],
  ['Goodfellow', 'Ian'],
  ['Gordon', 'Neil'],
  ['Granger', 'Clive'],
  ['Graves', 'Timothy'],
  ['Guyon', 'Isabelle'],
  ['Hamming', 'Richard'],
  ['Hartley', 'Ralph'],
  ['Haviv', 'Adi'],
  ['He', 'Kaiming', 'Kaiming He|K\\. He|He e (?:altri|dai)'],
  ['Hebb', 'Donald'],
  ['Hillis', 'Danny'],
  ['Hinton', 'Geoffrey'],
  ['Ho', 'Jonathan', 'Ho e altri'],
  ['Hochreiter', 'Sepp'],
  ['Hoeffding', 'Wassily'],
  ['Hoff', 'Marcian'],
  ['Hoffmann', 'Jordan'],
  ['Hölder', 'Otto'],
  ['Holtzman', 'Ari'],
  ['Hopfield', 'John'],
  ['Hosking', 'Jonathan'],
  ['Hu', 'Edward', 'Hu e altri'],
  ['Hubel', 'David'],
  ['Huffman', 'David'],
  ['Hurst', 'Harold Edwin'],
  ['Jaynes', 'Edwin T.'],
  ['Jelinek', 'Frederick'],
  ['Jenkins', 'Gwilym'],
  ['Jensen', 'Johan'],
  ['Jiang', 'Albert'],
  ['Johnson', 'John'],
  ['Joyeux', 'Roselyne'],
  ['Kalman', 'Rudolf', '(?<!filtro di )Kalman'],
  ['Kaplan', 'Jared'],
  ['Kearns', 'Michael'],
  ['Kimura', 'Motoo'],
  ['Kingma', 'Diederik'],
  ['Koopman', 'Siem Jan'],
  ['Kraft', 'Leon'],
  ['Krichevsky', 'R. E.'],
  ['Kullback', 'Solomon'],
  ['Laplace', 'Pierre-Simon'],
  ['Legendre', 'Adrien-Marie'],
  ['Leibler', 'Richard'],
  ['Lewis', 'Patrick'],
  ['Linnainmaa', 'Seppo'],
  ['Linsker', 'Ralph'],
  [t('Ljapunov', 'Lyapunov'), 'Aleksandr', 'Ljapunov'],
  ['Lloyd', 'Stuart'],
  ['Loukas', 'Andreas'],
  ['MacKay', 'David J. C.'],
  ['MacQueen', 'James'],
  ['Mandelbrot', 'Benoit'],
  ['Markov', t('Andrej', 'Andrei'), '(?<!coperta di )Markov'],
  ['Mattiussi', 'Claudio'],
  ['McGee', 'Leonard'],
  ['McMillan', 'Brockway'],
  ['Méchain', 'Pierre'],
  ['Michie', 'Donald'],
  ['Mikolov', 'Tomas'],
  ['Murphy', 'Kevin P.'],
  ['Muth', 'John'],
  ['Nadaraya', 'Èlizbar'],
  ['Nyquist', 'Harry'],
  ['Oja', 'Erkki'],
  ['Ouyang', 'Long'],
  ['Panter', 'Philip'],
  ['Parr', 'Thomas'],
  ['Pasco', 'Richard'],
  ['Pearl', 'Judea'],
  ['Pearson', 'Karl'],
  ['Pezzulo', 'Giovanni'],
  ['Polyanskiy', 'Yury'],
  ['Potter', 'James'],
  ['Price', 'Richard'],
  ['Primrose', 'Frank'],
  ['Quinlan', 'John Ross'],
  ['Rabiner', 'Lawrence'],
  ['Rafailov', 'Rafael'],
  ['Rao', 'C. Radhakrishna'],
  ['Rauch', 'Herbert'],
  ['Rissanen', 'Jorma'],
  ['Rosenblatt', 'Frank'],
  ['Rumelhart', 'David'],
  ['Salmond', 'David'],
  ['Schapire', 'Robert'],
  ['Schmidhuber', 'Jürgen'],
  ['Schmidt', 'Stanley'],
  ['Sennrich', 'Rico'],
  ['Shannon', 'Claude E.'],
  ['Smith', 'Adrian', 'Adrian Smith|A\\. F\\. M\\. Smith'],
  ['Sohl-Dickstein', 'Jascha'],
  ['Steinhaus', 'Hugo'],
  ['Striebel', 'Charlotte'],
  ['Su', 'Jianlin', 'Su e altri'],
  ['Szegő', 'Gábor'],
  ['Taylor', 'Brook'],
  ['Thompson', 'Adrian'],
  ['Trofimov', 'V. K.'],
  ['Tung', 'Frank'],
  ['Turing', 'Alan'],
  ['Valiant', 'Leslie'],
  ['Vapnik', 'Vladimir'],
  ['Varadhan', 'S. R. Srinivasa'],
  ['Vaswani', 'Ashish'],
  ['Viterbi', 'Andrew'],
  ['von Neumann', 'John'],
  ['Wald', 'Abraham'],
  ['Walker', 'Gilbert'],
  ['Wallis', 'James'],
  ['Watkins', 'Christopher'],
  ['Watson', 'Geoffrey'],
  ['Welch', 'Lloyd'],
  ['Weldon', 'Walter'],
  ['Welling', 'Max'],
  ['Werbos', 'Paul'],
  ['Widrow', 'Bernard'],
  ['Wiesel', 'Torsten'],
  ['Williams', 'Ronald'],
  ['Wu', 'Yihong'],
  ['Yang', 'Zhilin'],
  ['Yule', 'George Udny'],
  ['Yun', 'Chulhee'],
  ['Zipf', 'George K.'],
];
// Gli autori dei libri di riferimento ricorrono ovunque. Per loro si rinvia alle letture di ogni capitolo.
const gather = (keys) =>
  keys.length < 16
    ? keys
    : [...new Set(keys.map((key) => key.split('#')[0]))].map((path) => path + '#letture');
export const names = people.map(([surname, first, pattern = surname]) => ({
  surname,
  first,
  places: gather(order.filter((key) => count(sections.get(key).it, pattern) > 0)),
}));
