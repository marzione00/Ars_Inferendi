import { localize } from './locale.js';

export const copy = {
  and: localize(' e ', ' and '),
  andNormalizesAmongTheSelectedWeights: localize(
    ' e normalizza fra i selezionati. Pesi ',
    ' and normalizes among the selected. Weights ',
  ),
  append: localize('Aggiungi «', 'Append «'),
  approximation6np: localize('Approssimazione · 6NP', 'Approximation · 6NP'),
  architecture: localize('Architettura', 'Architecture'),
  attention: localize('Attenzione', 'Attention'),
  blocksDLexiconToken: localize('Blocchi · d · lessico · token', 'Blocks · d · lexicon · token'),
  bytes: localize(' byte', ' bytes'),
  cacheAnswers: localize(
    ['Leggere le vecchie chiavi', 'Ricalcolare le vecchie proiezioni', 'Calcolare la nuova query'],
    ['Read old keys', 'Recompute old projections', 'Compute the new query'],
  ),
  cacheExplanation: localize(
    'Il riuso risparmia proiezioni, ma la nuova query deve ancora consultare le posizioni consentite.',
    'The reuse saves projections, but the new query has yet to consult the allowed locations.',
  ),
  cacheFormula: localize(
    'Byte = 2 × L × T × Hₖᵥ × dₖ × byte per numero',
    'Bytes = 2 × L × T × Hₖᵥ × dₖ × bytes per number',
  ),
  cacheInstructions: localize(
    'Varia il prefisso e confronta i logit, poi leggi il conto in byte.',
    'It varies the prefix and compares logit, then reads the account in bytes.',
  ),
  cacheIntro: localize(
    'Dopo la prima lettura basta calcolare le nuove chiavi e i nuovi valori. Le vecchie rappresentazioni causali rimangono valide.',
    'After the first reading, just calculate the new keys and the new values. The old causal representations remain valid.',
  ),
  cacheMath: localize(
    'Il primo 2 indica chiavi e valori. La memoria è stimata in FP16. Il calcolo effettivo usa numeri JavaScript.',
    'The first 2 indicates keys and values. Memory is estimated at FP16. The actual calculation uses JavaScript numbers.',
  ),
  cachePrompt: localize('Con la cache si evita di…', 'With the cache you avoid...'),
  cacheQuestion: localize(
    'La cache cambia la previsione?',
    'Does the cache change the prediction?',
  ),
  cacheTitle: localize('Prefill e cache KV', 'Prefill and KV cache'),
  change: localize('Variazione ', 'Change '),
  choice: localize(' · scelta ', ' · choice '),
  codesUsing: localize('Codici a ', 'Codes using '),
  compareAll26LogitsAgainstA: localize(
    'Confrontiamo tutti i 26 logit con un calcolo completo. Usando gli stessi pesi e ordine delle operazioni accettiamo uno scarto massimo di 10⁻⁹.',
    'Compare all 26 logits against a full forward pass. With identical weights and the same order of operations, the maximum permitted difference is 10⁻⁹.',
  ),
  computeEstimate: localize('Stima del lavoro', 'Compute estimate'),
  dimensioniAnswers: localize(
    ['Raddoppia', 'Quadruplica', 'Non cambia'],
    ['It doubles', 'It quadruples', 'It stays the same'],
  ),
  dimensioniExplanation: localize(
    'Una matrice quadrata raddoppia su entrambi gli assi. La tabella a vocabolario fisso raddoppia solo in larghezza.',
    'A square matrix doubles on both axes. The fixed vocabulary table only doubles in width.',
  ),
  dimensioniInstructions: localize(
    'Raddoppia la larghezza fra le prime due configurazioni.',
    'Double the width between the first two configurations.',
  ),
  dimensioniIntro: localize(
    'Il simulatore usa un modello denso con tabella condivisa e rete interna larga quattro volte lo stato. I costi sono stime.',
    'The simulator uses a dense model with a shared table and an internal network four times the state. Costs are estimates.',
  ),
  dimensioniMath: localize(
    'La memoria considera i pesi a 16 bit. Aggiungi a parte attivazioni, gradienti, cache e stato dell’ottimizzatore.',
    'The estimate covers 16-bit weights. Account for activations, gradients, cache and optimiser state separately.',
  ),
  dimensioniPrompt: localize(
    'Se d raddoppia, il termine quadratico…',
    'If d doubles, the quadratic term...',
  ),
  dimensioniQuestion: localize('Quale parte cresce più in fretta?', 'Which part grows faster?'),
  dimensioniTitle: localize('Quanto pesa un modello', 'How large is a model?'),
  dotProductCos: localize('Prodotto scalare = cos(', 'Dot product = cos('),
  eachBlockWidensFromDTo: localize(
    'Ogni blocco allarga da d a 4d e poi torna a d. Trascuriamo norme e bias.',
    'Each block widens from d to 4d and then goes back to d. We neglect norms and bias.',
  ),
  eachQueryIsAssignedToA: localize(
    'Ogni query è assegnata a un gruppo di chiavi e valori. Evidenziamo le teste consultate finora. La condivisione non elimina query.',
    'Each query is assigned to a group of keys and values. We highlight the heads consulted so far. Sharing does not delete queries.',
  ),
  espertiAnswers: ['2', '3', '4'],
  espertiExplanation: localize(
    'Ai due esperti selezionati si aggiunge la parte condivisa. Tutti gli esperti richiedono comunque memoria.',
    'To the two selected experts is added the shared part. All experts still require memory.',
  ),
  espertiFormula: localize(
    'Attivi = condivisi + k × dimensione di un esperto',
    'Active = shared + k × expert size',
  ),
  espertiInstructions: localize(
    'Segui sei token e confronta i conteggi finali.',
    'Follow six tokens and compare the final counts.',
  ),
  espertiIntro: localize(
    'Tre esperti da un milione di parametri ciascuno condividono un altro milione. I punteggi sono esempi fissati a mano.',
    'Three experts from one million parameters each share another million. Scores are examples set by hand.',
  ),
  espertiMath: localize(
    'Trascuriamo il costo del router. Uno stesso esperto può essere chiamato da molti token.',
    'We neglect the cost of the router. The same expert can be called by many token.',
  ),
  espertiPrompt: localize(
    'Con top 2 quanti milioni sono attivi per token?',
    'With top-2 routing, how many million parameters are active per token?',
  ),
  espertiQuestion: localize(
    'Il carico si distribuisce in modo uniforme?',
    'Is the load evenly distributed?',
  ),
  espertiTitle: localize('Il router degli esperti', 'The expert router'),
  estimatedCache: localize('Cache stimata ', 'Estimated cache '),
  estimatedParameters: localize(' parametri stimati', ' estimated parameters'),
  exampleScores: localize('Punteggi didattici ', 'Example scores '),
  feedForwardNetwork: localize('Rete interna', 'Feed-forward network'),
  first32CellsOfTheFinal: localize(
    'Prime 32 celle della proiezione finale, con colori normalizzati nella singola tavola. Il calcolo considera tutti gli 832 pesi. Scala unica ',
    'First 32 cells of the final projection, with normalized colours in the single board. The calculation considers all 832 weights. Unique scale ',
  ),
  firstCell: localize('Prima cella ', 'First cell '),
  fourSquareArraysPerBlockFor: localize(
    'Quattro matrici quadrate per blocco, per query, chiavi, valori e uscita.',
    'Four square arrays per block, for queries, keys, values, and output.',
  ),
  gqaAnswers: localize(
    ['La metà', 'Un quarto', 'Un ottavo'],
    ['Half', 'One quarter', 'One eighth'],
  ),
  gqaExplanation: localize(
    'Due raccolte al posto di otto usano un quarto dello spazio. La qualità dipende anche dai pesi appresi.',
    'Two collections instead of eight use a quarter of the space. The quality also depends on the weights learned.',
  ),
  gqaFormula: localize('Spazio KV proporzionale a Hₖᵥ', 'KV space proportional to Hₖv'),
  gqaInstructions: localize(
    'Passa da otto a due gruppi e poi a uno.',
    'It goes from eight to two groups and then to one.',
  ),
  gqaIntro: localize(
    'Usiamo 12 blocchi, 1.024 token e 64 coordinate per testa in FP16. Cambia soltanto il numero di raccolte KV.',
    'We use 12 blocks, 1,024 tokens and 64 coordinates per head in FP16. Only change the number of KV groups.',
  ),
  gqaMath: localize(
    'Il confronto è strutturale. Non misura la qualità delle risposte.',
    'The comparison is structural. It does not measure the quality of the answers.',
  ),
  gqaPrompt: localize(
    'Da MHA a GQA con due gruppi, la memoria diventa…',
    'From MHA to GQA with two groups, memory becomes...',
  ),
  gqaQuestion: localize('Quanta memoria resta?', 'How much memory is left?'),
  gqaTitle: localize('Condividere chiavi e valori', 'Share keys and values'),
  groups: localize(' gruppi · ', ' groups · '),
  inAmberTheQueryAndIn: localize(
    'In ambra la query e in azzurro la chiave. Spostiamo entrambe mantenendo la distanza relativa. Se coincidono, i tratti si sovrappongono.',
    'In amber the query and in blue the key. We move both of them while maintaining the relative distance. If they coincide, the traits overlap.',
  ),
  initialLength: localize('Lunghezza iniziale', 'Initial length'),
  integers: localize('Interi', 'Integers'),
  itOnlyReplacesUFourBytes: localize(
    'Si sostituisce solo U. Quattro byte sono riservati alla scala. Il browser simula la griglia e usa aritmetica in virgola mobile.',
    'It only replaces U. Four bytes are reserved for the staircase. The browser simulates the grid and uses arithmetic in floating point.',
  ),
  keyProjectionsAndAsManyValues: localize(
    ' proiezioni di chiavi e altrettante di valori per blocco. La nuova query consulta anche le chiavi salvate.',
    ' Key projections and as many values per block. The new query also consults the saved keys.',
  ),
  mActivePerToken: localize(' M attivi per token', ' M active per token'),
  maximumDifference: localize('Scarto massimo ', 'Maximum difference '),
  measureOnTheTestSet: localize('Misura sul test', 'Measure on the test set'),
  memoryPerBlock: localize('Memoria per blocco · ', 'Memory per block · '),
  mibOfWeights: localize(' MiB di pesi · ', ' MiB of weights · '),
  network: localize('Rete', 'Network'),
  numbers: localize(' numeri', ' numbers'),
  numericalCheck: localize('Verifica numerica', 'Numerical check'),
  oneLineOfDCoordinatesFor: localize(
    'Una riga di d coordinate per ogni voce. La stessa tabella è usata all’uscita.',
    'One line of d coordinates for each entry. The same table is used at the output.',
  ),
  oneProductAndOneSumPer: localize(
    'Un prodotto e una somma per peso nella lettura e circa il doppio nel ritorno. Il conto non include tutti i costi del contesto o del sistema.',
    'One product and one sum per weight in reading and about twice as much in the return. The account does not include all the costs of the context or system.',
  ),
  original: localize('Originale', 'Original'),
  originalWeights: localize('Pesi originali', 'Original weights'),
  parameters: localize('Parametri', 'Parameters'),
  positions: localize(' posizioni', ' positions'),
  positions2: localize('Posizioni ', 'Positions '),
  precision: localize('Precisione', 'Precision'),
  quantizzazioneAnswers: ['2', '3', '4'],
  quantizzazioneExplanation: localize(
    'Usiamo −1, 0, 1. Il quarto codice resta inutilizzato. La perdita sui dati misura un effetto diverso dal risparmio di memoria.',
    'We use −1, 0, 1. The fourth code remains unused. Data loss measures a different effect from memory savings.',
  ),
  quantizzazioneFormula: localize(
    'Scala = max |w| / (2^(b−1) − 1)',
    'Scale = max |w| / (2^(b−1) − 1)',
  ),
  quantizzazioneInstructions: localize(
    'Cambia precisione e ricalcola il costo del testo.',
    'Change the precision and recompute the cost of the text.',
  ),
  quantizzazioneIntro: localize(
    'La proiezione del piccolo GPT viene arrotondata a una griglia simmetrica. Una singola scala converte gli interi in pesi.',
    'The projection of the small GPT is rounded to a symmetrical grid. A single scale converts the integers into weights.',
  ),
  quantizzazioneMath: localize(
    'La memoria teorica include una scala FP32. Nessun risparmio di tempo è implicito nella simulazione.',
    'The theoretical memory includes a scale FP32. No time savings are implied in the simulation.',
  ),
  quantizzazionePrompt: localize(
    'Quanti livelli usiamo a 2 bit su una griglia simmetrica con zero?',
    'How many levels do we use at 2 bits on a symmetrical grid with zero?',
  ),
  quantizzazioneQuestion: localize(
    'Meno bit di memoria significano meno sorpresa?',
    'Does using fewer bits for storage reduce surprise?',
  ),
  quantizzazioneTitle: localize('Pesi a pochi bit', 'Low-bit weights'),
  queriesPerGroup: localize(' query per gruppo', ' queries per group'),
  readThePrefix: localize('Leggi il prefisso', 'Read the prefix'),
  reconstruction: localize('Ricostruzione', 'Reconstruction'),
  reduced: localize('Ridotta', 'Reduced'),
  relativeDistance: localize('Distanza relativa', 'Relative distance'),
  restoredValues: localize('Valori ricostruiti', 'Restored values'),
  ropeAnswers: ['1', '3', '6'],
  ropeExplanation: localize(
    'Tre passi di 30 gradi formano un angolo retto. Il prodotto scalare vale zero.',
    'Three steps of 30 degrees form a right angle. The scalar product is worth zero.',
  ),
  ropeInstructions: localize(
    'Cambia la distanza e fai avanzare entrambe le frecce.',
    'Change the distance and advance both arrows.',
  ),
  ropeIntro: localize(
    'Ruotiamo due vettori inizialmente identici di 30 gradi per posizione. Nel modello completo coppie diverse hanno frequenze diverse.',
    'We rotate two initially identical vectors of 30 degrees per position. In the complete model different pairs have different frequencies.',
  ),
  ropeMath: localize(
    'Una rotazione comune conserva gli angoli e il prodotto scalare.',
    'A common rotation preserves the angles and the scalar product.',
  ),
  ropePrompt: localize(
    'Quale distanza rende queste frecce perpendicolari?',
    'What distance makes these arrows perpendicular?',
  ),
  ropeQuestion: localize('Quanto conta l’origine?', 'How important is the origin?'),
  ropeTitle: localize('La posizione con RoPE', 'Position with RoPE'),
  selection: localize('Selezione', 'Selection'),
  sharedTable: localize('Tabella condivisa', 'Shared table'),
  storeKeysAndValuesForEach: localize(
    'Memorizza chiavi e valori per ogni posizione in ogni blocco. La stima assume due byte per coordinata.',
    'Store keys and values for each position in each block. The estimate takes two bytes per coordinate.',
  ),
  table: localize('Tabella', 'Table'),
  testBitsPerToken: localize('Bit per token sul test', 'Test bits per token'),
  theDecoderOnlyProjectsTheAdded: localize(
    'Il decoder proietta solo la posizione aggiunta. Risparmia ',
    'The decoder only projects the added position. Save ',
  ),
  theoreticalBytes: localize(' byte teorici', ' theoretical bytes'),
  theRouterSelects: localize('. Il router seleziona ', '. The router selects '),
  tokensReceivedSoFar: localize('Token ricevuti fino a qui', 'Tokens received so far'),
  totalFp16Estimate: localize('Stima totale FP16 · ', 'Total FP16 estimate · '),
  value2Bits: localize('2 bit', '2 bits'),
  value4Bits: localize('4 bit', '4 bits'),
  value4MTotal: localize('4 M totali · ', '4 M total · '),
  value8Bits: localize('8 bit', '8 bits'),
  value8QueryHeads: localize('8 teste query', '8 query heads'),
  weightEstimateInMibFp16: localize(
    'Stima dei pesi in MiB · FP16',
    'Weight estimate in MiB · FP16',
  ),
};
