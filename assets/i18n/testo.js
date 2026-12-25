import { localize } from './locale.js';

export const copy = {
  activateASingleIndex: localize('Accendi un solo indice', 'Activate a single index'),
  addTheRow: localize('Aggiungi la riga ', 'Add the row '),
  addToEach: localize('Aggiungi α a tutti', 'Add α to each'),
  afterTheNearEachVerbObserved: localize(
    'Dopo del vicino ciascun verbo osservato compare una volta. Corre manca.',
    "After the near each verb observed appears once. He's missing.",
  ),
  afterTheNeighbourWeCountHow: localize(
    'Dopo del vicino contiamo quante volte compare abbaia. Usiamo un conteggio virtuale per parola.',
    'After the neighbour we count how many times a bark appears. We use a virtual count per word.',
  ),
  bitsForTheVerb: localize(' bit per il verbo', ' bits for the verb'),
  bpeAnswers: ['an', 'ne', 'ca'],
  bpeExplanation: localize(
    'Le coppie ca e an compaiono tre volte. Ca è la prima incontrata. Una lista più corta può richiedere più bit per identificativo.',
    'Couples ca and an appear three times. Ca is the first meeting. A shorter list may require multiple bits per identifier.',
  ),
  bpeFormula: localize('(a, b) diventa ab', '(a, b) becomes ab'),
  bpeInstructions: localize(
    'Aumenta il numero di fusioni, poi ricostruisci la frase.',
    'Increase the number of merges, then reconstruct the sentence.',
  ),
  bpeIntro: localize(
    'Le unità di un modello possono essere frammenti di parola. Questa versione di BPE parte dai caratteri e consente fusioni anche sugli spazi.',
    'Units of a model can be word fragments. This version of BPE starts from the fonts and allows fusions even on the spaces.',
  ),
  bpeMath: localize(
    'La segmentazione si apprende sui dati di addestramento. Per testi nuovi si applicano le fusioni apprese nello stesso ordine.',
    'Segmentation is learned about training data. For new texts, the mergers learned in the same order shall apply.',
  ),
  bpePrompt: localize(
    'Prima fusione, a parità da sinistra?',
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
    'Conta le coppie adiacenti, scegli la prima tra quelle più frequenti e unisci le occorrenze senza sovrapporle.',
    'Count adjacent couples, choose the first among the most frequent and combine the occurrences without overlapping them.',
  ),
  countContinuations: localize('Conta i seguiti', 'Count continuations'),
  counts: localize('Conteggi', 'Counts'),
  cumulativeCost: localize('Costo cumulato ', 'Cumulative cost '),
  difference: localize('Differenza', 'Difference'),
  divideByTheSumSavingA: localize(
    'Dividi per la somma. Salvare un evento raro costa probabilità agli altri.',
    'Divide by the sum. Saving a rare event costs others a chance.',
  ),
  documents: localize(' documenti', ' documents'),
  duplicate: localize('Duplicato', 'Duplicate'),
  duplicatiAnswers: localize(['Separato', 'Con duplicato'], ['Separate', 'With duplicate']),
  duplicatiExplanation: localize(
    'Un vantaggio sul documento duplicato non prova che il beneficio si ripeta su un altro testo.',
    'One advantage over the duplicate document does not prove that the benefit is repeated on another text.',
  ),
  duplicatiInstructions: localize(
    'Riporta dentro il primo documento e confronta i bit.',
    'It brings the first document back in and compares the bits.',
  ),
  duplicatiIntro: localize(
    'Una frase di controllo finita nel training può far apparire il predittore migliore. Qui misuriamo un solo verbo mantenendo fisso il lessico.',
    'A control phrase that ended up in training can make the best predictor appear. Here we measure only one verb while keeping the lexicon fixed.',
  ),
  duplicatiMath: localize(
    'Il test dovrebbe misurare la capacità di prevedere nuovi dati.',
    'The test should measure the ability to predict new data.',
  ),
  duplicatiPrompt: localize('Quale confronto è contaminato?', 'What comparison is contaminated?'),
  duplicatiQuestion: localize(
    'Quanto vale aver già visto la risposta?',
    'How much is it worth having already seen the answer?',
  ),
  duplicatiTitle: localize('Documenti mai visti', 'Unseen documents'),
  fourObservations: localize('Quattro osservazioni', 'Four observations'),
  identicalText: localize('Testo identico · ', 'Identical text · '),
  joinsTheVocabulary: localize(' entra nel lessico', ' joins the vocabulary'),
  matriciAnswers: ['1', '2', '3'],
  matriciExplanation: localize(
    'Le righe contano le parole e le colonne contano le caratteristiche. In una rete questi valori si possono imparare.',
    'Rows count words and columns count the characteristics. In a network, these values can be learned.',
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
    'Il prodotto di una riga di tre numeri per una matrice 3 × 2 produce due numeri.',
    'The product of a row of three numbers for a 3 × 2 matrix produces two numbers.',
  ),
  matriciPrompt: localize(
    'Quante componenti restituisce questa tabella?',
    'How many components does this table return?',
  ),
  matriciQuestion: localize('Quale riga sopravvive?', 'Which row survives?'),
  matriciTitle: localize('Scegliere una riga', 'Selecting a row'),
  merge: localize('Fusione ', 'Merge '),
  model: localize('Modello', 'Model'),
  multiplyTheLineByTheSelector: localize(
    'Moltiplica la riga per il selettore a sinistra. Aggiungi il risultato alle due coordinate accumulate.',
    'Multiply the line by the selector to the left. Add the result to the two accumulated coordinates.',
  ),
  ngrammiAnswers: ['vicino', 'del vicino', 'cane del vicino'],
  ngrammiExplanation: localize(
    'Con due parole restano uguali tutti i contesti. Con tre cambia la distribuzione, anche se il modello non conosce la grammatica.',
    'With two words, all contexts remain the same. With three changes the distribution, even if the model does not know the grammar.',
  ),
  ngrammiInstructions: localize(
    'Confronta le ultime barre usando due e tre parole.',
    'Compare the final bars using two and three words.',
  ),
  ngrammiIntro: localize(
    'Il predittore cerca nel corpus le ultime parole lette e conta i loro seguiti. Le frasi di prova hanno lo stesso finale «del vicino».',
    'The predictor searches in the corpus for the last words read and counts their followers. The test sentences have the same ending «del vicino».”',
  ),
  ngrammiMath: localize(
    'N conta le occorrenze. Un trigramma usa due parole per prevedere la terza.',
    'N counts occurrences. A trigram uses two words to predict the third.',
  ),
  ngrammiPrompt: localize(
    'Quale contesto conserva il soggetto?',
    'What context preserves the subject?',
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
    'Only one of the three coefficients is worth one.',
  ),
  onlyTheFollowingsOfTheSame: localize(
    'Solo i seguiti dello stesso soggetto entrano nel conteggio.',
    'Only the followings of the same subject enter the count.',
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
    'La perplessità trasforma un costo medio in un numero equivalente di alternative equiprobabili. Il corpus qui serve per fare i conti a mano.',
    'Perplexity turns an average cost into an equivalent number of equally likely alternatives. This corpus is small enough to check by hand.',
  ),
  perplessitaMath: localize(
    'Somma le sorprese prima di dividere. Tokenizzatori diversi richiedono un denominatore comune, per esempio i byte originali.',
    'Add up the surprises before you split. Different tokenizers require a common denominator, for example the original bytes.',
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
  read: localize('Leggi «', 'Read «'),
  reconnectTheSymbolsWhileMaintainingThe: localize(
    'Ricongiungi i simboli mantenendo gli spazi. La sequenza originale è intatta.',
    'Reconnect the symbols while maintaining the spaces. The original sequence is intact.',
  ),
  reconstruct: localize('Ricostruisci', 'Reconstruct'),
  sameSentence: localize('Stessa frase', 'Same sentence'),
  sentence: localize('Frase ', 'Sentence '),
  separate: localize('Separato', 'Separate'),
  separateTheDocuments: localize('Separa i documenti', 'Separate the documents'),
  setTheWindow: localize('Fissa la finestra', 'Set the window'),
  smoothingAnswers: ['1/4', '1/9', '1/5'],
  smoothingExplanation: localize(
    'Quattro osservazioni e cinque unità virtuali fanno nove. Una sola è assegnata a corre.',
    'Four observations and five virtual units make nine. Only one is assigned to run.',
  ),
  smoothingFormula: localize('Q = (N + α) / (totale + 5α)', 'Q = (N + α) / (total + 5α)'),
  smoothingInstructions: localize(
    'Porta α a zero e poi a uno. Guarda anche gli altri verbi.',
    'It leads α to zero and then to one. See the other verbs too.',
  ),
  smoothingIntro: localize(
    'Il vocabolario della prova ammette cinque verbi. L’assenza di «corre» in quattro frasi non dimostra che sia impossibile.',
    'The vocabulary allows five verbs. The absence of “corre” (runs) from four sentences tells us little about its probability in new text.',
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
    'La prima frase è il test. Il lessico di dieci parole è fissato a priori per entrambe le condizioni.',
    'The first sentence is the test. The ten-word lexicon is fixed a priori for both conditions.',
  ),
  theSameAmountOfMassGoes: localize(
    'La stessa quantità di massa va a ognuno dei cinque esiti, anche a quelli già visti.',
    'The same amount of mass goes to each of the five outcomes, even those already seen.',
  ),
  theSubjectIsOutOfContext: localize(
    'Il soggetto è fuori dal contesto.',
    'The subject is out of context.',
  ),
  theSymbolPreservesTheSpaceBetween: localize(
    'Il simbolo ␣ conserva lo spazio tra le parole.',
    'The symbol ␣ preserves the space between the words.',
  ),
  total: localize('Totale ', 'Total '),
  training: localize('Addestramento', 'Training'),
  trigram: localize('Trigramma', 'Trigram'),
  unigram: localize('Unigramma', 'Unigram'),
  useOnlyWhatPrecedesThisPosition: localize(
    'Usa solo ciò che precede questa posizione nella frase. Il modello è stimato sulle quattro righe, compresa questa.',
    'Use only what precedes this position in the sentence. The model is estimated to be on the four lines, including this one.',
  ),
  useTheSameTextAndBoundaries: localize(
    'Usa lo stesso testo e gli stessi confini. Non contiamo un token finale. Un carattere accentato può usare più byte.',
    "Use the same text and boundaries. We don't count a final token. An accented character can use multiple bytes.",
  ),
  value3Words: localize('3 parole · ', '3 words · '),
  value5Words: localize('5 parole · ', '5 words · '),
  weCountAllTheWordsThe: localize(
    'Contiamo tutte le parole. Il grafico mostra solo i quattro verbi.',
    'We count all the words. The graph shows only the four verbs.',
  ),
  weCountTheExactFollowingsWithin: localize(
    'Contiamo i seguiti esatti all’interno di ogni frase. Le parole in azzurro costituiscono la memoria del modello.',
    'We count the exact followings within each sentence. The words in blue constitute the memory of the model.',
  ),
  whichVerbComesNext: localize('Quale verbo segue?', 'Which verb comes next?'),
  withDuplicate: localize('Con duplicato', 'With duplicate'),
  withTheDuplicateTheVerbSeems: localize(
    'Con il duplicato il verbo sembra più facile perché era già stato visto. Una stima onesta richiede documenti indipendenti.',
    'With the duplicate the verb seems easier because it had already been seen. An honest estimate requires independent documents.',
  ),
  word: localize('Parola', 'Word'),
};
