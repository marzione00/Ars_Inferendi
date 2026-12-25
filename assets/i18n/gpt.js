import { localize } from './locale.js';

export const copy = {
  addestramentoFormula: localize('θ′ = θ − 0,035 ∇L', 'θ′ = θ − 0.035 ∇L'),
  activeEntries: localize('Voci attive ', 'Active entries '),
  addestramentoAnswers: localize(
    ['Quelle del gruppo', 'Quelle di validazione', 'Quelle di test'],
    ['Batch examples', 'Validation examples', 'Test examples'],
  ),
  addestramentoExplanation: localize(
    'Il divario fra le curve segnala quanto sia rischioso valutare solo gli esempi già usati.',
    'The gap between curves signals how risky it is to assess only the examples already used.',
  ),
  addestramentoInstructions: localize(
    'Confronta i costi all’inizio e dopo cinque correzioni.',
    'Compare the initial costs with those after five updates.',
  ),
  addestramentoIntro: localize(
    'Qui il browser calcola davvero i gradienti e aggiorna le matrici. Ogni esperimento riparte da una copia indipendente.',
    'Here the browser really calculates the gradients and updates the matrices. Each experiment starts from an independent copy.',
  ),
  addestramentoMath: localize(
    'SGD usa la media delle perdite per frase. Le curve riportano il costo totale diviso per il numero dei token bersaglio.',
    'SGD uses the average of losses per sentence. The curves report the total cost divided by the number of target tokens.',
  ),
  addestramentoPrompt: localize(
    'Quali frasi entrano nel gradiente?',
    'Which sentences contribute to the gradient?',
  ),
  addestramentoQuestion: localize(
    'Imparare il gruppo aiuta anche altrove?',
    'Does learning this batch help on other data?',
  ),
  addestramentoTitle: localize('Cinque passi di addestramento', 'Five training steps'),
  addTheTokenAndRepeatWith: localize(
    'Aggiungi il token e ripeti con gli stessi parametri.',
    'Add the token and repeat with the same parameters.',
  ),
  addTheTokenLineToThe: localize(
    'Somma la riga del token al vettore della posizione.',
    'Add the token line to the position vector.',
  ),
  anUnknownIdentifierDoesNotRetain: localize(
    'Un identificativo sconosciuto non conserva la grafia di partenza. La ricostruzione riguarda il testo normalizzato.',
    'An unknown identifier does not retain the departure handwriting. The reconstruction concerns the standardized text.',
  ),
  applySoftmax: localize('Applica la softmax', 'Apply softmax'),
  aSecondPairOfHeadsRead: localize(
    'Una seconda coppia di teste legge le rappresentazioni già trasformate.',
    'A second pair of heads read the already transformed representations.',
  ),
  batch: localize('Gruppo ', 'Batch '),
  batch2: localize('Gruppo', 'Batch'),
  bersagliAnswers: localize(
    ['Il verbo', 'La riga di inizio', 'L’ultimo token'],
    ['The verb', 'The start row', 'The last token'],
  ),
  bersagliExplanation: localize(
    'L’indice iniziale consente di assegnare una probabilità anche alla prima parola.',
    'The initial index allows you to assign a probability even to the first word.',
  ),
  bersagliFormula: localize(
    'Bersaglio alla posizione t = token alla posizione t + 1',
    'Target at position t = token at position t + 1',
  ),
  bersagliInstructions: localize(
    'Segui le colonne dall’inizio al punto.',
    'Follow the columns from the start to the full stop.',
  ),
  bersagliIntro: localize(
    'Il testo fornisce da sé le risposte corrette. Il decoder impara a prevedere la parola immediatamente successiva al prefisso visibile.',
    'The text provides the correct answers. The decoder learns to predict the word immediately following the visible prefix.',
  ),
  bersagliMath: localize(
    'La maschera impedisce alla riga in esame di leggere a destra.',
    'The mask prevents the line under review from reading to the right.',
  ),
  bersagliPrompt: localize('Chi predice il primo token?', 'What predicts the first token?'),
  bersagliQuestion: localize('Dove si paga il costo del verbo?', 'Where do we pay for the verb?'),
  bersagliTitle: localize('Bersagli sfalsati', 'Shifted targets'),
  bitsAccordingToTheGpt: localize(' bit secondo il GPT', ' bits according to the GPT'),
  bitsForTheVerb: localize('Bit per il verbo', 'Bits for the verb'),
  bitsGpt: localize(' bit · GPT ', ' bits · GPT '),
  bitsPerToken0035: localize('Bit per token · η = 0,035', 'Bits per token · η = 0.035'),
  block1: localize('Blocco 1', 'Block 1'),
  block2: localize('Blocco 2', 'Block 2'),
  campionamentoAnswers: localize(
    ['Temperatura 1,6', 'Top-k con k = 3', 'Top-p con p = 1'],
    ['Temperature 1.6', 'Top-k with k = 3', 'Top-p with p = 1'],
  ),
  campionamentoExplanation: localize(
    'Top-k fissa il numero di candidati. Top-p fissa invece la soglia di massa da raggiungere.',
    'Top-k sets the number of candidates. Top-p sets the mass threshold to be reached.',
  ),
  campionamentoInstructions: localize(
    'Mantieni fisso 0,42 e cambia regola.',
    'Keep the draw at 0.42 and change the rule.',
  ),
  campionamentoIntro: localize(
    'Il decoder assegna i punteggi. Una regola separata decide come estrarre un token dalla distribuzione.',
    'The decoder assigns the scores. A separate rule decides how to extract a token from the distribution.',
  ),
  campionamentoMath: localize(
    'Una temperatura più alta appiattisce la distribuzione. I filtri eliminano una parte dei candidati.',
    'A higher temperature flattens the distribution. Filters delete a portion of the candidates.',
  ),
  campionamentoPrompt: localize(
    'Quale metodo conserva al massimo tre voci?',
    'Which method retains a maximum of three items?',
  ),
  campionamentoQuestion: localize(
    'Quale scelta cambia con lo stesso numero casuale?',
    'Can the same random number yield different tokens?',
  ),
  campionamentoTitle: localize('Come si sceglie un token', 'Choosing a token'),
  chooseTheMostLikelyTokenAfter: localize(
    'Scegli il massimo dal prefisso «',
    'Choose the most likely token after the prefix «',
  ),
  column: localize('Colonna ', 'Column '),
  comparisonOnTheOnlyExpectedVerb: localize(
    'Confronto sul solo verbo atteso «',
    'Comparison on the only expected verb «',
  ),
  completaAnswers: localize(
    ['I gradienti', 'I pesi', 'Il prefisso'],
    ['Gradients', 'Weights', 'The prefix'],
  ),
  completaExplanation: localize(
    'Il testo cresce ma i parametri restano gli stessi. Un completamento molto probabile può essere grammaticalmente incompleto.',
    'The text grows but the parameters remain the same. A very likely completion can be grammatically incomplete.',
  ),
  completaFormula: localize(
    'L(verbo) = −log₂ Q(verbo ∣ prefisso)',
    'L(verb) = −log₂ Q(verb ∣ prefix)',
  ),
  completaInstructions: localize(
    'Prova anche il prefisso lungo con due complementi.',
    'Try the longer prefix with two modifiers too.',
  ),
  completaIntro: localize(
    'Il modello produce una distribuzione per volta. Il token selezionato diventa parte del contesto successivo.',
    'The model produces one distribution at a time. The selected token becomes part of the next context.',
  ),
  completaMath: localize(
    'Fissiamo la risposta attesa prima di guardare la generazione. La quinta prova è un caso costruito fuori dal test.',
    "Let's fix the expected response before we look at the generation. The fifth test is a case built out of the test.",
  ),
  completaPrompt: localize(
    'Durante questa generazione che cosa cambia?',
    'During this generation, what is changing?',
  ),
  completaQuestion: localize(
    'Il GPT batte sempre i conteggi?',
    'Does GPT always beat simple counts?',
  ),
  completaTitle: localize('Generazione e verifica', 'Generation and verification'),
  contextIlCane: localize('Contesto · il cane', 'Context · il cane'),
  contributionsFor: localize('Contributi per «', 'Contributions for «'),
  draw: localize('Estrai', 'Draw'),
  eachCellIsTheProductOf: localize(
    'Ogni cella è il prodotto di una coordinata finale per il peso verso il candidato più probabile. La somma restituisce il suo logit.',
    'Each cell is the product of a final coordinate for the weight towards the most likely candidate. The sum returns its logit.',
  ),
  forwardAnswers: ['2', '32', '26'],
  forwardExplanation: localize(
    'Il numero di colonne della proiezione finale coincide con il vocabolario, inclusi i simboli speciali.',
    'The number of columns in the final projection coincides with the vocabulary, including the special symbols.',
  ),
  forwardInstructions: localize(
    'Confronta la frase singolare con quella plurale.',
    'Compare the singular and plural sentences.',
  ),
  forwardIntro: localize(
    'Un passaggio in avanti usa le matrici salvate del piccolo GPT. Le sue coordinate cambiano a ogni blocco.',
    'A forward pass uses the saved matrices of the small GPT. Its coordinates change with each block.',
  ),
  forwardMath: localize(
    'Per ogni token j, il modello somma 32 contributi e confronta il totale con tutti gli altri.',
    'For each token, the model sums up 32 contributions and compares the total with all the others.',
  ),
  forwardPrompt: localize('Quanti punteggi per posizione?', 'How many scores per position?'),
  forwardQuestion: localize('Che cosa prevede il modello?', 'What does the model predict?'),
  forwardTitle: localize('Dal prefisso ai logit', 'From prefix to logits'),
  gptBatch: localize('GPT · gruppo', 'GPT · batch'),
  gptOneSentence: localize('GPT · una frase', 'GPT · one sentence'),
  initialWeightsBatch: localize('Pesi iniziali · gruppo', 'Initial weights · batch'),
  input: localize('Ingresso', 'Input'),
  intensityRelativeToTheMaximumOf: localize(
    ' Intensità relativa al massimo della riga, ambra per il segno negativo.',
    ' Intensity relative to the maximum of the row, amber for the negative sign.',
  ),
  itHitsTheCoordinatesAndDivides: localize(
    'Centra le coordinate e dividile per la radice della varianza più ε.',
    'It hits the coordinates and divides them by the root of the variance plus ε.',
  ),
  lastPosition: localize('Ultima posizione · ', 'Last position · '),
  lessicoAnswers: localize(['Test', 'Training', 'Tutti'], ['Test', 'Training', 'All']),
  lessicoExplanation: localize(
    'Scegliere prima lo spazio dei token evita di trattare gli esempi di prova come dati già noti.',
    'First choose the token space avoid treating trial examples as already known data.',
  ),
  lessicoFormula: localize('parola → indice → riga di E', 'word → index → row of E'),
  lessicoInstructions: localize(
    'Confronta gli indici e la sequenza ricostruita.',
    'Compare the indices with the reconstructed sequence.',
  ),
  lessicoIntro: localize(
    'Il piccolo GPT ha un vocabolario chiuso. L’insieme di prova non partecipa alla sua costruzione.',
    'The little GPT has a closed vocabulary. The test set does not participate in its construction.',
  ),
  lessicoMath: localize(
    'Un simbolo di riserva permette il calcolo ma raggruppa termini diversi.',
    'A reserve symbol allows calculation but groups different terms.',
  ),
  lessicoPrompt: localize(
    'Da quali documenti ricaviamo il lessico?',
    'From what documents do we obtain the lexicon?',
  ),
  lessicoQuestion: localize('Cosa accade con lupo?', 'What happens to “lupo” (wolf)?'),
  lessicoTitle: localize('Corpus e vocabolario', 'Corpus and vocabulary'),
  lookUpIndices: localize('Cerca gli indici', 'Look up indices'),
  normalisation: localize('Normalizzazione', 'Normalisation'),
  normalizationGoesToTheTinySpace: localize(
    'La normalizzazione passa alle minuscole. Lo spazio separa le parole. Il punto finale è un token distinto.',
    'Convert the input to lowercase and split it at spaces. A full stop is a separate token.',
  ),
  oneLostWord: localize('Una parola persa · ', 'One lost word · '),
  predictTheWordBelow: localize('Prevedi la parola sotto', 'Predict the word below'),
  prefix: localize('Prefisso', 'Prefix'),
  projectOntoVocabulary: localize('Proietta sul lessico', 'Project onto vocabulary'),
  readInReverse: localize('Leggi al contrario', 'Read in reverse'),
  readTheInitialWeights: localize('Leggi i pesi iniziali', 'Read the initial weights'),
  reconstructedSequence: localize('Sequenza ricostruita', 'Reconstructed sequence'),
  result: localize('Esce «', 'Result «'),
  rule: localize('Regola', 'Rule'),

  separateDocuments: localize('Documenti separati', 'Separate documents'),
  severalFollowUpsArePossibleAfter: localize(
    'Dopo il cane sono possibili diversi seguiti. Le barre rappresentano le prime cinque voci.',
    'Several continuations are possible after “il cane”. The bars show the five most likely tokens.',
  ),
  sgdStep: localize('Passo SGD ', 'SGD step '),
  split: localize('Separazione', 'Split'),
  start: localize('Partenza', 'Start'),
  step: localize('Passo ', 'Step '),
  sumOfThe32Terms: localize('Somma dei 32 termini', 'Sum of the 32 terms'),
  testSentence: localize('Frase di prova', 'Test sentence'),
  text: localize('Testo', 'Text'),
  the26NumbersBecomeADistribution: localize(
    'I 26 numeri diventano una distribuzione. Le quattro barre mostrano solo la parte più probabile.',
    'The 26 numbers become a distribution. The four bars show only the most likely part.',
  ),
  theFullStopEndsTheSentence: localize(
    'Il punto conclude la frase. Controlla se manca il verbo.',
    'The full stop ends the sentence. Check whether the verb is missing.',
  ),
  theLexiconIsBuiltOnlyOn: localize(
    'Il lessico è costruito solo sul training. Aggiungiamo un indice di inizio e uno per gli sconosciuti.',
    'Build the vocabulary from training sentences only. Add indices for the start symbol and for unknown words.',
  ),
  theMaximumEliminatesEveryChoiceThe: localize(
    'Il massimo elimina ogni scelta. La temperatura ridimensiona i logit. Top-k conserva k voci e top-p il prefisso che raggiunge p. Poi si normalizza.',
    'Greedy decoding picks the maximum. Temperature rescales the logits. Top-k keeps k tokens, while top-p keeps the shortest ranked prefix reaching mass p. Renormalise the remaining probabilities.',
  ),
  theTrigramReceivesTheSameDocuments: localize(
    '». Il trigramma riceve gli stessi documenti, gli stessi 26 simboli e un conteggio virtuale per simbolo.',
    '». The trigram receives the same documents, the same 26 symbols and a virtual count per symbol.',
  ),
  theTwoHeadsCanCombineThe: localize(
    'Le due teste possono combinare gli ingressi fino alla posizione corrente.',
    'The two heads can combine the inputs up to the current position.',
  ),
  topCandidates: localize('Primi candidati', 'Top candidates'),
  transformTheDistribution: localize('Trasforma la distribuzione', 'Transform the distribution'),
  trigram: localize('Trigramma ', 'Trigram '),
  trigram2: localize('Trigramma', 'Trigram'),
  upTheEntrancesBlueTokenAre: localize(
    'In alto gli ingressi. I token azzurri sono visibili. In basso il bersaglio ambra, una posizione più avanti. La rete calcola le righe in parallelo.',
    'The visible input tokens are blue. The amber target below is shifted one position ahead. The network computes the rows in parallel.',
  ),
  validation: localize(' · validazione ', ' · validation '),
  validation2: localize('Validazione', 'Validation'),
  value32CoordinatesNorm: localize('32 coordinate · norma ', '32 coordinates · norm '),
  verbTest: localize('Prova sul verbo', 'Verb test'),
  voicesSpecialSignsIncluded: localize(
    ' voci, segni speciali inclusi',
    ' entries, including special tokens',
  ),
  walkTheEntriesInDescendingProbability: localize(
    'Percorri le voci in ordine di probabilità decrescente fino a superare 0,42. Il costo sotto usa la probabilità originale.',
    'Walk the entries in descending probability order to exceed 0.42. The cost below uses the original probability.',
  ),
  trainingCurves: localize(
    (count) =>
      `Aggiorniamo i pesi di una copia temporanea. In ambra il costo su ${count === 1 ? 'una frase' : count + ' frasi'} di addestramento. In azzurro quello sulle quattro frasi di validazione escluse dalle correzioni.`,
    (count) =>
      `We update the weights of a temporary copy. Amber shows the cost on ${count === 1 ? 'one training sentence' : count + ' training sentences'}. Blue shows the cost on the four validation sentences held out of training.`,
  ),
  withStartToken: localize('Con inizio · ', 'With start token · '),
  write: localize('Scrivi «', 'Write «'),
};
