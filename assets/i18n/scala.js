import { localize } from './locale.js';

export const copy = {
  and: localize(' e ', ' and '),
  andNormalizesAmongTheSelectedWeights: localize(
    ' e normalizza fra i prescelti. Pesi ',
    ' and normalises among those chosen. Weights ',
  ),
  append: localize('Aggiungi «', 'Append “'),
  approximation6np: localize('Approssimazione · 6NT', 'Approximation · 6NT'),
  architecture: localize('Architettura', 'Architecture'),
  attention: localize('Attenzione', 'Attention'),
  blocksDLexiconToken: localize('Blocchi · d · lessico · token', 'Blocks · d · lexicon · token'),
  bytes: localize(' byte', ' bytes'),
  cacheAnswers: localize(
    ['Leggere le vecchie chiavi', 'Ricalcolare le vecchie chiavi', 'Calcolare la nuova query'],
    ['Reading the old keys', 'Recalculating the old keys', 'Calculating the new query'],
  ),
  cacheExplanation: localize(
    'Il deposito risparmia il calcolo delle vecchie chiavi e dei vecchi valori. La nuova query deve comunque confrontarsi con tutte le chiavi.',
    'The store saves the calculation of the old keys and values. The new query still has to be compared with all the keys.',
  ),
  cacheFormula: localize(
    'Byte = 2 × L × T × Hₖᵥ × dₖ × byte per numero',
    'Bytes = 2 × L × T × Hₖᵥ × dₖ × bytes per number',
  ),
  cacheInstructions: localize(
    'Allunga il testo, confronta i punteggi e leggi il conto dei byte.',
    'Lengthen the text, compare the scores and read the account in bytes.',
  ),
  cacheIntro: localize(
    'Una parola aggiunta in fondo non cambia ciò che si è calcolato per le precedenti. Le loro chiavi e i loro valori si conservano.',
    'A word added at the end does not change what has been calculated for those before it. Their keys and values are kept.',
  ),
  cacheMath: localize(
    'Il primo 2 sta per chiavi e valori. I byte sono stimati a 16 bit per numero, mentre il browser calcola con numeri a 64.',
    'The first 2 stands for keys and values. The bytes are estimated at 16 bits per number, while the browser calculates with 64-bit numbers.',
  ),
  cachePrompt: localize('Con la cache si evita di…', 'With the cache one avoids…'),
  cacheQuestion: localize(
    'La cache cambia la previsione?',
    'Does the cache change the prediction?',
  ),
  cacheTitle: localize('Una parola in più', 'One more word'),
  change: localize('Variazione ', 'Change '),
  choice: localize(' · scelta ', ' · choice '),
  codesUsing: localize('Codici a ', 'Codes using '),
  compareAll26LogitsAgainstA: localize(
    'Si confrontano i 26 punteggi con quelli di un calcolo rifatto da capo. Lo scarto ammesso è 10⁻⁹.',
    'The 26 scores are compared with those of a calculation made afresh. The difference allowed is 10⁻⁹.',
  ),
  computeEstimate: localize('Stima del lavoro', 'Compute estimate'),
  dimensioniAnswers: localize(
    ['Raddoppia', 'Quadruplica', 'Non cambia'],
    ['It doubles', 'It quadruples', 'It does not change'],
  ),
  dimensioniExplanation: localize(
    'Una tabella quadrata cresce in tutte e due le direzioni. Quella delle parole cresce soltanto in larghezza.',
    'A square table grows in both directions. That of the words grows only in width.',
  ),
  dimensioniInstructions: localize(
    'Passa dalla prima alla seconda configurazione, che raddoppia la larghezza.',
    'Pass from the first to the second configuration, which doubles the width.',
  ),
  dimensioniIntro: localize(
    'Il preventivo somma la tabella delle parole e i blocchi. La rete interna allarga il vettore di quattro volte.',
    'The estimate adds up the table of the words and the blocks. The inner network widens the vector four times.',
  ),
  dimensioniMath: localize(
    'Lo spazio riguarda i pesi a 16 bit. Uscite intermedie, pendenze, cache e memoria dell’ottimizzatore sono a parte.',
    'The space concerns the weights at 16 bits. Intermediate outputs, slopes, cache and the memory of the optimiser are separate.',
  ),
  dimensioniPrompt: localize(
    'Se d raddoppia, il termine 12 L d²…',
    'If d doubles, the term 12 L d²…',
  ),
  dimensioniQuestion: localize('Quale parte cresce più in fretta?', 'Which part grows faster?'),
  dimensioniTitle: localize('Il preventivo di un modello', 'The estimate for a model'),
  dotProductCos: localize('Prodotto = cos(', 'Product = cos('),
  eachBlockWidensFromDTo: localize(
    'Ogni blocco passa da d a 4d coordinate e torna a d. Normalizzazioni e termini costanti sono trascurati.',
    'Every block passes from d to 4d coordinates and back to d. Normalisations and constant terms are neglected.',
  ),
  eachQueryIsAssignedToA: localize(
    'Ogni testa di domanda è assegnata a un registro. In evidenza le teste che hanno già consultato il loro.',
    'Each query head has a register. The highlighted heads have already consulted theirs.',
  ),
  espertiAnswers: ['2', '3', '4'],
  espertiExplanation: localize(
    'Ai due milioni dei due esperti svegliati si aggiunge il milione comune. Nella memoria restano tutti e tre gli esperti.',
    'The two active experts account for two million weights and the shared part for another million. All three experts remain in memory.',
  ),
  espertiFormula: localize(
    'Attivi = comuni + k × pesi di un esperto',
    'Active = common + k × weights of one expert',
  ),
  espertiInstructions: localize(
    'Segui i sei token e confronta le chiamate.',
    'Follow the six tokens and compare the calls.',
  ),
  espertiIntro: localize(
    'Tre esperti da un milione di pesi ciascuno e un milione di pesi comuni. I punteggi del router sono scelti a mano.',
    'Three experts with a million weights each and another million weights in common. The scores of the router are chosen by hand.',
  ),
  espertiMath: localize(
    'Il lavoro del router è trascurato.',
    'The work of the router is neglected.',
  ),
  espertiPrompt: localize(
    'Con due esperti per token, quanti milioni di pesi lavorano?',
    'With two experts per token, how many million weights are at work?',
  ),
  espertiQuestion: localize(
    'Gli esperti lavorano tutti allo stesso modo?',
    'Do the experts all work equally?',
  ),
  espertiTitle: localize('Chi viene svegliato', 'Who is woken'),
  estimatedCache: localize('Cache stimata ', 'Estimated cache '),
  estimatedParameters: localize(' parametri stimati', ' estimated parameters'),
  exampleScores: localize('Punteggi scelti a mano ', 'Scores chosen by hand '),
  feedForwardNetwork: localize('Rete interna', 'Feed-forward network'),
  first32CellsOfTheFinal: localize(
    'Prime 32 celle dell’ultima tabella, con i colori relativi al massimo valore assoluto fra queste 32. Il calcolo usa tutti gli 832 pesi. Scala unica ',
    'First 32 cells of the last table. Colours are relative to the largest absolute value among these 32. The calculation uses all 832 weights. Single scale ',
  ),
  firstCell: localize('Prima cella ', 'First cell '),
  fourSquareArraysPerBlockFor: localize(
    'Quattro tabelle quadrate per blocco, per query, chiavi, valori e uscita.',
    'Four square tables per block, for queries, keys, values and output.',
  ),
  gqaAnswers: localize(
    ['La metà', 'Un quarto', 'Un ottavo'],
    ['Half', 'One quarter', 'One eighth'],
  ),
  gqaExplanation: localize(
    'Due registri in luogo di otto occupano un quarto dello spazio. Per conoscere la qualità delle previsioni bisogna addestrare le macchine.',
    'Two registers in place of eight take up a quarter of the space. To know the quality of the predictions the machines have to be trained.',
  ),
  gqaFormula: localize('Spazio KV proporzionale a Hₖᵥ', 'KV space proportional to Hₖᵥ'),
  gqaInstructions: localize(
    'Passa da otto registri a due e poi a uno.',
    'Pass from eight registers to two and then to one.',
  ),
  gqaIntro: localize(
    'Dodici blocchi, 1.024 posizioni e 64 coordinate per testa a 16 bit. Cambia soltanto il numero dei registri.',
    'Twelve blocks, 1,024 positions and 64 coordinates per head at 16 bits. Only the number of registers changes.',
  ),
  gqaMath: localize(
    'Il confronto riguarda lo spazio. Sulle risposte non dice nulla.',
    'The comparison concerns space. About the answers it says nothing.',
  ),
  gqaPrompt: localize(
    'Da otto registri a due, lo spazio diventa…',
    'From eight registers to two, the space becomes…',
  ),
  gqaQuestion: localize('Quanto spazio resta?', 'How much space is left?'),
  gqaTitle: localize('Registri in comune', 'Registers in common'),
  oneGroup: localize(' gruppo · ', ' group · '),
  groups: localize(' gruppi · ', ' groups · '),
  inAmberTheQueryAndIn: localize(
    'In verde la query, in azzurro la chiave. Si spostano insieme e la distanza resta la stessa. Quando coincidono, una copre l’altra.',
    'The query is in green, the key in blue. They move together and the distance stays the same. When they coincide, one covers the other.',
  ),
  initialLength: localize('Lunghezza iniziale', 'Initial length'),
  integers: localize('Interi', 'Integers'),
  itOnlyReplacesUFourBytes: localize(
    'Si arrotonda soltanto U. Quattro byte servono per la scala. Il browser calcola con i pesi ricostruiti.',
    'Only U is rounded. Four bytes are needed for the scale. The browser calculates with the reconstructed weights.',
  ),
  keyProjectionsAndAsManyValues: localize(
    ', con altrettanti valori. La nuova query consulta anche le chiavi conservate.',
    ', with as many values. The new query consults the keys kept as well.',
  ),
  mActivePerToken: localize(' M attivi per token', ' M active per token'),
  maximumDifference: localize('Scarto massimo ', 'Largest difference '),
  measureOnTheTestSet: localize('Misura sulle frasi di prova', 'Measure on the test sentences'),
  memoryPerBlock: localize('Memoria per blocco · ', 'Memory per block · '),
  mibOfWeights: localize(' MiB di pesi · ', ' MiB of weights · '),
  network: localize('Rete', 'Network'),
  numbers: localize(' numeri', ' numbers'),
  numericalCheck: localize('Verifica numerica', 'Numerical check'),
  oneLineOfDCoordinatesFor: localize(
    'Una riga di d coordinate per ogni voce. La stessa tabella serve all’uscita.',
    'One row of d coordinates for every entry. The same table serves for the output.',
  ),
  oneProductAndOneSumPer: localize(
    'Un prodotto e una somma per peso nella lettura, circa il doppio nel ritorno. I confronti fra posizioni sono esclusi.',
    'One product and one sum per weight in the reading, about twice as much on the way back. The comparisons between positions are excluded.',
  ),
  original: localize('Originale', 'Original'),
  originalWeights: localize('Pesi originali', 'Original weights'),
  parameters: localize('Parametri', 'Parameters'),
  onePosition: localize(' posizione', ' position'),
  positions: localize(' posizioni', ' positions'),
  positions2: localize('Posizioni ', 'Positions '),
  precision: localize('Precisione', 'Precision'),
  quantizzazioneAnswers: ['2', '3', '4'],
  quantizzazioneExplanation: localize(
    'Si usano −1, 0 e 1. Il quarto codice resta inutilizzato, perché la griglia sia simmetrica.',
    '−1, 0 and 1 are used. The fourth code is left unused, so that the grid is symmetrical.',
  ),
  quantizzazioneFormula: localize(
    'Scala = max |w| / (2^(b−1) − 1)',
    'Scale = max |w| / (2^(b−1) − 1)',
  ),
  quantizzazioneInstructions: localize(
    'Riduci le cifre e ricalcola il costo delle frasi di prova.',
    'Reduce the digits and recalculate the cost of the test sentences.',
  ),
  quantizzazioneIntro: localize(
    'L’ultima tabella del piccolo GPT si arrotonda a una griglia simmetrica. Una sola scala riconverte gli interi in pesi.',
    'The last table of the tiny GPT is rounded to a symmetrical grid. A single scale turns the whole numbers back into weights.',
  ),
  quantizzazioneMath: localize(
    'I byte comprendono una scala a 32 bit. La prova non misura il tempo.',
    'The bytes include a 32-bit scale. The trial does not measure time.',
  ),
  quantizzazionePrompt: localize(
    'Quanti livelli usa qui la griglia simmetrica a 2 bit, zero compreso?',
    'How many levels does this symmetric 2-bit grid use, including zero?',
  ),
  quantizzazioneQuestion: localize(
    'A quale precisione la tabella diventa inservibile?',
    'At which precision does the table become useless?',
  ),
  quantizzazioneTitle: localize('Arrotondare l’ultima tabella', 'Rounding the last table'),
  oneQueryPerGroup: localize(' query per gruppo', ' query per group'),
  queriesPerGroup: localize(' query per gruppo', ' queries per group'),
  readThePrefix: localize('Leggi il prefisso', 'Read the prefix'),
  reconstruction: localize('Ricostruzione', 'Reconstruction'),
  reduced: localize('Ridotta', 'Reduced'),
  relativeDistance: localize('Distanza relativa', 'Relative distance'),
  restoredValues: localize('Valori ricostruiti', 'Restored values'),
  ropeAnswers: ['1', '3', '6'],
  ropeExplanation: localize(
    'Tre passi di 30 gradi formano un angolo retto, e il prodotto è zero.',
    'Three steps of 30 degrees form a right angle, and the product is zero.',
  ),
  ropeInstructions: localize(
    'Cambia la distanza, poi fa’ avanzare insieme le due frecce.',
    'Change the distance, then move the two arrows forward together.',
  ),
  ropeIntro: localize(
    'Due frecce uguali di lunghezza uno ruotano di 30 gradi a ogni posto. Nei modelli le coppie di coordinate hanno velocità diverse.',
    'Two identical unit arrows turn by 30 degrees at every place. In models the pairs of coordinates have different speeds.',
  ),
  ropeMath: localize(
    'Una rotazione comune conserva l’angolo, e con esso il prodotto.',
    'A common rotation preserves the angle, and with it the product.',
  ),
  ropePrompt: localize(
    'A quale distanza le due frecce sono perpendicolari?',
    'At which distance are the two arrows perpendicular?',
  ),
  ropeQuestion: localize(
    'Conta il posto o la distanza?',
    'Does the place matter, or the distance?',
  ),
  ropeTitle: localize('L’angolo fra due posti', 'The angle between two places'),
  selection: localize('Selezione', 'Selection'),
  sharedTable: localize('Tabella condivisa', 'Shared table'),
  storeKeysAndValuesForEach: localize(
    'Si conservano chiavi e valori per ogni posizione e ogni blocco, con due byte per coordinata.',
    'Keys and values are kept for every position and every block, with two bytes per coordinate.',
  ),
  table: localize('Tabella', 'Table'),
  testBitsPerToken: localize(
    'Bit per token sulle frasi di prova',
    'Bits per token on the test sentences',
  ),
  theDecoderOnlyProjectsTheAdded: localize(
    'Si calcola soltanto la posizione aggiunta. Chiavi riutilizzate per testa in ogni blocco: ',
    'Only the position added is calculated. Keys reused per head in each block: ',
  ),
  theoreticalBytes: localize(' byte teorici', ' theoretical bytes'),
  theRouterSelects: localize('. Il router sveglia ', '. The router wakes '),
  tokensReceivedSoFar: localize('Token ricevuti fino a qui', 'Tokens received so far'),
  totalFp16Estimate: localize('Stima totale FP16 · ', 'Total FP16 estimate · '),
  value2Bits: localize('2 bit', '2 bits'),
  value4Bits: localize('4 bit', '4 bits'),
  value4MTotal: localize('4 M totali · ', '4 M total · '),
  value8Bits: localize('8 bit', '8 bits'),
  value8QueryHeads: localize('8 teste di domanda', '8 query heads'),
  weightEstimateInMibFp16: localize(
    'Stima dei pesi in MiB · FP16',
    'Weight estimate in MiB · FP16',
  ),
};
