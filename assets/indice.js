import { copy } from './i18n/indice.js';
export const chapters = [
  {
    path: 'informazione',
    title: copy.informationSurpriseAndEntropy,
    labs: ['bit', 'entropia'],
  },
  {
    path: 'inferenza',
    title: copy.cluesCausesAndProbability,
    labs: ['bayes', 'grafi'],
  },
  {
    path: 'compressione',
    title: copy.predictionAndCompression,
    labs: ['compressione', 'complessita'],
  },
  {
    path: 'comunicazione',
    title: copy.signalAndNoise,
    labs: ['canale', 'mutua'],
  },
  {
    path: 'apprendimento',
    title: copy.learningFromMistakes,
    labs: ['regressione', 'classificazione'],
  },
  {
    path: 'strutture',
    title: copy.splittingAndClustering,
    labs: ['alberi', 'gruppi'],
  },
  {
    path: 'serie',
    title: copy.thePastOfAMeasurement,
    labs: ['ieri', 'estranee', 'frazione', 'orizzonte'],
    question: copy.howLongDoesYesterdayLast,
  },
  {
    path: 'catena',
    title: copy.aHiddenChain,
    labs: ['avanti', 'indietro', 'cammino', 'regimi'],
    question: copy.whatWasTheWeather,
  },
  {
    path: 'rotta',
    title: copy.followingACourse,
    labs: ['fusione', 'guadagno', 'navetta', 'particelle'],
    question: copy.howMuchTrustTheNewReading,
  },
  {
    path: 'generazione',
    title: copy.fromNeuronsToSequences,
    labs: ['rete', 'generazione'],
  },
  {
    path: 'testo',
    title: copy.fromTextToPrediction,
    labs: ['ngrammi', 'smoothing', 'bpe', 'matrici', 'duplicati', 'perplessita'],
    question: copy.whoIsBarkingOneDogOr,
  },
  {
    path: 'strati',
    title: copy.layersAndRepresentations,
    labs: ['derivata', 'xor', 'mlp', 'softmax', 'ottimizzatori', 'vettori'],
    question: copy.whatDoesANetworkLearnBetween,
  },
  {
    path: 'memoria',
    title: copy.memoryInASequence,
    labs: ['rnn', 'bptt', 'lstm', 'gru', 'encoder', 'additiva'],
    question: copy.howDoesThePluralInDogs,
  },
  {
    path: 'transformer',
    title: copy.insideTheTransformer,
    labs: ['qkv', 'attenzione', 'causalita', 'teste', 'blocco', 'famiglie'],
    question: copy.howDoWeTraceVicinoBack,
  },
  {
    path: 'gpt',
    title: copy.aTinyGptInItalian,
    labs: ['lessico', 'bersagli', 'forward', 'addestramento', 'campionamento', 'completa'],
    question: copy.canItChooseTheVerbWithout,
  },
  {
    path: 'scala',
    title: copy.atTheScaleOfLlms,
    labs: ['dimensioni', 'rope', 'cache', 'gqa', 'esperti', 'quantizzazione'],
    question: copy.whyDoesALongConversationTake,
  },
  {
    path: 'assistente',
    title: copy.fromTextToAssistant,
    labs: ['sft', 'lora', 'rlhf', 'dpo', 'rag', 'verifica'],
    question: copy.whenShouldAModelSayI,
  },
  {
    path: 'curiosita',
    title: copy.actingToKnow,
    labs: ['credenza', 'parete', 'omeostasi', 'indizio', 'almanacco', 'abitudine'],
    question: copy.whenIsItWorthLooking,
  },
];

// Otto accessi rapidi seguono la numerazione dei capitoli. Le nove parti tematiche sono nell’inventario.
const parts = [
  ['informazione', copy.foundations],
  ['inferenza', copy.inference],
  ['comunicazione', copy.channels],
  ['apprendimento', copy.models],
  ['strutture', copy.structures],
  ['serie', copy.time],
  ['generazione', copy.networks],
  ['testo', 'LLM'],
];
const rank = (path) => chapters.findIndex((chapter) => chapter.path === path);
/** Accesso da evidenziare per il capitolo corrente. La conclusione si raggiunge anche dall’indice. */
export const partOf = (path) =>
  rank(path) < chapters.length - 1 && parts.findLast(([first]) => rank(first) <= rank(path))?.[0];
export const menu = (here, base = '') =>
  [
    ...parts.map(([path, name]) => [path, path + '/', name]),
    ['laboratori', '#laboratori', copy.labs],
  ]
    .map(
      ([key, target, name]) =>
        `<a href="${base}${target}"${key === here ? ' aria-current="location"' : ''}>${name}</a>`,
    )
    .join('');
