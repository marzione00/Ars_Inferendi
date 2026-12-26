import { localize } from './locale.js';

export const copy = {
  aAndBRepresentTheSource: localize(
    'A e B sono le parole della richiesta, C e D quelle della risposta. La tabella riunisce i permessi delle tre letture.',
    'A and B are the words of the request, C and D those of the answer. The table brings together the permissions of the three readings.',
  ),
  aCausalDecoderSeesThePrefix: localize(
    'Ogni posizione legge sé stessa e le precedenti, e prevede la parola che segue.',
    'Every position reads itself and those before it, and predicts the word that follows.',
  ),
  activeHeads: localize('Teste attive', 'Active heads'),
  addTheResultToTheInitial: localize(
    'Somma il risultato al vettore di partenza.',
    'Add the result to the starting vector.',
  ),
  addTheSavedVectorAfterThe: localize(
    'Aggiungi il vettore conservato dopo la prima somma.',
    'Add the vector kept after the first sum.',
  ),
  adjustTheScale: localize('Regola la scala', 'Adjust the scale'),
  allowedConnections: localize('Accessi consentiti', 'Allowed connections'),
  and: localize(' e ', ' and '),
  attention: localize('Attenzione', 'Attention'),
  attenzioneAnswers: ['0', '1', '1/4'],
  attenzioneExplanation: localize(
    'La prima posizione può leggere soltanto sé stessa e si assegna tutto il peso. Le altre righe si normalizzano ciascuna per conto proprio.',
    'The first position can read only itself and gives itself all the weight. The other rows are normalised each on its own.',
  ),
  attenzioneFormula: localize('A = softmax(QKᵀ / √d + maschera)', 'A = softmax(QKᵀ / √d + mask)'),
  attenzioneInstructions: localize(
    'Cambia riga e osserva le colonne escluse.',
    'Change the row and observe the columns excluded.',
  ),
  attenzioneIntro: localize(
    'Ogni posizione distribuisce un peso uno fra i fogli che può leggere. La maschera copre quelli successivi.',
    'Every position shares out a weight of one among the sheets it can read. The mask covers the later ones.',
  ),
  attenzioneMath: localize(
    'Ogni uscita è una riga di AV. Sotto la maschera il peso è esattamente zero.',
    'Every output is a row of AV. Under the mask the weight is exactly zero.',
  ),
  attenzionePrompt: localize(
    'Alla prima posizione, con la maschera, il peso della prima parola vale…',
    'At the first position, with the mask, the weight of the first word is…',
  ),
  attenzioneQuestion: localize(
    'Quale parola riceve il peso maggiore?',
    'Which word receives the largest weight?',
  ),
  attenzioneTitle: localize('La media di una riga', 'The mean of a row'),
  aTwoWayEncoderAlsoReads: localize(
    'Nella lettura in due direzioni si vede anche ciò che segue. La parola da ritrovare è sostituita da un segno.',
    'In reading in both directions what follows is visible too. The word to be found is replaced by a sign.',
  ),
  back64To32Coordinates: localize(
    'Torna da 64 a 32 coordinate.',
    'Go back from 64 to 32 coordinates.',
  ),
  bitsPerToken: localize('Bit per token', 'Bits per token'),
  bloccoAnswers: ['16', '32', '64'],
  bloccoExplanation: localize(
    'Le due copie si sommano coordinata per coordinata, e devono averne lo stesso numero. L’ultima tabella del ramo lo riporta a 32.',
    'The two copies are added coordinate by coordinate, and must have the same number of them. The last table of the branch brings it back to 32.',
  ),
  bloccoInstructions: localize(
    'Segui i due rami e verifica le somme sulla prima coordinata.',
    'Follow the two branches and check the sums on the first coordinate.',
  ),
  bloccoIntro: localize(
    'I numeri vengono dai pesi addestrati. Per due volte il vettore di partenza scavalca il ramo e vi si ricongiunge con una somma.',
    'The numbers come from the trained weights. Twice the starting vector bypasses the branch and rejoins it with a sum.',
  ),
  bloccoMath: localize(
    'Il secondo ramo ripete lo schema del primo, normalizzazione, trasformazione e somma.',
    'The second branch repeats the pattern of the first, normalisation, transformation and sum.',
  ),
  bloccoPrompt: localize(
    'Quante coordinate deve avere ciò che si aggiunge a un vettore di 32?',
    'How many coordinates must whatever is added to a vector of 32 have?',
  ),
  bloccoQuestion: localize(
    'Dove cambia il numero delle coordinate?',
    'Where does the number of coordinates change?',
  ),
  bloccoTitle: localize('Un blocco, sette passaggi', 'One block, seven steps'),
  block: localize('Blocco', 'Block'),
  both: localize('Entrambe', 'Both'),
  causalAccess: localize('Accesso causale', 'Causal access'),
  causalitaAnswers: localize(
    ['Scambiare le ultime parole', 'Sostituire l’ultima parola'],
    ['Exchanging the last words', 'Replacing the last word'],
  ),
  causalitaExplanation: localize(
    'Lo scambio lascia la media com’era anche quando i fogli sono scoperti. La sostituzione la cambia, se qualcuno li legge.',
    'The exchange leaves the mean as it was even when the sheets are uncovered. The replacement changes it, if anyone is reading them.',
  ),
  causalitaFormula: localize('Scarto = norma della differenza', 'Difference = norm of the change'),
  causalitaInstructions: localize(
    'Scambia le due parole successive, poi sostituiscine una.',
    'Exchange the two later words, then replace one of them.',
  ),
  causalitaIntro: localize(
    'Una previsione esatta può nascere dall’aver letto la risposta. Due prove cercano di scoprirlo.',
    'A correct prediction may come from having read the answer. Two trials try to find out.',
  ),
  causalitaMath: localize(
    'Si confronta l’uscita della seconda posizione prima e dopo l’intervento.',
    'The output of the second position is compared before and after the intervention.',
  ),
  causalitaPrompt: localize(
    'Quale delle due prove rivela che il futuro è leggibile?',
    'Which of the two trials reveals that the future can be read?',
  ),
  causalitaQuestion: localize('Come si controlla la maschera?', 'How can the mask be checked?'),
  causalitaTitle: localize('Due prove per una maschera', 'Two trials for a mask'),
  causalReplace: localize('Causale · sostituisci', 'Causal · replace'),
  causalRow: localize('Riga causale', 'Causal row'),
  causalSwap: localize('Causale · scambia', 'Causal · swap'),
  causalWeights: localize('Pesi causali', 'Causal weights'),
  centreAndNormalizeThe32Coordinates: localize(
    'Centra le 32 coordinate e dividile per il loro scarto tipico.',
    'Centre the 32 coordinates and divide them by their standard deviation.',
  ),
  change: localize('Variazione ', 'Change '),
  changeTheFuture: localize('Modifica il futuro', 'Change the future'),
  columnsToTheRightOfThe: localize(
    'Le colonne a destra della diagonale si escludono prima della softmax. Il peso si ripartisce fra quelle permesse.',
    'The columns to the right of the diagonal are excluded before softmax. The weight is shared among those permitted.',
  ),
  component: localize('Componente ', 'Component '),
  concatenateAndProject: localize('Concatena e proietta', 'Concatenate and project'),
  concatenateAndProjectTheTwoHeads: localize(
    'Metti in fila le due teste e ricombinale con una tabella.',
    'Put the two heads in a row and recombine them with a table.',
  ),
  conditionalCost: localize('Costo condizionato ', 'Conditional cost '),
  contraction: localize('Contrazione', 'Contraction'),
  contributionsToTheAverage: localize('Contributi alla media', 'Contributions to the mean'),
  coordinates: localize(' coordinate', ' coordinates'),
  difference: localize(' · scarto ', ' · difference '),
  dotProducts: localize('Prodotti scalari', 'Dot products'),
  eachRowIsAQueryEach: localize(
    'Una riga per ogni query, una colonna per ogni chiave. Dividi i prodotti per la radice di due.',
    'One row for every query, one column for every key. Divide the products by the square root of two.',
  ),
  eachWordHasTwoHandAssigned: localize(
    'Ogni parola ha due coordinate, scelte a mano. Le tre tabelle sono le stesse a ogni posizione.',
    'Every word has two coordinates, chosen by hand. The three tables are the same at every position.',
  ),
  effectiveMeasurementOfTheSmallGpt: localize(
    'Costo su tutte le posizioni di quattro frasi di prova, con l’intero lessico. I pesi restano fermi.',
    'Cost over all the positions of four test sentences, with the whole lexicon. The weights stay fixed.',
  ),
  expansion: localize('Espansione', 'Expansion'),
  famiglieAnswers: localize(['Sì', 'No'], ['Yes', 'No']),
  famiglieExplanation: localize(
    'La risposta consulta l’intera richiesta. La maschera copre soltanto le parole della risposta ancora da scrivere.',
    'The answer consults the whole request. The mask covers only the words of the answer still to be written.',
  ),
  famiglieFormula: localize('Accesso causale · j ≤ i', 'Causal access · j ≤ i'),
  famiglieInstructions: localize(
    'Confronta la prima riga nelle tre famiglie.',
    'Compare the first row in the three families.',
  ),
  famiglieIntro: localize(
    'Il regolamento della sala dipende da ciò che è disponibile al momento della risposta. La tabella riporta soltanto i permessi.',
    'The regulations of the room depend on what is available at the moment of answering. The table gives only the permissions.',
  ),
  famiglieMath: localize(
    'Quando si continua un testo, le posizioni successive sono escluse.',
    'When a text is being continued, the later positions are excluded.',
  ),
  famigliePrompt: localize(
    'Mentre scrive la risposta, T5 può leggere tutta la richiesta?',
    'While it writes the answer, can T5 read the whole request?',
  ),
  famiglieQuestion: localize(
    'Chi può leggere la fine della frase?',
    'Who can read the end of the sentence?',
  ),
  famiglieTitle: localize('Tre regolamenti per la sala', 'Three regulations for the room'),
  finalVector: localize('Vettore finale ', 'Final vector '),
  first: localize('Primo', 'First'),
  firstCoordinate: localize(' · prima coordinata ', ' · first coordinate '),
  firstCoordinate2: localize('Prima coordinata ', 'First coordinate '),
  firstFour: localize('Prime quattro   ', 'First four   '),
  firstOnly: localize('Solo prima', 'First only'),
  firstReadingHead: localize('Prima lettura · testa ', 'First reading · head '),
  firstResidual: localize('Primo residuo', 'First residual'),
  forEachTokenMultiplyTheWeight: localize(
    'Moltiplica ogni peso per la coordinata del valore e somma le barre con il loro segno.',
    'Multiply each weight by the coordinate of the value and add up the bars with their sign.',
  ),
  fullAccess: localize('Accesso libero', 'Full access'),
  fullReplace: localize('Libera · sostituisci', 'Full · replace'),
  fullSwap: localize('Libera · scambia', 'Full · swap'),
  headContributions: localize('Contributi della testa ', 'Head contributions '),
  hideTheFuture: localize('Nascondi il futuro', 'Hide the future'),
  input: localize('Ingresso', 'Input'),
  keepACopyOfTheInput: localize(
    'Conserva una copia del vettore.',
    'Keep a copy of the input vector.',
  ),
  keepTheDogQueryComparisonDoes: localize(
    'Si tiene la query di «cane». Qui i posti non sono scritti sui fogli.',
    'The query of “cane” is kept. Here the places are not written on the sheets.',
  ),
  key: localize('Chiave', 'Key'),
  lastPositionOfBlock1We: localize(
    'Ultima posizione del primo blocco, pesi dopo l’intervento. Una testa spenta manda un vettore nullo in entrambi i blocchi.',
    'Last position of the first block, weights after the intervention. A head switched off sends a zero vector in both blocks.',
  ),
  lastPositionOfIlCaneDel: localize(
    ' Ultima posizione di «il cane del vicino». Azzurro positivo, ambra negativo. L’intensità è relativa al massimo di ciascuna mappa.',
    ' Last position of “il cane del vicino”. Blue is positive, amber negative. The intensity is relative to the maximum of each map.',
  ),
  lookUpTheKeys: localize('Consulta le chiavi', 'Look up the keys'),
  measureOnTheTestSet: localize('Misura sul test', 'Measure on the test set'),
  multiplyTheChosenQueryForEach: localize(
    'Moltiplica la query scelta per ciascuna chiave e somma i prodotti. I punteggi non sono ancora divisi per la radice.',
    'Multiply the query chosen by each key and add up the products. The scores have not yet been divided by the square root.',
  ),
  norm: localize('Norma ', 'Norm '),
  normalizeAgainExpandTo64Coordinates: localize(
    'Normalizza di nuovo, passa a 64 coordinate e applica GELU.',
    'Normalise again, pass to 64 coordinates and apply GELU.',
  ),
  onlyTheTwoVerbs: localize('Solo i due verbi', 'Only the two verbs'),
  output2: localize('Uscita 2 = ', 'Output 2 = '),
  path: localize('Via', 'Path'),
  position: localize('Posizione ', 'Position '),
  productDividedBy2: localize('Prodotto diviso per √2', 'Product divided by √2'),
  qkvAnswers: ['Query', 'Key', 'Value'],
  qkvExplanation: localize(
    'I prodotti fra query e chiavi danno i pesi. A essere mediati sono i valori.',
    'The products of queries and keys give the weights. What is averaged is the values.',
  ),
  qkvInstructions: localize(
    'Parti da «vicino» e confronta le tre liste.',
    'Start from “vicino” and compare the three lists.',
  ),
  qkvIntro: localize(
    'Ogni parola compila tre fogli, con ciò che cerca, l’intestazione con cui farsi trovare e il contenuto da consegnare.',
    'Every word fills in three slips, with what it is looking for, the heading by which to be found and the content to hand over.',
  ),
  qkvMath: localize(
    'Q e K decidono il peso, V è il contenuto trasmesso. Le tabelle sono scelte a mano.',
    'Q and K decide the weight, V is the content passed on. The tables are chosen by hand.',
  ),
  qkvPrompt: localize(
    'Quale delle tre liste entra nella media?',
    'Which of the three lists goes into the mean?',
  ),
  qkvQuestion: localize(
    'Quanto vale il prodotto fra «vicino» e «cane»?',
    'What is the product of “vicino” and “cane”?',
  ),
  qkvTitle: localize('Tre liste per ogni parola', 'Three lists for every word'),
  readAndEdit: localize('Lettura e modifica', 'Read and edit'),
  recordTheSecondRelease: localize('Registra la seconda uscita', 'Record the second output'),
  rowSum: localize('Somma della riga = ', 'Row sum = '),
  second: localize('Secondo', 'Second'),
  secondOnly: localize('Solo seconda', 'Second only'),
  secondResidual: localize('Secondo residuo', 'Second residual'),
  selectAToken: localize('Scegli una parola', 'Choose a word'),
  selection: localize('Selezione', 'Selection'),
  startingToken: localize('Parola di partenza', 'Starting word'),
  sum: localize('Somma ', 'Sum '),
  testeAnswers: localize(['Sì', 'Non si può dedurre'], ['Yes', 'It cannot be deduced']),
  testeExplanation: localize(
    'Una testa ripartisce il peso fra i fogli letti. Le probabilità delle parole si ottengono dopo tutte le altre operazioni.',
    'A head shares the weight among the sheets read. The probabilities of the words are obtained after all the other operations.',
  ),
  testeFormula: localize('Uscita = [testa₁, testa₂] Wₒ', 'Output = [head₁, head₂] Wₒ'),
  testeInstructions: localize(
    'Spegni una testa e confronta il costo del verbo con quello dell’insieme.',
    'Switch off a head and compare the cost of the verb with that of the whole.',
  ),
  testeIntro: localize(
    'Le due teste leggono la stessa frase con tabelle diverse. I pesi sono quelli del modello del capitolo seguente.',
    'The two heads read the same sentence with different tables. The weights are those of the model of the next chapter.',
  ),
  testeMath: localize(
    'Le due uscite si affiancano prima di essere ricombinate.',
    'The two outputs are set side by side before being recombined.',
  ),
  testePrompt: localize(
    'Una testa assegna il 70% a «cane». Il verbo ha probabilità 70%?',
    'A head gives 70% to “cane”. Does the verb have probability 70%?',
  ),
  testeQuestion: localize('Quale testa serve di più?', 'Which head is more useful?'),
  testeTitle: localize('Spegnere una testa', 'Switching off a head'),
  theFirstProjectionCopiesTheTwo: localize(
    'La prima tabella copia le due coordinate.',
    'The first table copies the two coordinates.',
  ),
  theNewLastWordHasVector: localize(
    'La parola sostituita ha vettore (−2, 1). La seconda posizione può leggerla soltanto con accesso libero.',
    'The word put in has vector (−2, 1). The second position can read it only with free access.',
  ),
  theSecondExchangesTheComponents: localize(
    'La seconda tabella scambia le due coordinate.',
    'The second table exchanges the two coordinates.',
  ),
  theThirdDoublesTheSecondCoordinate: localize(
    'La terza tabella raddoppia la seconda coordinata.',
    'The third table doubles the second coordinate.',
  ),
  theTwoSideBySideOutputs: localize(
    'Le due uscite affiancate si moltiplicano per la tabella di uscita, e il secondo blocco ripete il calcolo. Qui si sceglie soltanto fra i due verbi.',
    'The two outputs side by side are multiplied by the output table, and the second block repeats the calculation. Here the choice is only between the two verbs.',
  ),
  type: localize('Tipo', 'Type'),
  value: localize('Valore', 'Value'),
  value16Coordinates: localize(' · 16 coordinate', ' · 16 coordinates'),
  visiblePositions: localize('Posizioni leggibili · ', 'Readable positions · '),
  withCane: localize('Con cane · ', 'With cane · '),
  withoutPositionsPermutingTogetherKeysAnd: localize(
    'Senza i posti, permutare insieme chiavi e valori lascia la somma com’era.',
    'Without the places, permuting keys and values together leaves the sum as it was.',
  ),
};
