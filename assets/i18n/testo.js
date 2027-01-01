import { localize } from './locale.js';

export const copy = {
  activateASingleIndex: localize('Accendi un solo indice', 'Activate a single index'),
  addTheRow: localize('Aggiungi la riga ', 'Add row '),
  addToEach: localize('Aggiungi α a tutti', 'Add α to each'),
  afterTheNearEachVerbObserved: localize(
    'Dopo «del vicino» ciascun verbo osservato compare una volta. «Corre» manca.',
    'After “del vicino” each verb observed appears once. “Corre” is missing.',
  ),
  afterTheNeighbourWeCountHow: localize(
    'Dopo «del vicino» si conta quante volte compare «abbaia». Ogni voce ha una tacca iniziale.',
    'After “del vicino” we count how many times “abbaia” appears. Every entry has one initial tally.',
  ),
  bitsForTheVerb: localize(' bit per il verbo', ' bits for the verb'),
  bpeAnswers: ['an', 'ne', 'ca'],
  bpeExplanation: localize(
    'Le coppie «ca» e «an» compaiono tre volte. La prima che si incontra è «ca». Una lista più corta può richiedere più bit per ogni identificativo.',
    'The pairs “ca” and “an” each occur three times. “ca” comes first. A shorter list may need more bits for each identifier.',
  ),
  bpeFormula: localize('(a, b) diventa ab', '(a, b) becomes ab'),
  bpeInstructions: localize(
    'Aumenta il numero di fusioni, poi ricostruisci la frase.',
    'Increase the number of merges, then reconstruct the sentence.',
  ),
  bpeIntro: localize(
    'Le unità di un modello possono essere frammenti di parola. Questa versione di BPE parte dai caratteri e ammette fusioni anche con gli spazi.',
    'The units of a model can be fragments of words. This version of BPE starts from the characters and allows merges with spaces too.',
  ),
  bpeMath: localize(
    'Le fusioni si imparano sui testi di addestramento e si applicano ai testi nuovi nello stesso ordine.',
    'The merges are learnt on the training texts and applied to new texts in the same order.',
  ),
  bpePrompt: localize(
    'A parità di frequenza si sceglie la coppia più a sinistra. Quale si fonde per prima?',
    'Which pair merges first if ties go to the leftmost pair?',
  ),
  bpeQuestion: localize('Quanto si accorcia la lista?', 'How much shorter does the list get?'),
  bpeTitle: localize('Dentro un token', 'Inside a token'),
  bytes: localize(' byte', ' bytes'),
  changeUnits: localize('Cambia unità', 'Change units'),
  characters: localize(' caratteri', ' characters'),
  compareCosts: localize('Confronta il costo', 'Compare costs'),
  context: localize('Contesto', 'Context'),
  contextWords: localize('Parole di contesto', 'Context words'),
  costOfAbbaiaInBits: localize('Costo di abbaia in bit', 'Cost of abbaia in bits'),
  count: localize('Conteggio', 'Count'),
  countAdjacentCouplesChooseTheFirst: localize(
    'Conta le coppie adiacenti, scegli la prima tra le più frequenti e fondi le occorrenze che non si sovrappongono.',
    'Count the adjacent pairs, choose the first among the most frequent and merge the occurrences that do not overlap.',
  ),
  countContinuations: localize('Conta i seguiti', 'Count continuations'),
  counts: localize('Conteggi', 'Counts'),
  cumulativeCost: localize('Costo cumulato ', 'Cumulative cost '),
  difference: localize('Differenza', 'Difference'),
  divideByTheSumSavingA: localize(
    'Dividi per la somma. La parte data all’evento raro è tolta agli altri.',
    'Divide by the sum. The share given to the rare event is taken from the others.',
  ),
  documents: localize(' documenti', ' documents'),
  duplicate: localize('Duplicato', 'Duplicate'),
  duplicatiAnswers: localize(['Separato', 'Con duplicato'], ['Separate', 'With duplicate']),
  duplicatiExplanation: localize(
    'Un vantaggio sul documento duplicato non garantisce lo stesso beneficio su un altro testo.',
    'An advantage on the duplicated document does not guarantee the same benefit on another text.',
  ),
  duplicatiInstructions: localize(
    'Riporta il primo dispaccio nel registro e confronta i bit.',
    'Put the first dispatch back into the register and compare the bits.',
  ),
  duplicatiIntro: localize(
    'Un dispaccio di prova rimasto nel registro fa apparire migliore la macchina. Qui si misura un solo verbo, a vocabolario fisso.',
    'A test dispatch left in the register makes the machine look better. Here a single verb is measured, with a fixed vocabulary.',
  ),
  duplicatiMath: localize(
    'La prova deve misurare la capacità di prevedere dati nuovi.',
    'The test must measure the ability to predict new data.',
  ),
  duplicatiPrompt: localize('Quale confronto è contaminato?', 'Which comparison is contaminated?'),
  duplicatiQuestion: localize(
    'Quanto vale aver già visto la risposta?',
    'What is it worth to have seen the answer already?',
  ),
  duplicatiTitle: localize('Documenti mai visti', 'Unseen documents'),
  fourObservations: localize('Quattro osservazioni', 'Four observations'),
  identicalText: localize('Testo identico · ', 'Identical text · '),
  joinsTheVocabulary: localize(' entra nel lessico', ' joins the vocabulary'),
  matriciAnswers: ['1', '2', '3'],
  matriciExplanation: localize(
    'Le righe corrispondono alle parole, le colonne alle loro coordinate. In una rete questi valori si possono imparare.',
    'The rows correspond to the words, the columns to their coordinates. In a network these values can be learnt.',
  ),
  matriciInstructions: localize(
    'Seleziona cani e procedi una riga alla volta.',
    'Select “cani” and step through the rows one at a time.',
  ),
  matriciIntro: localize(
    'Il vettore one-hot è un selettore. Una matrice contiene una rappresentazione per ogni parola.',
    'A one-hot vector acts as a selector. The matrix holds one representation for each word.',
  ),
  matriciMath: localize(
    'Un vettore di tre numeri, moltiplicato per una matrice 3 × 2, produce due numeri.',
    'A vector of three numbers, multiplied by a 3 × 2 matrix, produces two numbers.',
  ),
  matriciPrompt: localize(
    'Quante coordinate restituisce questa tabella?',
    'How many coordinates does this table return?',
  ),
  matriciQuestion: localize('Quale riga sopravvive?', 'Which row survives?'),
  matriciTitle: localize('Scegliere una riga', 'Selecting a row'),
  merge: localize('Fusione ', 'Merge '),
  model: localize('Modello', 'Model'),
  multiplyTheLineByTheSelector: localize(
    'Moltiplica la riga per il numero a sinistra e aggiungi il risultato alle due coordinate accumulate.',
    'Multiply the row by the number on its left and add the result to the two accumulated coordinates.',
  ),
  ngrammiAnswers: ['vicino', 'del vicino', 'cane del vicino'],
  ngrammiExplanation: localize(
    'Con due parole il contesto è uguale per tutte le frasi. Con tre la distribuzione cambia, anche se il modello non conosce la grammatica.',
    'With two words the context is the same for every sentence. With three the distribution changes, even though the model knows no grammar.',
  ),
  ngrammiInstructions: localize(
    'Confronta le ultime barre usando due e tre parole.',
    'Compare the final bars using two and three words.',
  ),
  ngrammiIntro: localize(
    'Il modello cerca nel registro le ultime parole lette e conta i loro seguiti. I quattro dispacci hanno in comune «del vicino».',
    'The model looks in the register for the last words read and counts their continuations. The four dispatches share “del vicino”.',
  ),
  ngrammiMath: localize(
    'N conta le occorrenze. Un trigramma usa due parole per prevedere la terza.',
    'N counts occurrences. A trigram uses two words to predict the third.',
  ),
  ngrammiPrompt: localize(
    'Quale contesto conserva il soggetto?',
    'Which context keeps the subject?',
  ),
  ngrammiQuestion: localize(
    'Quante parole servono per distinguere cane da cani?',
    'How many words do we need to distinguish “cane” from “cani”?',
  ),
  ngrammiTitle: localize('Contare i seguiti', 'Counting continuations'),
  noContext: localize('Nessun contesto', 'No context'),
  noObservations: localize('Nessuna osservazione', 'No observations'),
  normalise: localize('Normalizza', 'Normalise'),
  numberOfMerges: localize('Numero di fusioni', 'Number of merges'),
  occurrences: localize('Occorrenze', 'Occurrences'),
  of4: localize(' di 4', ' of 4'),
  onlyOneOfTheThreeCoefficients: localize(
    'Uno solo dei tre coefficienti vale uno.',
    'Only one of the three coefficients is one.',
  ),
  onlyTheFollowingsOfTheSame: localize(
    'Si contano soltanto i seguiti dello stesso soggetto.',
    'Only the continuations of the same subject are counted.',
  ),
  partialSum: localize('Somma parziale ', 'Partial sum '),
  perplessitaAnswers: ['3', '6', '8'],
  perplessitaExplanation: localize(
    'Tre decisioni binarie distinguono otto alternative. Confronta sempre lo stesso testo con gli stessi confini.',
    'Three binary decisions distinguish eight alternatives. Always compare the same text with the same boundaries.',
  ),
  perplessitaFormula: localize(
    'PPL = 2 elevato ai bit medi per token',
    'PPL = 2 raised to the mean bits per token',
  ),
  perplessitaInstructions: localize(
    'Confronta i totali dei due predittori.',
    'Compare the totals for the two predictors.',
  ),
  perplessitaIntro: localize(
    'La perplessità trasforma un costo medio in un numero di alternative equiprobabili. Il registro è abbastanza piccolo da rifare i conti a mano.',
    'Perplexity turns a mean cost into a number of equally likely alternatives. The register is small enough for the sums to be checked by hand.',
  ),
  perplessitaMath: localize(
    'Somma le sorprese prima di dividere. Per confrontare segmentazioni diverse occorre un denominatore comune, per esempio i byte dell’originale.',
    'Add the surprises before dividing. To compare different segmentations a common denominator is needed, for example the bytes of the original.',
  ),
  perplessitaPrompt: localize(
    'Con 3 bit medi la perplessità vale…',
    'With an average of 3 bits per token, perplexity is…',
  ),
  perplessitaQuestion: localize(
    'Quanto conviene leggere il contesto?',
    'How much does context help?',
  ),
  perplessitaTitle: localize('Bit e perplessità', 'Bits and perplexity'),
  perplexity: localize('Perplessità', 'Perplexity'),
  probability: localize('Probabilità', 'Probability'),
  pseudocount: localize('Conteggio virtuale α', 'Pseudocount α'),
  read: localize('Leggi «', 'Read “'),
  reconnectTheSymbolsWhileMaintainingThe: localize(
    'Ricongiungi i simboli mantenendo gli spazi. La sequenza originale è intatta.',
    'Join the symbols again, keeping the spaces. The original sequence is intact.',
  ),
  reconstruct: localize('Ricostruisci', 'Reconstruct'),
  sameSentence: localize('Stessa frase', 'The same sentence'),
  sentence: localize('Dispaccio ', 'Dispatch '),
  separate: localize('Separato', 'Separate'),
  separateTheDocuments: localize('Separa i documenti', 'Separate the documents'),
  setTheWindow: localize('Fissa la finestra', 'Set the window'),
  smoothingAnswers: ['1/4', '1/9', '1/5'],
  smoothingExplanation: localize(
    'Quattro osservazioni e cinque tacche fanno nove. Una sola è assegnata a «corre».',
    'Four observations and five tallies make nine. Only one is assigned to “corre”.',
  ),
  smoothingFormula: localize('Q = (N + α) / (totale + 5α)', 'Q = (N + α) / (total + 5α)'),
  smoothingInstructions: localize(
    'Porta α a zero e poi a uno. Guarda anche gli altri verbi.',
    'Take α to zero and then to one. Look at the other verbs too.',
  ),
  smoothingIntro: localize(
    'L’elenco della prova ammette cinque verbi. L’assenza di «corre» in quattro dispacci non dimostra che sia impossibile.',
    'The list for the trial allows five verbs. The absence of “corre” (runs) from four dispatches does not prove that it is impossible.',
  ),
  smoothingMath: localize(
    'Il denominatore cambia insieme ai conteggi. La probabilità totale deve restare uno.',
    'The denominator changes along with the counts. The total probability must remain one.',
  ),
  smoothingPrompt: localize('Con α = 1 quanto vale Q(corre)?', 'With α = 1, what is Q(corre)?'),
  smoothingQuestion: localize(
    'Quanto costa una sorpresa impossibile?',
    'How much does an impossible surprise cost?',
  ),
  smoothingTitle: localize('La parola mai vista', 'An unseen word'),
  surprise: localize('Sorpresa', 'Surprise'),
  theFirstSentenceIsTheTest: localize(
    'Il primo dispaccio serve per la prova. Il vocabolario di dieci voci è fissato in anticipo per entrambe le condizioni.',
    'The first dispatch is used for the test. The vocabulary of ten entries is fixed beforehand for both conditions.',
  ),
  theSameAmountOfMassGoes: localize(
    'La stessa quantità va a ognuno dei cinque esiti, anche a quelli già visti.',
    'The same amount goes to each of the five outcomes, including those already seen.',
  ),
  theSubjectIsOutOfContext: localize(
    'Il soggetto è fuori dal contesto.',
    'The subject lies outside the context.',
  ),
  theSymbolPreservesTheSpaceBetween: localize(
    'Il simbolo ␣ conserva lo spazio tra le parole.',
    'The symbol ␣ preserves the space between the words.',
  ),
  tokens: localize(' token', ' tokens'),
  total: localize('Totale ', 'Total '),
  training: localize('Addestramento', 'Training'),
  trigram: localize('Trigramma', 'Trigram'),
  unigram: localize('Unigramma', 'Unigram'),
  useOnlyWhatPrecedesThisPosition: localize(
    'I conteggi provengono dai quattro dispacci, compreso questo. A ogni voce si aggiunge una tacca. Il trigramma parte senza contesto, poi usa una parola e infine due.',
    'The counts come from all four dispatches, including this one. Add one tally per entry. The trigram starts without context, then uses one word and finally two.',
  ),
  useTheSameTextAndBoundaries: localize(
    'Si contano cinque parole e, per la misura in byte, anche i quattro spazi. Non si aggiunge alcun segno di fine frase. Una lettera accentata può occupare più byte.',
    'Count five words and, for the byte count, the four spaces too. No end-of-sentence sign is added. An accented letter may take up more than one byte.',
  ),
  value3Words: localize('3 parole · ', '3 words · '),
  value5Words: localize('5 parole · ', '5 words · '),
  weCountAllTheWordsThe: localize(
    'Si contano tutte le parole. Il grafico mostra solo i quattro verbi.',
    'All the words are counted. The chart shows only the four verbs.',
  ),
  weCountTheExactFollowingsWithin: localize(
    'Si contano i seguiti esatti all’interno di ogni dispaccio. Le parole in azzurro sono la memoria del modello.',
    'Exact continuations are counted within each dispatch. The words in blue are the memory of the model.',
  ),
  whichVerbComesNext: localize('Quale verbo segue?', 'Which verb comes next?'),
  withDuplicate: localize('Con duplicato', 'With duplicate'),
  withTheDuplicateTheVerbSeems: localize(
    'Con il duplicato il verbo costa meno, perché era già stato visto. Una stima corretta richiede documenti indipendenti.',
    'With the duplicate the verb costs less, because it had already been seen. A fair estimate requires independent documents.',
  ),
  word: localize('Parola', 'Word'),
};
