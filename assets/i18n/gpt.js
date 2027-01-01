import { localize } from './locale.js';

export const copy = {
  addestramentoFormula: localize('θ′ = θ − 0,035 ∇L', 'θ′ = θ − 0.035 ∇L'),
  activeEntries: localize('Voci attive ', 'Active entries '),
  addestramentoAnswers: localize(
    ['Quelle del gruppo', 'Quelle di controllo', 'Quelle di prova'],
    ['The batch', 'The validation sentences', 'The test sentences'],
  ),
  addestramentoExplanation: localize(
    'La distanza fra le due curve mostra quanto sia rischioso giudicare la macchina sulle frasi che ha già letto.',
    'The distance between the two curves shows how risky it is to judge the machine on the sentences it has already read.',
  ),
  addestramentoInstructions: localize(
    'Confronta i costi prima e dopo le cinque correzioni.',
    'Compare the costs before and after the five corrections.',
  ),
  addestramentoIntro: localize(
    'Il browser calcola le pendenze e corregge le tabelle. Ogni prova riparte da una copia dei pesi.',
    'The browser calculates the slopes and corrects the tables. Every trial starts again from a copy of the weights.',
  ),
  addestramentoMath: localize(
    'Per la correzione si calcola il costo medio per token di ciascuna frase e si fa la media fra le frasi. Le curve dividono il costo totale per il numero di token da prevedere.',
    'The update takes the mean cost per token for each sentence and averages these means. The curves give the total cost divided by the number of tokens to predict.',
  ),
  addestramentoPrompt: localize(
    'Quali frasi entrano nella correzione?',
    'Which sentences are used to update the weights?',
  ),
  addestramentoQuestion: localize(
    'Imparare queste frasi giova anche alle altre?',
    'Does learning these sentences help with the others?',
  ),
  addestramentoTitle: localize('Cinque correzioni in più', 'Five more corrections'),
  addTheTokenAndRepeatWith: localize(
    'Aggiungi la parola e ricomincia con gli stessi pesi.',
    'Add the word and begin again with the same weights.',
  ),
  addTheTokenLineToThe: localize(
    'Somma la riga della parola a quella del posto.',
    'Add the row of the word to that of the place.',
  ),
  anUnknownIdentifierDoesNotRetain: localize(
    'Si ritrovano le parole in minuscolo. Di una parola sconosciuta resta soltanto il segno ‹?›.',
    'The words come back in lower case. All that remains of an unknown word is the sign ‹?›.',
  ),
  applySoftmax: localize('Applica la softmax', 'Apply softmax'),
  aSecondPairOfHeadsRead: localize(
    'Altre due teste leggono i vettori già trasformati.',
    'Two more heads read the vectors already transformed.',
  ),
  batch: localize('Gruppo ', 'Batch '),
  batch2: localize('Gruppo', 'Batch'),
  bersagliAnswers: localize(
    ['Il verbo', 'Il segno d’inizio', 'L’ultima parola'],
    ['The verb', 'The start token', 'The last word'],
  ),
  bersagliExplanation: localize(
    'Il segno d’inizio permette di dare una probabilità anche alla prima parola.',
    'The start token lets the machine assign a probability to the first word too.',
  ),
  bersagliFormula: localize(
    'Bersaglio alla posizione t = token alla posizione t + 1',
    'Target at position t = token at position t + 1',
  ),
  bersagliInstructions: localize(
    'Segui le colonne dall’inizio al punto.',
    'Follow the columns from the beginning to the full stop.',
  ),
  bersagliIntro: localize(
    'Il testo contiene le proprie risposte. A ogni posizione si chiede la parola che segue.',
    'The text contains its own answers. At each position the machine must predict the next word.',
  ),
  bersagliMath: localize(
    'La maschera impedisce di leggere a destra della posizione in esame.',
    'The mask prevents reading to the right of the position in question.',
  ),
  bersagliPrompt: localize(
    'Quale posizione prevede la prima parola?',
    'Which position predicts the first word?',
  ),
  bersagliQuestion: localize('Quale parola costa di più?', 'Which word costs most?'),
  bersagliTitle: localize('La riga spostata di un posto', 'The row shifted by one place'),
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
    'Il filtro top-k fissa il numero delle voci. Il filtro top-p fissa la parte del totale da raggiungere.',
    'The top-k filter fixes the number of entries. The top-p filter fixes the share of the total to be reached.',
  ),
  campionamentoInstructions: localize(
    'Tieni il numero 0,42 e cambia regola.',
    'Keep the number 0.42 and change the rule.',
  ),
  campionamentoIntro: localize(
    'La macchina dà una probabilità a ogni voce. La regola di estrazione è una scelta a parte.',
    'The machine gives every entry a probability. The rule for drawing is a separate choice.',
  ),
  campionamentoMath: localize(
    'Una temperatura alta avvicina le probabilità fra loro. I filtri escludono una parte delle voci.',
    'A high temperature brings the probabilities closer together. The filters exclude some of the entries.',
  ),
  campionamentoPrompt: localize(
    'Quale regola conserva al più tre voci?',
    'Which rule keeps at most three entries?',
  ),
  campionamentoQuestion: localize(
    'Lo stesso numero può dare parole diverse?',
    'Can the same number give different words?',
  ),
  campionamentoTitle: localize('Un numero e cinque regole', 'One number and five rules'),
  chooseTheMostLikelyTokenAfter: localize(
    'Scegli la voce più probabile dopo «',
    'Choose the most probable entry after “',
  ),
  column: localize('Colonna ', 'Column '),
  comparisonOnTheOnlyExpectedVerb: localize(
    'Costo del solo verbo atteso «',
    'Cost of the expected verb alone, “',
  ),
  completaAnswers: localize(
    ['Le pendenze', 'I pesi', 'La frase già scritta'],
    ['The slopes', 'The weights', 'The sentence written so far'],
  ),
  completaExplanation: localize(
    'La frase cresce e i pesi restano fermi. Una continuazione molto probabile può lasciare la frase senza verbo.',
    'The sentence grows and the weights stay fixed. A very probable continuation may leave the sentence without a verb.',
  ),
  completaFormula: localize(
    'L(verbo) = −log₂ Q(verbo ∣ prefisso)',
    'L(verb) = −log₂ Q(verb ∣ prefix)',
  ),
  completaInstructions: localize(
    'Dopo le quattro frasi di prova scegli quella con due complementi.',
    'After the four test sentences choose the one with two complements.',
  ),
  completaIntro: localize(
    'La macchina prevede una parola, la aggiunge e ricomincia. I trigrammi fanno da termine di paragone.',
    'The machine predicts one word, adds it and begins again. The trigrams provide a comparison.',
  ),
  completaMath: localize(
    'Il verbo atteso è fissato prima di guardare la risposta. La quinta frase non fa parte dell’esame.',
    'The expected verb is fixed before looking at the answer. The fifth sentence is not part of the examination.',
  ),
  completaPrompt: localize(
    'Mentre la macchina scrive, che cosa cambia?',
    'While the machine writes, what changes?',
  ),
  completaQuestion: localize(
    'Il GPT supera sempre i trigrammi?',
    'Does the GPT always do better than the trigrams?',
  ),
  completaTitle: localize('Quattro successi e un punto', 'Four successes and a full stop'),
  contextIlCane: localize('Contesto · il cane', 'Context · il cane'),
  contributionsFor: localize('Contributi per «', 'Contributions for “'),
  draw: localize('Estrai', 'Draw'),
  eachCellIsTheProductOf: localize(
    'Ogni cella è il prodotto di una coordinata finale per il peso che la unisce alla voce più probabile. La loro somma è il punteggio.',
    'Every cell is the product of a final coordinate and the weight that joins it to the most probable entry. Their sum is the score.',
  ),
  forwardAnswers: ['2', '32', '26'],
  forwardExplanation: localize(
    'L’ultima tabella ha una colonna per ognuna delle 26 voci, segni speciali compresi.',
    'The last table has one column for each of the 26 entries, including the special tokens.',
  ),
  forwardInstructions: localize(
    'Confronta la frase al singolare con quella al plurale.',
    'Compare the sentence in the singular with that in the plural.',
  ),
  forwardIntro: localize(
    'Si segue l’ultima posizione con i pesi veri della macchina. I numeri cambiano a ogni blocco.',
    'Follow the last position through the machine using its actual weights. The numbers change at every block.',
  ),
  forwardMath: localize(
    'Ogni voce riceve la somma di 32 contributi, che si confronta con tutte le altre.',
    'Every entry receives the sum of 32 contributions, which is compared with all the others.',
  ),
  forwardPrompt: localize(
    'Quanti punteggi escono da ogni posizione?',
    'How many scores come out of every position?',
  ),
  forwardQuestion: localize(
    'Quale voce ottiene il punteggio maggiore?',
    'Which entry obtains the highest score?',
  ),
  forwardTitle: localize('Il cammino dell’ultima posizione', 'The path of the last position'),
  gptBatch: localize('GPT · gruppo', 'GPT · batch'),
  gptOneSentence: localize('GPT · una frase', 'GPT · one sentence'),
  initialWeightsBatch: localize('Pesi iniziali · gruppo', 'Initial weights · batch'),
  input: localize('Ingresso', 'Input'),
  intensityRelativeToTheMaximumOf: localize(
    ' L’intensità dipende dal valore assoluto, in rapporto al maggiore dei 32. In verde i valori negativi.',
    ' Intensity shows the magnitude relative to the largest of the 32. Green marks negative values.',
  ),
  itHitsTheCoordinatesAndDivides: localize(
    'Centra le coordinate e dividile per √(varianza + ε).',
    'Centre the coordinates and divide them by √(variance + ε).',
  ),
  lastPosition: localize('Ultima posizione · ', 'Last position · '),
  lessicoAnswers: localize(
    ['Da quelle di prova', 'Da quelle di addestramento', 'Da tutte'],
    ['From the test sentences', 'From the training sentences', 'From all the sentences'],
  ),
  lessicoExplanation: localize(
    'Un lessico compilato anche sulle frasi di prova farebbe conoscere alla macchina parole che deve ancora incontrare.',
    'A lexicon compiled on the test sentences as well would let the machine know words it has yet to meet.',
  ),
  lessicoFormula: localize('parola → indice → riga di E', 'word → index → row of E'),
  lessicoInstructions: localize(
    'Confronta gli indici con la frase ricostruita.',
    'Compare the indices with the reconstructed sentence.',
  ),
  lessicoIntro: localize(
    'Ventiquattro voci vengono dalle ventotto frasi di addestramento. Con i due segni speciali fanno ventisei.',
    'The twenty-eight training sentences supply twenty-four entries. Two special tokens bring the total to twenty-six.',
  ),
  lessicoMath: localize(
    'Tutte le parole sconosciute ricevono lo stesso indice.',
    'All the unknown words receive the same index.',
  ),
  lessicoPrompt: localize(
    'Da quali frasi si ricava il lessico?',
    'From which sentences is the lexicon obtained?',
  ),
  lessicoQuestion: localize('Che cosa resta di «lupo»?', 'What is left of “lupo”, wolf?'),
  lessicoTitle: localize('Ventisei voci', 'Twenty-six entries'),
  lookUpIndices: localize('Cerca gli indici', 'Look up indices'),
  normalisation: localize('Normalizzazione', 'Normalisation'),
  normalizationGoesToTheTinySpace: localize(
    'Il testo si porta in minuscolo e si separano le parole dai segni di punteggiatura. Il punto finale è una voce a sé.',
    'The text is put into lower case and words are separated from punctuation. The final full stop is an entry of its own.',
  ),
  oneLostWord: localize('Una parola persa · ', 'One lost word · '),
  predictTheWordBelow: localize('Prevedi la parola sotto', 'Predict the word below'),
  prefix: localize('Prefisso', 'Prefix'),
  projectOntoVocabulary: localize('Proietta sul lessico', 'Project onto vocabulary'),
  readInReverse: localize('Leggi al contrario', 'Read in reverse'),
  readTheInitialWeights: localize('Leggi i pesi iniziali', 'Read the initial weights'),
  reconstructedSequence: localize('Sequenza ricostruita', 'Reconstructed sequence'),
  result: localize('Esce «', 'Result “'),
  rule: localize('Regola', 'Rule'),

  separateDocuments: localize('Frasi tenute separate', 'Sentences kept separate'),
  severalFollowUpsArePossibleAfter: localize(
    'Dopo «il cane» sono possibili più continuazioni. Le barre mostrano le prime cinque voci.',
    'After “il cane” several continuations are possible. The bars show the first five entries.',
  ),
  sgdStep: localize('Passo SGD ', 'SGD step '),
  split: localize('Separazione', 'Split'),
  start: localize('Partenza', 'Start'),
  step: localize('Passo ', 'Step '),
  sumOfThe32Terms: localize('Somma dei 32 termini', 'Sum of the 32 terms'),
  testSentence: localize('Frase di prova', 'Test sentence'),
  text: localize('Testo', 'Text'),
  the26NumbersBecomeADistribution: localize(
    'I 26 punteggi diventano probabilità. Le barre mostrano le quattro voci più probabili.',
    'The 26 scores become probabilities. The bars show the four most probable entries.',
  ),
  theFullStopEndsTheSentence: localize(
    'Il punto chiude la frase. Controlla se manca il verbo.',
    'The full stop closes the sentence. Check whether the verb is missing.',
  ),
  theLexiconIsBuiltOnlyOn: localize(
    'Il lessico viene dalle sole frasi di addestramento. Si aggiungono il segno d’inizio e quello delle parole sconosciute.',
    'The lexicon comes from the training sentences alone. We add a start token and a token for unknown words.',
  ),
  theMaximumEliminatesEveryChoiceThe: localize(
    'Il massimo lascia una sola voce. La temperatura divide i punteggi, top-k conserva k voci e top-p ne conserva quante bastano per raggiungere la quota p. Le probabilità rimaste si riportano a somma uno.',
    'Taking the maximum leaves a single entry. Temperature divides the scores, top-k keeps k entries and top-p keeps just enough to reach the share p. The remaining probabilities are rescaled to sum to one.',
  ),
  theTrigramReceivesTheSameDocuments: localize(
    '». I trigrammi usano le stesse frasi, le stesse 26 voci e una tacca per ciascuna.',
    '”. The trigrams use the same sentences, the same 26 entries and one tally for each.',
  ),
  theTwoHeadsCanCombineThe: localize(
    'Le due teste leggono le parole fino alla posizione corrente.',
    'The two heads read the words up to the current position.',
  ),
  topCandidates: localize('Primi candidati', 'Top candidates'),
  transformTheDistribution: localize('Trasforma la distribuzione', 'Transform the distribution'),
  trigram: localize('Trigramma ', 'Trigram '),
  trigram2: localize('Trigramma', 'Trigram'),
  upTheEntrancesBlueTokenAre: localize(
    'In alto la frase, in azzurro le parole leggibili. In basso, in verde, la parola da prevedere, un posto più avanti.',
    'Above, the sentence, with the readable words in blue. Below, in green, the word to be predicted, one place further on.',
  ),
  validation: localize(' · controllo ', ' · validation '),
  validation2: localize('Controllo', 'Validation'),
  value32CoordinatesNorm: localize('32 coordinate · norma ', '32 coordinates · norm '),
  verbTest: localize('Prova sul verbo', 'Verb test'),
  voicesSpecialSignsIncluded: localize(
    ' voci, segni speciali inclusi',
    ' entries, including special tokens',
  ),
  walkTheEntriesInDescendingProbability: localize(
    'Somma le probabilità a partire dalla più alta fino a superare 0,42. Il costo usa la probabilità della macchina, senza ritocchi.',
    'Add the probabilities from the largest down until the sum exceeds 0.42. The cost uses the machine’s original probability.',
  ),
  trainingCurves: localize(
    (count) =>
      `Si corregge una copia dei pesi. In verde il costo su ${count === 1 ? 'una frase' : count + ' frasi'} di addestramento, in azzurro quello sulle quattro frasi di controllo.`,
    (count) =>
      `A copy of the weights is corrected. Green gives the cost on ${count === 1 ? 'one training sentence' : count + ' training sentences'}, blue the cost on the four validation sentences.`,
  ),
  withStartToken: localize('Con inizio · ', 'With start token · '),
  write: localize('Scrivi «', 'Write “'),
};
