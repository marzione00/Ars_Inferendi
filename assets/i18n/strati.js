import { localize } from './locale.js';

export const copy = {
  adamBatch: localize('Adam · gruppo', 'Adam · batch'),
  after: localize('Dopo', 'After'),
  atLeastOne: localize('Almeno uno', 'At least one'),
  backToTheWeight: localize('Torna al peso', 'Back to the weight'),
  bitsExample: localize(' bit/esempio', ' bits/example'),
  bluePointsRequire1Amber0: localize(
    'I punti azzurri richiedono 1, gli ambra 0. ',
    'Blue points require 1, amber 0. ',
  ),
  both: localize('Entrambi', 'Both'),
  card: localize('Scheda ', 'Card '),
  cardAndActivation: localize('Scheda e attivazione', 'Card and activation'),
  compareSlopes: localize('Confronta le pendenze', 'Compare slopes'),
  cost: localize(' · costo ', ' · cost '),
  costOfAbbaia: localize('Abbaia costa ', 'Cost of abbaia '),
  currentValue: localize('Valore corrente ', 'Current value '),
  derivataAnswers: localize(
    ['Riduce L', 'Aumenta L', 'Lascia L invariata'],
    ['Reduces L', 'Increases L', 'Leaves L unchanged'],
  ),
  derivataExplanation: localize(
    'La derivata indica la variazione locale. Un passo molto grande può superare il minimo.',
    'The derivative indicates the local variation. A very big step can get over the minimum.',
  ),
  derivataInstructions: localize(
    'Accorcia la distanza fra i due punti.',
    'Shorten the distance between the two points.',
  ),
  derivataIntro: localize(
    'Il gradiente calcolato da una rete si verifica con due copie quasi identiche del peso. Qui si parte da w = 1.',
    'The gradient calculated from a network occurs with two almost identical copies of the weight. Here we start from w = 1.',
  ),
  derivataMath: localize(
    'La distanza è doppia perché le due prove sono ai lati opposti del valore iniziale.',
    'The distance is double because the two tests are on opposite sides of the initial value.',
  ),
  derivataPrompt: localize(
    'Con derivata negativa, un piccolo aumento di w…',
    'With negative derivative, a small increase in w...',
  ),
  derivataQuestion: localize('Di quanto varia la perdita?', 'How much does the loss vary?'),
  derivataTitle: localize('Controllare il gradiente', 'Checking the gradient'),
  distance: localize('Distanza ε', 'Distance ε'),
  distribution: localize('Distribuzione', 'Distribution'),
  divideAllTheWeightsByTheir: localize(
    'Dividi tutti i pesi per il loro totale. La sorpresa si calcola sul verbo osservato.',
    'Divide all the weights by their total. The surprise is calculated on the observed verb.',
  ),
  eliminateNegativeContributions: localize(
    'Elimina i contributi negativi.',
    'Eliminate negative contributions.',
  ),
  errorsSoFar: localize('Errori finora ', 'Errors so far '),
  exponentials: localize('Esponenziali', 'Exponentials'),
  first: localize('Prima', 'First'),
  gradient: localize('Gradiente', 'Gradient'),
  identity: localize('Identità', 'Identity'),
  initialQ: localize('q iniziale', 'Initial q'),
  input: localize('Ingresso', 'Input'),
  input2: localize('Ingresso ', 'Input '),
  itAlsoRetainsNegativeContributions: localize(
    'Conserva anche i contributi negativi.',
    'It also retains negative contributions.',
  ),
  itDerivesFromTheLogitThe: localize(
    'Deriva rispetto al logit. Il divisore ln 2 converte la perdita in bit.',
    'It derives from the logit. The ln 2 divider converts the loss into bits.',
  ),
  itTurnsEachNumberIntoA: localize(
    'Trasforma ogni numero in un peso strettamente positivo.',
    'It turns each number into a strictly positive weight.',
  ),
  linearStep: localize('Passaggio lineare', 'Linear step'),
  meanY: localize('Media y', 'Mean y'),
  measureTheLossWithoutUpdatingW: localize(
    'Misura la perdita senza aggiornare w. Il punto azzurro indica il minimo.',
    'Measure the loss without updating w. The blue point indicates the minimum.',
  ),
  mlpAnswers: localize(
    ['Sempre 0', 'Sempre 1', 'Dipende da x'],
    ['Always 0', 'Always 1', 'Depends on x'],
  ),
  mlpExplanation: localize(
    'Le due differenze si annullano. La non linearità consente di distinguere gli angoli dello XOR.',
    'The two differences are canceled. Non-linearity allows you to distinguish the angles of the XOR.',
  ),
  mlpInstructions: localize(
    'Ripeti la stessa scheda nelle due modalità.',
    'Try the same card in both modes.',
  ),
  mlpIntro: localize(
    'Uno strato crea due coordinate. Il successivo decide come combinarle.',
    'One layer creates two coordinates. The next one decides how to combine them.',
  ),
  mlpMath: localize(
    'Comporre mappe affini senza attivazioni produce ancora una mappa affine.',
    'Composing related maps without activations still produces a similar map.',
  ),
  mlpPrompt: localize(
    'Senza ReLU, quanto vale la somma?',
    'Without ReLU, how much is the sum worth?',
  ),
  mlpQuestion: localize(
    'Che cosa accade spegnendo le attivazioni?',
    'What happens when we remove the activations?',
  ),
  mlpTitle: localize('Dentro una rete multistrato', 'Inside a multilayer network'),
  nearestNeighbour: localize(' · vicino più prossimo ', ' · nearest neighbour '),
  onTheFirstStepAdamUses: localize(
    'Al primo passo Adam usa g e g² corretti per l’avvio. Il denominatore è |g| + 10⁻⁸.',
    'On the first step Adam uses bias-corrected g and g². The denominator is |g| + 10⁻⁸.',
  ),
  ottimizzatoriAnswers: ['1', '0,5', '0,75'],
  ottimizzatoriExplanation: localize(
    'A q = 0,5 il gradiente medio ha modulo dimezzato rispetto al primo sì. Un esempio può indicare una direzione poco rappresentativa.',
    'A q = 0.5 the average gradient has a halved module compared to the first yes. An example may indicate an unrepresentative direction.',
  ),
  ottimizzatoriInstructions: localize(
    'Confronta la probabilità dopo il primo passo.',
    'Compare the probability after the first step.',
  ),
  ottimizzatoriIntro: localize(
    'Il gradiente riassume gli errori degli esempi selezionati. L’ottimizzatore usa quel numero per cambiare il peso.',
    'The gradient summarizes the errors of the selected examples. The optimizer uses that number to change the weight.',
  ),
  ottimizzatoriMath: localize(
    'Adam normalizza la correzione con una stima della sua scala. Usiamo η = 0,2.',
    'Adam normalizes the correction with an estimate of his scale. We use η = 0.2.',
  ),
  ottimizzatoriPrompt: localize(
    'Con tre sì e un no, la media è…',
    'With three yes and a no, the average is...',
  ),
  ottimizzatoriQuestion: localize(
    'Che differenza fa vedere quattro esempi?',
    'What difference does it make to see four examples?',
  ),
  ottimizzatoriTitle: localize('Dal gradiente al passo', 'From gradient to step'),
  prediction: localize('Previsione ', 'Prediction '),
  probability: localize('Probabilità', 'Probability'),
  probabilityOfAbbaia: localize('Probabilità di abbaia', 'Probability of abbaia'),
  probabilityOfYes: localize('Probabilità di sì', 'Probability of yes'),
  q05AverageCost1: localize('q = 0,5 · costo medio 1 bit', 'q = 0.5 · average cost 1 bit'),
  queryWord: localize('Parola da interrogare', 'Query word'),
  reading: localize('Lettura', 'Reading'),
  readTheTargets: localize('Leggi i bersagli', 'Read the targets'),
  rectification: localize('Rettificazione', 'Rectification'),
  rule: localize('Regola', 'Rule'),
  scoreForAbbaia: localize('Punteggio di abbaia', 'Score for abbaia'),
  scores: localize('Punteggi', 'Scores'),
  sgdBatch: localize('SGD · gruppo', 'SGD · batch'),
  sgdOneYes: localize('SGD · un sì', 'SGD · one yes'),
  softmaxAnswers: ['0', '1/3', '1'],
  softmaxExplanation: localize(
    'A punteggi uguali corrispondono probabilità uguali. Una previsione uniforme su tre esiti costa log₂ 3 bit.',
    'At equal scores correspond equal probabilities. A uniform prediction on three outcomes costs log₂ 3 bits.',
  ),
  softmaxInstructions: localize(
    'Sposta il punteggio da zero a due e osserva anche le altre barre.',
    'Move its score from zero to two and watch the other bars as well.',
  ),
  softmaxIntro: localize(
    'Tre candidati competono per il posto dopo «il cane del vicino». La softmax li rende confrontabili come probabilità.',
    'Three candidates compete for the post after «il cane del vicino» softmax makes them comparable as probability.',
  ),
  softmaxMath: localize(
    'Tutti i termini condividono il denominatore.',
    'All terms share the denominator.',
  ),
  softmaxPrompt: localize(
    'Se i logit sono 0, 0, 0, quanto vale ogni probabilità?',
    'If the logits are 0, 0, 0, what is each probability?',
  ),
  softmaxQuestion: localize('Quanto costa abbaia?', 'How many bits does “abbaia” cost?'),
  softmaxTitle: localize('Softmax e sorpresa', 'Softmax and surprise'),
  subtract02TimesTheGradient: localize(
    'Sottrai 0,2 volte il gradiente. Poi misura di nuovo la perdita sui quattro casi.',
    'Subtract 0.2 times the gradient. Then measure the loss again on all four examples.',
  ),
  sum: localize('Somma ', 'Sum '),
  sum2: localize('Somma', 'Sum'),
  target: localize('Bersaglio ', 'Target '),
  testOnTheLeft: localize('Prova a sinistra', 'Test on the left'),
  testOnTheRight: localize('Prova a destra', 'Test on the right'),
  theFinalTwoWeightsAreWorth: localize(
    'I due pesi finali valgono uno. Somma i valori nascosti.',
    'The final two weights are worth one. Add up the hidden values.',
  ),
  theLineDividesTheZeroAnd: localize(
    'La linea divide le previsioni zero e uno.',
    'The line divides the zero and one predictions.',
  ),
  theModelStartsAtW0: localize(
    'Il modello parte da w = 0. Il gruppo di valutazione resta lo stesso.',
    'The model starts at w = 0. The evaluation group remains the same.',
  ),
  theScoresHaveNoSumOr: localize(
    'I punteggi non hanno vincoli di somma o segno.',
    'The scores have no sum or sign constraints.',
  ),
  theSecantHasTheSameInclination: localize(
    'La secante ha la stessa inclinazione della tangente in 1. Per una parabola la differenza centrata è esatta in aritmetica reale.',
    'The secant has the same inclination as the tangent in 1. For a parable the centered difference is exact in real arithmetic.',
  ),
  theTwoComparisonsTurnOnThe: localize(
    'I due confronti accendono i lati opposti della diagonale.',
    'The two comparisons turn on the opposite sides of the diagonal.',
  ),
  threeTrainingPairsLinkCaneAnd: localize(
    'Tre coppie di addestramento. Cane e cani sono associati ad abbaia, gatto a miagola. Correggiamo sia gli ingressi sia i vettori di uscita.',
    'Three training pairs link cane and cani to abbaia, and gatto to miagola. Update the input and output vectors and compare their directions.',
  ),
  twoBinaryCommandsFormTheInitial: localize(
    'Due comandi binari formano il vettore iniziale.',
    'Two binary commands form the initial vector.',
  ),
  twoRelus: localize('Due ReLU', 'Two ReLUs'),
  update: localize('Correggi', 'Update'),
  update2: localize('Aggiornamento', 'Update'),
  updates: localize('Aggiornamenti · ', 'Updates · '),
  useTheRows11And: localize(
    'Usa le righe (1, −1) e (−1, 1). Qui i termini costanti valgono zero.',
    'Use the rows (1, −1) and (−1, 1). Here the constant terms are worth zero.',
  ),
  value2Inputs2Neurons1Output: localize(
    '2 ingressi · 2 neuroni · 1 uscita',
    '2 inputs · 2 neurons · 1 output',
  ),
  vettoriAnswers: localize(
    ['L’ordine alfabetico', 'I vettori appresi', 'La lunghezza'],
    ['Alphabetical order', 'Learned vectors', 'Length'],
  ),
  vettoriExplanation: localize(
    'Gli impieghi condivisi possono avvicinare i vettori. Un simile esperimento non identifica da solo il significato delle parole.',
    'Shared jobs can approach vectors. Such an experiment does not identify the meaning of words alone.',
  ),
  vettoriFormula: localize('zⱼ = v(parola) · u(contesto j)', 'zⱼ = v(word) · u(context j)'),
  vettoriInstructions: localize(
    'Guarda le coordinate e la probabilità prima e dopo dieci aggiornamenti.',
    'Compare the coordinates and probabilities before and after ten updates.',
  ),
  vettoriIntro: localize(
    'In questa miniatura di skip-gram ogni parola deve prevedere un contesto. La softmax considera entrambi i suoni.',
    'In this skip-gram thumbnail, every word must include a context. softmax considers both sounds.',
  ),
  vettoriMath: localize(
    'Usiamo il gradiente medio della perdita in logaritmi naturali con passo 0,75 e riportiamo il costo in bit.',
    'We use the average gradient of the loss in natural logarithms with 0.75 pitch and report the cost in bits.',
  ),
  vettoriPrompt: localize(
    'Cosa guidano i due suoni osservati?',
    'What do the two observed sounds influence?',
  ),
  vettoriQuestion: localize('Quali vettori si avvicinano?', 'Which vectors move closer?'),
  vettoriTitle: localize('Embedding e Word2Vec', 'Embeddings and Word2Vec'),
  weightMatrix: localize('Matrice dei pesi', 'Weight matrix'),
  weights: localize('Pesi', 'Weights'),
  withoutRelu: localize(' senza ReLU', ' without ReLU'),
  withRelu: localize(' con ReLU', ' with ReLU'),
  xorAnswers: ['0 e 1', '1 e 1', '1 e 0'],
  xorExplanation: localize(
    'Le due differenze positive calcolano il valore assoluto della differenza. Una sola retta non separa le diagonali.',
    'The two positive differences calculate the absolute value of the difference. A single line does not separate the diagonals.',
  ),
  xorInstructions: localize(
    'Percorri i quattro angoli e cambia la regola.',
    'Visit all four corners and compare their predictions.',
  ),
  xorIntro: localize(
    'Due interruttori accendono la lampada solo se sono diversi. Questa è la funzione XOR.',
    'Two switches only turn on the lamp if they are different. This is the XOR function.',
  ),
  xorMath: localize(
    'Una ReLU conserva i valori positivi e azzera quelli negativi.',
    'A ReLU retains positive values and resets negative values.',
  ),
  xorPrompt: localize('Quale coppia deve dare zero?', 'Which pair should give zero?'),
  xorQuestion: localize('Una soglia basta?', 'Is one threshold enough?'),
  xorTitle: localize('Il limite di una retta', 'The limit of a line'),
  yes: localize('Sì', 'Yes'),
};
