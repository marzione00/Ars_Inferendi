import { localize } from './locale.js';

export const copy = {
  corpusLanguage: localize(
    'Il modello ha studiato frasi italiane. Prova a cambiare il numero del soggetto.',
    'This model learned from Italian sentences. Compare “il cane” (the dog) with “i cani” (the dogs). The verbs “abbaia” and “abbaiano” mean “barks” and “bark”.',
  ),

  choice: localize('Scelta', 'Choice'),
  append: localize('Aggiungi «', 'Append “'),
  endOfSentence: localize('Fine della frase', 'End of sentence'),
  bitsAfterTheRule: localize(' bit · dopo la regola ', ' bits · after the rule '),
  lastTokenFullStop: localize('Ultimo token · punto', 'Last token · full stop'),
  predictionBeforeChoice: localize('Previsione prima della scelta', 'Prediction before choice'),
  thePointStopsTheGeneration: localize(
    'Il punto arresta la generazione.',
    'The point stops the generation.',
  ),
  sentenceComplete: localize('Frase conclusa', 'Sentence complete'),
  limitOf160CharactersShortenThe: localize(
    'Limite di 160 caratteri. Accorcia il testo per continuare.',
    'Limit of 160 characters. Shorten the text to continue.',
  ),
  theDrawSelectedASpecialSymbol: localize(
    'È stato scelto un simbolo speciale. Modifica l’estrazione o il contesto.',
    'The draw selected a special symbol. Change the draw or the context.',
  ),
  endOfSentenceGoBackOr: localize(
    'Fine della frase. Torna indietro o prova un altro inizio.',
    'End of sentence. Go back or try a different beginning.',
  ),
  marksAnUnknownWordAllWords: localize(
    '‹?› indica una parola sconosciuta. Il modello non distingue le parole fuori dal suo lessico.',
    '‹?› marks an unknown word. All words outside the vocabulary have the same identifier.',
  ),
  onlyTheLast16PositionsFit: localize(
    'Contesto troncato alle ultime 16 posizioni. Le posizioni ripartono da zero.',
    'Only the last 16 positions fit. Position numbering starts again at zero.',
  ),
  product: localize('Prodotto', 'Product'),
  weight: localize('Peso', 'Weight'),
  test: localize('Prova', 'Test'),
  validation: localize('Validazione', 'Validation'),
  training: localize('Addestramento', 'Training'),
  selectedToken: localize('Token scelto', 'Selected token'),
  readTheFullCorpus: localize('Leggi il corpus completo', 'Read the full corpus'),
  qIsTheOriginalPredictionThe: localize(
    'Q è la previsione originale. La colonna «Scelta» applica la regola di campionamento. Le righe sono ordinate per Q decrescente.',
    'Q is the original prediction. The Choice column applies the sampling rule. The rows are in descending order of Q.',
  ),
  all26Probabilities: localize('Tutte le 26 probabilità', 'All 26 probabilities'),
  addTheProductsOfTheNormalised: localize(
    'Somma i prodotti fra le coordinate normalizzate h e i pesi U della colonna scelta. Le somme usano i valori completi.',
    'Add the products of the normalised coordinates h and the weights U in the selected column. Calculations use unrounded values.',
  ),
  vocabularyColumn: localize('Colonna del vocabolario', 'Vocabulary column'),
  reconstructALogitFrom32Weights: localize(
    'Ricostruisci un logit dai 32 pesi',
    'Reconstruct a logit from 32 weights',
  ),
  theQueryAtTheLastPosition: localize(
    'La query dell’ultima posizione confronta le chiavi disponibili. La barra mostra il peso dopo la softmax. Il contributo alla prima coordinata è il peso moltiplicato per la prima componente di V.',
    'The query at the last position compares the available keys. The bar shows the weight after softmax. The contribution to the first coordinate equals the weight times the first component of V.',
  ),
  second: localize('Seconda', 'Second'),
  first: localize('Prima', 'First'),
  head: localize('Testa', 'Head'),
  second2: localize('Secondo', 'Second'),
  first2: localize('Primo', 'First'),
  block: localize('Blocco', 'Block'),
  followTheSignalThroughBothHeads: localize(
    'Segui il segnale nelle due teste',
    'Follow the signal through both heads',
  ),
  restart: localize('Ricomincia', 'Restart'),
  back: localize('Indietro', 'Back'),
  appendToken: localize('Aggiungi il token', 'Append token'),
  probabilitiesOfTheFiveLeadingCandidates: localize(
    'Probabilità dei cinque candidati principali',
    'Probabilities of the five leading candidates',
  ),
  draw: localize('Estrazione', 'Draw'),
  nextTokenSelection: localize('Scelta del prossimo token', 'Next token selection'),
  onlyTheDog: localize('Solo il cane', 'Only the dog'),
  longSentence: localize('Frase lunga', 'Long sentence'),
  plural: localize('Plurale', 'Plural'),
  singular: localize('Singolare', 'Singular'),
  textToComplete: localize('Testo da completare', 'Text to complete'),
  value18560WeightsRunsLocally: localize(
    '18.560 pesi · calcolo locale',
    '18,560 weights · runs locally',
  ),
  writeToTheTinyGpt: localize('Scrivi al piccolo GPT', 'Write to the tiny GPT'),
};
