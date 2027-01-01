import { localize } from './locale.js';

export const copy = {
  adamBatch: localize('Adam · gruppo', 'Adam · batch'),
  after: localize('Dopo', 'After'),
  atLeastOne: localize('Almeno uno', 'At least one'),
  backToTheWeight: localize('Calcola la pendenza', 'Calculate the slope'),
  bitsExample: localize(' bit/esempio', ' bits/example'),
  bluePointsRequire1Amber0: localize(
    'In azzurro le schede con la spia accesa, in verde le altre. ',
    'Blue marks the cards with the light on, green the others. ',
  ),
  both: localize('Entrambi', 'Both'),
  card: localize('Scheda ', 'Card '),
  cardAndActivation: localize('Scheda e attivazione', 'Card and activation'),
  compareSlopes: localize('Calcola la pendenza', 'Calculate the slope'),
  cost: localize(' · costo ', ' · cost '),
  costOfAbbaia: localize('«Abbaia» costa ', '“Abbaia” costs '),
  currentValue: localize('Valore corrente ', 'Current value '),
  derivataAnswers: localize(
    ['Riduce L', 'Aumenta L', 'Lascia L invariata'],
    ['Reduces L', 'Increases L', 'Leaves L unchanged'],
  ),
  derivataExplanation: localize(
    'La pendenza descrive ciò che accade vicino al punto di partenza. Uno spostamento grande può oltrepassare il minimo.',
    'The slope describes what happens near the starting point. A large displacement may go past the minimum.',
  ),
  derivataInstructions: localize(
    'Cambia la distanza fra le due misure e controlla la pendenza.',
    'Change the distance between the two measurements and check the slope.',
  ),
  derivataIntro: localize(
    'Una manopola regola l’afflusso d’olio a una lampada. Si parte da w = 1 grammo al minuto e ne occorrono 3.',
    'A knob regulates the flow of oil to a lamp. The initial setting is w = 1 gram a minute and the lamp needs 3.',
  ),
  derivataMath: localize(
    'Le due misure distano 2ε, perché stanno ai lati opposti del valore iniziale.',
    'The two measurements lie 2ε apart, since they are on opposite sides of the initial value.',
  ),
  derivataPrompt: localize(
    'Con pendenza negativa, un piccolo aumento di w…',
    'With a negative slope, a small increase in w…',
  ),
  derivataQuestion: localize('Di quanto varia la perdita?', 'How much does the loss vary?'),
  derivataTitle: localize('La pendenza misurata', 'The slope measured'),
  distance: localize('Distanza ε', 'Distance ε'),
  distribution: localize('Distribuzione', 'Distribution'),
  divideAllTheWeightsByTheir: localize(
    'Ogni peso è diviso per il totale. Il costo si calcola sul verbo osservato.',
    'Every weight is divided by the total. The cost is calculated for the verb observed.',
  ),
  eliminateNegativeContributions: localize(
    'I valori negativi diventano zero.',
    'The negative values become zero.',
  ),
  errorsSoFar: localize('Errori finora ', 'Errors so far '),
  exponentials: localize('Esponenziali', 'Exponentials'),
  first: localize('Prima', 'Before'),
  gradient: localize('Pendenza', 'Slope'),
  identity: localize('Identità', 'Identity'),
  initialQ: localize('q iniziale', 'Initial q'),
  input: localize('Ingresso', 'Input'),
  input2: localize('Ingresso ', 'Input '),
  itAlsoRetainsNegativeContributions: localize(
    'I valori negativi passano invariati.',
    'The negative values pass unchanged.',
  ),
  itDerivesFromTheLogitThe: localize(
    'Per il costo in bit si divide per ln 2 lo scarto fra la probabilità annunciata e la media delle risposte usate per la correzione.',
    'For a cost in bits, subtract the mean of the answers used for the update from the predicted probability and divide by ln 2.',
  ),
  itTurnsEachNumberIntoA: localize(
    'Ogni punteggio diventa un peso maggiore di zero.',
    'Every score becomes a weight greater than zero.',
  ),
  linearStep: localize('Passaggio lineare', 'Linear step'),
  meanY: localize('Media y', 'Mean y'),
  measureTheLossWithoutUpdatingW: localize(
    'Si misura la perdita e si riporta la manopola al suo posto. Il punto azzurro è il minimo.',
    'The loss is measured and the knob put back in its place. The blue point is the minimum.',
  ),
  mlpAnswers: localize(
    ['Sempre 0', 'Sempre 1', 'Dipende da x'],
    ['Always 0', 'Always 1', 'Depends on x'],
  ),
  mlpExplanation: localize(
    'Le due differenze sono opposte e si annullano. Le ReLU lasciano passare soltanto la parte positiva di ciascuna.',
    'The two differences are opposites and cancel. The ReLUs pass only the positive part of each.',
  ),
  mlpInstructions: localize(
    'Ripeti la stessa scheda nei due modi.',
    'Repeat the same card in both ways.',
  ),
  mlpIntro: localize(
    'Lo strato di mezzo produce due coordinate nuove. L’ultimo le somma.',
    'The middle layer produces two new coordinates. The last one adds them.',
  ),
  mlpMath: localize(
    'Più trasformazioni affini in fila, senza altro in mezzo, equivalgono a una sola.',
    'Several affine transformations in a row, with nothing else in between, are equivalent to one.',
  ),
  mlpPrompt: localize('Senza ReLU, quanto vale la somma?', 'Without ReLU, what is the sum?'),
  mlpQuestion: localize('Che cosa accade senza ReLU?', 'What happens without ReLU?'),
  mlpTitle: localize('Dentro lo strato nascosto', 'Inside the hidden layer'),
  nearestNeighbour: localize(' · più vicino a ', ' · nearest to '),
  onTheFirstStepAdamUses: localize(
    'Al primo passo Adam divide la pendenza per il suo valore assoluto più 10⁻⁸. Qui la lunghezza del passo è quasi uguale al tasso.',
    'At the first step Adam divides the slope by its absolute value plus 10⁻⁸. Here the step length is almost equal to the learning rate.',
  ),
  ottimizzatoriAnswers: localize(['1', '0,5', '0,75'], ['1', '0.5', '0.75']),
  ottimizzatoriExplanation: localize(
    'Le risposte sono 1, 1, 1 e 0, e la media è 3/4. Partendo da q = 1/2 la pendenza del gruppo è metà di quella del primo sì.',
    'The answers are 1, 1, 1 and 0, and the mean is 3/4. Starting from q = 1/2 the slope of the batch is half that of the first yes.',
  ),
  ottimizzatoriInstructions: localize(
    'Confronta il costo medio dopo la correzione nei tre casi.',
    'Compare the mean cost after the correction in the three cases.',
  ),
  ottimizzatoriIntro: localize(
    'In quattro sere la risposta è stata tre volte sì e una volta no. Si corregge il punteggio w una volta sola.',
    'On four evenings the answer was yes three times and no once. The score w is corrected only once.',
  ),
  ottimizzatoriMath: localize(
    'Il tasso η è 0,2 nei tre casi. Adam divide la pendenza per una stima della sua grandezza.',
    'The rate η is 0.2 in the three cases. Adam divides the slope by an estimate of its size.',
  ),
  ottimizzatoriPrompt: localize(
    'Con tre sì e un no la media delle risposte è…',
    'With three yes and one no the mean of the answers is…',
  ),
  ottimizzatoriQuestion: localize(
    'Conviene attendere tutte e quattro le sere?',
    'Is it better to wait for all four evenings?',
  ),
  ottimizzatoriTitle: localize('Una correzione, tre modi', 'One correction, three ways'),
  prediction: localize('Risposta ', 'Answer '),
  probability: localize('Probabilità', 'Probability'),
  probabilityOfAbbaia: localize('Probabilità di «abbaia»', 'Probability of “abbaia”'),
  probabilityOfYes: localize('Probabilità di sì', 'Probability of yes'),
  q05AverageCost1: localize('q = 0,5 · costo medio 1 bit', 'q = 0.5 · average cost 1 bit'),
  queryWord: localize('Nome', 'Noun'),
  reading: localize('Lettura', 'Reading'),
  readTheTargets: localize('Leggi le risposte', 'Read the answers'),
  rectification: localize('Rettificazione', 'Rectification'),
  rule: localize('Regola', 'Rule'),
  scoreForAbbaia: localize('Punteggio di abbaia', 'Score for abbaia'),
  scores: localize('Punteggi', 'Scores'),
  sgdBatch: localize('SGD · gruppo', 'SGD · batch'),
  sgdOneYes: localize('SGD · un sì', 'SGD · one yes'),
  softmaxAnswers: ['0', '1/3', '1'],
  softmaxExplanation: localize(
    'A punteggi uguali corrispondono probabilità uguali. Una previsione uniforme su tre esiti costa log₂ 3 bit.',
    'Equal scores give equal probabilities. A uniform prediction over three outcomes costs log₂ 3 bits.',
  ),
  softmaxInstructions: localize(
    'Sposta il punteggio da zero a due e osserva anche le altre barre.',
    'Move the score from zero to two and observe the other bars too.',
  ),
  softmaxIntro: localize(
    'Tre verbi competono per il posto dopo «il cane del vicino». La softmax ne trasforma i punteggi in probabilità.',
    'Three verbs compete for the place after “il cane del vicino”. Softmax turns their scores into probabilities.',
  ),
  softmaxMath: localize(
    'Il denominatore è comune a tutte le voci.',
    'The denominator is common to all the entries.',
  ),
  softmaxPrompt: localize(
    'Se i punteggi sono 0, 0, 0, quanto vale ogni probabilità?',
    'If the scores are 0, 0, 0, what is each probability?',
  ),
  softmaxQuestion: localize('Quanto costa «abbaia»?', 'What does “abbaia” cost?'),
  softmaxTitle: localize('Il posto dopo «vicino»', 'The place after “vicino”'),
  subtract02TimesTheGradient: localize(
    'Si sottrae 0,2 volte la pendenza e si misura il costo sulle quattro sere.',
    '0.2 times the slope is subtracted and the cost is measured on the four evenings.',
  ),
  sum: localize('Somma ', 'Sum '),
  sum2: localize('Somma', 'Sum'),
  target: localize('Risposta esatta ', 'Right answer '),
  testOnTheLeft: localize('Misura a sinistra', 'Measurement on the left'),
  testOnTheRight: localize('Misura a destra', 'Measurement on the right'),
  theFinalTwoWeightsAreWorth: localize(
    'I due pesi finali valgono uno. Si sommano i due valori.',
    'The two final weights are one. The two values are added.',
  ),
  theLineDividesTheZeroAnd: localize(
    'La retta divide le risposte zero e uno.',
    'The line divides the answers zero and one.',
  ),
  theModelStartsAtW0: localize(
    'Si parte da w = 0. Il costo finale si misura sempre sulle quattro sere.',
    'The start is w = 0. The final cost is always measured on the four evenings.',
  ),
  theScoresHaveNoSumOr: localize(
    'I punteggi possono avere qualsiasi segno e qualsiasi somma.',
    'The scores may have any sign and any sum.',
  ),
  theSecantHasTheSameInclination: localize(
    'La retta fra i due punti ha la pendenza della curva in 1. Per una parabola il risultato è esatto.',
    'The line between the two points has the slope of the curve at 1. For a parabola the result is exact.',
  ),
  theTwoComparisonsTurnOnThe: localize(
    'Ciascun confronto accende uno dei due angoli azzurri.',
    'Each comparison lights one of the two blue corners.',
  ),
  threeTrainingPairsLinkCaneAnd: localize(
    '«Cane» e «cucciolo» si leggono con «abbaia», «gatto» con «miagola». Si correggono le righe dei nomi e quelle dei verbi.',
    '“Cane” and “cucciolo” are read with “abbaia”, “gatto” with “miagola”. The rows of the nouns and those of the verbs are corrected.',
  ),
  twoBinaryCommandsFormTheInitial: localize(
    'Le due misure della scheda, zero se basse e uno se alte.',
    'The two measurements on the card, zero if low and one if high.',
  ),
  twoRelus: localize('Due ReLU', 'Two ReLUs'),
  update: localize('Correggi', 'Update'),
  update2: localize('Correzione', 'Correction'),
  updates: localize('Correzioni · ', 'Corrections · '),
  useTheRows11And: localize(
    'Si usano le righe (1, −1) e (−1, 1). Le costanti sono nulle.',
    'The rows (1, −1) and (−1, 1) are used. The constants are zero.',
  ),
  value2Inputs2Neurons1Output: localize(
    '2 ingressi · 2 neuroni · 1 uscita',
    '2 inputs · 2 neurons · 1 output',
  ),
  vettoriAnswers: localize(
    ['L’ordine alfabetico', 'Le righe di nomi e verbi', 'La lunghezza delle parole'],
    ['The alphabetical order', 'The rows of nouns and verbs', 'The length of the words'],
  ),
  vettoriExplanation: localize(
    'Le voci che prevedono lo stesso verbo ricevono correzioni simili. La vicinanza riflette l’uso nel registro.',
    'Entries that predict the same verb receive similar corrections. Closeness reflects use in the register.',
  ),
  vettoriFormula: localize('zⱼ = v(nome) · u(verbo j)', 'zⱼ = v(noun) · u(verb j)'),
  vettoriInstructions: localize(
    'Interroga «cucciolo» e osserva a quale passo cambia la voce più vicina.',
    'Query “cucciolo” and observe at which step the nearest entry changes.',
  ),
  vettoriIntro: localize(
    'Ogni nome deve prevedere il proprio verbo. Le righe di partenza sono arbitrarie.',
    'Every noun has to predict its own verb. The initial rows are arbitrary.',
  ),
  vettoriMath: localize(
    'Ogni correzione usa la pendenza media sulle tre coppie, calcolata con il logaritmo naturale, e un tasso di 0,75. Per la lettura il costo si converte in bit.',
    'Each update uses the mean slope over all three pairs, computed with natural logarithms, and a learning rate of 0.75. The displayed cost is converted to bits.',
  ),
  vettoriPrompt: localize(
    'Che cosa si corregge dopo le tre previsioni?',
    'What is adjusted after all three predictions?',
  ),
  vettoriQuestion: localize('Quali voci si avvicinano?', 'Which entries move closer?'),
  vettoriTitle: localize('Le righe trovate dalla macchina', 'The rows found by the machine'),
  weightMatrix: localize('Matrice dei pesi', 'Weight matrix'),
  weights: localize('Pesi', 'Weights'),
  withoutRelu: localize(' senza ReLU', ' without ReLU'),
  withRelu: localize(' con ReLU', ' with ReLU'),
  xorAnswers: localize(['0 e 1', '1 e 1', '1 e 0'], ['0 and 1', '1 and 1', '1 and 0']),
  xorExplanation: localize(
    'Le due differenze positive danno il valore assoluto della differenza. Una sola retta non separa le due diagonali.',
    'The two positive differences give the absolute value of the difference. A single line does not separate the two diagonals.',
  ),
  xorInstructions: localize(
    'Percorri le quattro schede e cambia la regola.',
    'Go through the four cards and change the rule.',
  ),
  xorIntro: localize(
    'La spia deve accendersi quando è alta una sola misura. È la regola XOR.',
    'The light must come on when only one measurement is high. This is the XOR rule.',
  ),
  xorMath: localize(
    'Una ReLU conserva i valori positivi e sostituisce gli altri con zero.',
    'A ReLU keeps positive values and replaces the others with zero.',
  ),
  xorPrompt: localize(
    'Quali misure devono lasciare la spia spenta?',
    'Which measurements must leave the light off?',
  ),
  xorQuestion: localize('Una sola soglia è sufficiente?', 'Is a single threshold sufficient?'),
  xorTitle: localize('Una retta o due confronti', 'One line or two comparisons'),
  yes: localize('Sì', 'Yes'),
};
