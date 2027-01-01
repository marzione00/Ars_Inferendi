import { localize } from './locale.js';

export const copy = {
  gruInitialGates: localize('z = 0,8 e r = 0,5', 'z = 0.8 and r = 0.5'),
  addIG: localize('Aggiungi i·g', 'Add i·g'),
  additivaAnswers: localize(['0', '1', 'Numero di parole'], ['0', '1', 'Word count']),
  additivaExplanation: localize(
    'Tolto un appunto, la massa si ridivide fra quelli rimasti. Il peso di un appunto e la probabilità di un verbo sono due numeri diversi.',
    'When a note is removed the mass is shared again among those left. The weight of a note and the probability of a verb are two different numbers.',
  ),
  additivaInstructions: localize(
    'Togli il soggetto e osserva quanto peso riceva «vicino».',
    'Remove the subject and observe how much weight “vicino” receives.',
  ),
  additivaIntro: localize(
    'La prima macchina lascia un appunto per ogni parola. La seconda decide quanto usare di ciascun appunto. Uno dei tre suggerisce il numero sbagliato.',
    'The first machine leaves a note for each word. The second decides how much of each note to use. One of the three suggests the wrong number.',
  ),
  additivaMath: localize(
    'I tre pesi della formula valgono uno. La softmax normalizza i punteggi prima di mediare i valori.',
    'The three weights of the formula are one. Softmax normalises the scores before the values are averaged.',
  ),
  additivaPrompt: localize(
    'I pesi degli appunti sommano a…',
    'The weights of the notes add up to…',
  ),
  additivaQuestion: localize(
    'Che cosa accade senza il soggetto?',
    'What happens without the subject?',
  ),
  additivaTitle: localize('Un appunto per ogni parola', 'A note for every word'),
  addUpTheContributionsAndApply: localize(
    'Somma i contributi, triplica il risultato e passalo alla curva logistica.',
    'Add up the contributions, triple the result and pass it through the logistic curve.',
  ),
  backpropagateThrough: localize('Ritorno di ', 'Backpropagate through '),
  backpropagateThroughOne: localize('Ritorno di un passo', 'Backpropagate through one step'),
  baselineLstm: localize(' · LSTM di base ', ' · baseline LSTM '),
  blackDog: localize('Cane nero', 'Black dog'),
  blackDogNoColour: localize('Cane nero · senza colore', 'Black dog · without colour'),
  bpttAnswers: localize(['60%', 'Circa 5%', '0%'], ['60%', 'About 5%', '0%']),
  bpttExplanation: localize(
    'Il prodotto vale 0,046656. Un limite posto ai gradienti grandi non restituisce quelli perduti.',
    'The product is 0.046656. A limit set on large gradients does not give back those that have been lost.',
  ),
  bpttFormula: localize('g iniziale = g finale × a⁶', 'initial g = final g × a⁶'),
  bpttInstructions: localize(
    'Leggi il prodotto dopo sei fattori, poi la correzione con il limite.',
    'Read the product after six factors, then the correction with the limit.',
  ),
  bpttIntro: localize(
    'Il segnale d’errore risale la catena dal verbo alla prima parola. In questa prova la derivata locale è la stessa a ogni passaggio.',
    'The error signal travels back from the verb to the first word. In this trial the local derivative is the same at every step.',
  ),
  bpttMath: localize(
    'Si segue la derivata rispetto allo stato iniziale. Il limite si applica alla fine.',
    'The derivative with respect to the initial state is followed. The limit is applied at the end.',
  ),
  bpttPrompt: localize(
    'Con a = 0,6 quanto rimane dopo sei passi?',
    'With a = 0.6, how much remains after six steps?',
  ),
  bpttQuestion: localize(
    'Quale segnale torna alla prima parola?',
    'Which signal gets back to the first word?',
  ),
  bpttTitle: localize('L’errore risale la catena', 'The error goes back up the chain'),
  candidate: localize('Proposta', 'Proposal'),
  clipTheResult: localize('Limita il risultato', 'Clip the result'),
  closeOutput: localize('Chiudi uscita', 'Close output'),
  colourCost: localize('Costo del colore ', 'Colour cost '),
  comparison: localize('Confronto', 'Comparison'),
  costOfThePluralTheIdeal: localize(
    'Costo del plurale. La finestra ricorda il soggetto per due posti, poi torna al 50%. Nella LSTM si è posto f = 0,95, i = 0 e o = 0,9. Con il singolare h cambia segno.',
    'Cost of the plural. The window remembers the subject for two places, then goes back to 50%. The LSTM uses f = 0.95, i = 0 and o = 0.9. With the singular h changes sign.',
  ),
  divideTheAvailableMassAmongThe: localize(
    'La massa si divide fra gli appunti rimasti. La somma dei pesi è uno.',
    'The mass is divided among the notes left. The sum of the weights is one.',
  ),
  encoderAnswers: localize(
    ['Coincidono nello stato', 'Restano distinti', 'Cambiano lingua'],
    ['They share a state', 'They remain distinct', 'They change language'],
  ),
  encoderExplanation: localize(
    'Se due espressioni lasciano lo stesso riassunto, chi legge soltanto quello non può distinguerle.',
    'If two expressions leave the same summary, whoever reads only that cannot tell them apart.',
  ),
  encoderFormula: localize('P(colore ∣ solo nome) = 1/2', 'P(colour ∣ noun alone) = 1/2'),
  encoderInstructions: localize(
    'Prova entrambi i colori con il riassunto ridotto.',
    'Try both colours with the reduced summary.',
  ),
  encoderIntro: localize(
    'Per tradurre in inglese «cane bianco» bisogna invertire l’ordine. La prima macchina riassume nome e colore, la seconda legge il riassunto e scrive.',
    'To translate “cane bianco” into English the order has to be reversed. The first machine summarises noun and colour, the second reads the summary and writes.',
  ),
  encoderMath: localize(
    'I due colori sono supposti ugualmente frequenti.',
    'The two colours are taken to be equally frequent.',
  ),
  encoderPrompt: localize(
    'Con il solo nome i due ingressi…',
    'If only the noun is encoded, the two inputs…',
  ),
  encoderQuestion: localize('Quale informazione si perde?', 'Which information is lost?'),
  encoderTitle: localize('Due macchine e un riassunto', 'Two machines and a summary'),
  encodeTheColour: localize('Codifica il colore', 'Encode the colour'),
  exposeO: localize('Esponi o', 'Expose o'),
  forAnInputAndAStatus: localize(
    'Con una coordinata di ingresso, una di stato e una costante per trasformazione i pesi sono 9 nella GRU e 12 nella LSTM. I costi riguardano lo stesso plurale.',
    'With one input coordinate, one state coordinate and a constant for each transformation there are 9 weights in the GRU and 12 in the LSTM. The costs concern the same plural.',
  ),
  forget: localize('Dimentica', 'Forget'),
  fromTheVerbToTheSubject: localize('Dal verbo verso il soggetto', 'From the verb to the subject'),
  generateTheAdjective: localize('Genera l’aggettivo', 'Generate the adjective'),
  gruAnswers: localize(['0', '0,8', '1'], ['0', '0.8', '1']),
  gruExplanation: localize(
    'Con r = 0 la proposta dimentica il passato, che continua a passare per la via diretta.',
    'With r = 0 the proposal forgets the past, which goes on passing along the direct path.',
  ),
  gruInstructions: localize(
    'Chiudi una porta alla volta e confronta il primo passaggio.',
    'Close one gate at a time and compare the first step.',
  ),
  gruIntro: localize(
    'La GRU tiene un solo appunto, che serve da memoria e da uscita. La porta r agisce sulla proposta, la porta z sulla mescolanza.',
    'The GRU keeps a single note, which serves as memory and as output. The gate r acts on the proposal, the gate z on the mixture.',
  ),
  gruMath: localize(
    'Secondo la convenzione adottata z è la parte del vecchio stato che si conserva.',
    'By the convention adopted z is the share of the old state that is kept.',
  ),
  gruPrompt: localize(
    'Con r = 0 e z = 0,8, da +1 si arriva a…',
    'With r = 0 and z = 0.8, from +1 one gets to…',
  ),
  gruQuestion: localize(
    'Quale via conserva il vecchio valore?',
    'Which path preserves the old value?',
  ),
  gruTitle: localize('Una memoria con due porte', 'A memory with two gates'),
  initialMemory: localize('Memoria iniziale', 'Initial memory'),
  inThisLinearChainEachStep: localize(
    'In questa catena ogni passaggio moltiplica il segnale per lo stesso fattore.',
    'In this chain every step multiplies the signal by the same factor.',
  ),
  keep: localize('Conserva', 'Keep'),
  keepF: localize('Conserva f', 'Keep f'),
  keepingTheNameIsEnoughTo: localize(
    'Il nome, conservato, basta per scrivere «dog».',
    'The noun alone is enough to write “dog”.',
  ),
  localDerivative: localize('Derivata locale', 'Local derivative'),
  lstmAnswers: localize(
    ['Resta invariata', 'Si dimezza', 'Scompare'],
    ['It stays the same', 'It halves', 'It disappears'],
  ),
  lstmExplanation: localize(
    'Con f = 1 e i = 0 il valore attraversa intatto molti passaggi. Una porta di uscita chiusa ne impedisce comunque la lettura.',
    'With f = 1 and i = 0 the value goes through many steps unchanged. A closed output gate still prevents it from being read.',
  ),
  lstmInstructions: localize(
    'Confronta c e h nelle diverse impostazioni.',
    'Compare c and h in the different settings.',
  ),
  lstmIntro: localize(
    'La cella custodisce la memoria c e ne mostra una parte, h. I valori delle tre porte sono fissati a mano.',
    'The cell keeps the memory c and shows a part of it, h. The values of the three gates are set by hand.',
  ),
  lstmMath: localize(
    'La porta di uscita agisce soltanto su h. Con o = 0 si legge zero e ciascun verbo riceve un mezzo.',
    'The output gate acts only on h. With o = 0 zero is read and each verb receives one half.',
  ),
  lstmPrompt: localize('Con f = 1 e i = 0, la memoria…', 'With f = 1 and i = 0, the memory…'),
  lstmQuestion: localize(
    'Chiudere l’uscita cancella il ricordo?',
    'Does closing the output gate erase the memory?',
  ),
  lstmTitle: localize('Le tre porte', 'The three gates'),
  meanOfValues: localize('Media dei valori', 'Mean of values'),
  memory: localize('Memoria', 'Memory'),
  memoryMultipliedByFReceivesThe: localize(
    'Alla memoria moltiplicata per f si aggiunge i × g. Nella prova con l’indizio opposto, «vicino» sottrae uno al secondo passaggio.',
    'Multiply the memory by f and add i × g. In the trial with the opposite clue, “vicino” subtracts one at the second step.',
  ),
  mixAtStep: localize('Mescola al passo ', 'Mix at step '),
  normalisation: localize('Normalizzazione', 'Normalisation'),
  noSubject: localize('Senza soggetto', 'No subject'),
  oneState: localize('Un solo stato', 'One state'),
  oppositeClue: localize('Indizio opposto', 'Opposite clue'),
  phrase: localize('Espressione', 'Phrase'),
  plural: localize(' · plurale ', ' · plural '),
  pluralWithOppositeState: localize(
    ' · plurale con stato opposto ',
    ' · plural with opposite state ',
  ),
  policy: localize('Porte', 'Gates'),
  pPlural: localize('P(plurale) = ', 'P(plural) = '),
  previous: localize('Precedente', 'Previous'),
  rawGradient: localize('Gradiente grezzo', 'Raw gradient'),
  readCani: localize('Leggi cani', 'Read cani'),
  reading: localize('Lettura', 'Reading'),
  readTheNoun: localize('Leggi il nome', 'Read the noun'),
  retrieveTheNoun: localize('Recupera il nome', 'Retrieve the noun'),
  rnnAnswers: localize(
    ['Quello di h', 'Quello di x', 'Nessuno'],
    ['The weight of h', 'The weight of x', 'Neither'],
  ),
  rnnExplanation: localize(
    'I pesi sono gli stessi a ogni parola. Cambia soltanto lo stato.',
    'The weights are the same at every word. Only the state changes.',
  ),
  rnnFormula: localize('h′ = tanh(0,8h + x)', 'h′ = tanh(0.8h + x)'),
  rnnInstructions: localize(
    'Allunga il tratto fra soggetto e verbo e confronta le tre curve.',
    'Lengthen the stretch between subject and verb and compare the three curves.',
  ),
  rnnIntro: localize(
    'Dopo «cani» l’appunto iniziale è h = +1. Per ogni parola seguente si pone x = 0 e si aggiorna h.',
    'After “cani” the initial note is h = +1. For each word that follows, set x = 0 and update h.',
  ),
  rnnMath: localize(
    'La probabilità del plurale è σ(3h). Le curve ne riportano il costo in bit al crescere della distanza dal soggetto.',
    'The probability of the plural is σ(3h). The curves show its cost in bits as the distance from the subject grows.',
  ),
  rnnPrompt: localize(
    'Aggiungendo parole intermedie quale peso della RNN cambia?',
    'Which RNN weight changes when more words come in between?',
  ),
  rnnQuestion: localize('Che cosa resta del soggetto?', 'What is left of the subject?'),
  rnnTitle: localize('L’appunto passa di parola in parola', 'The note passes from word to word'),
  score: localize('Punteggio', 'Score'),
  setting: localize('Impostazione', 'Setting'),
  state: localize('Stato', 'State'),
  step: localize('Passaggio ', 'Step '),
  steps: localize(' passi', ' steps'),
  stepsAfterTheSubject: localize('Passi dopo il soggetto', 'Steps after the subject'),
  subjectIsPluralDistinguishMemoryC: localize(
    'Il soggetto è plurale. Distingui la memoria c dal valore h che si lascia leggere.',
    'The subject is plural. Distinguish the memory c from the value h available to the reader.',
  ),
  theDecoderReadsTheColourFirst: localize(
    'La seconda macchina legge prima il colore. Se manca, le due alternative sono equiprobabili.',
    'The second machine reads the colour first. If it is missing, the two alternatives are equally probable.',
  ),
  theRawSignalRemainsRecordedFor: localize(
    'Il segnale grezzo resta registrato. Per la correzione lo si riporta alla lunghezza massima di uno.',
    'The raw signal stays on record. For the correction it is brought down to the maximum length of one.',
  ),
  theSecondCoordinateRetainsTheColour: localize(
    'La seconda coordinata conserva il colore, se lo spazio lo consente.',
    'The second coordinate keeps the colour, if the space allows.',
  ),
  threeClues: localize('Tre indizi', 'Three clues'),
  updateTheCell: localize('Aggiorna la cella · ', 'Update the cell · '),
  value16WithClipping: localize('1,6 con limite', '1.6 with clipping'),
  valueUsed: localize(' · valore usato ', ' · value used '),
  verbCostInBitsDistance: localize('Bit sul verbo · distanza ', 'Verb cost in bits · distance '),
  weight: localize('Peso', 'Weight'),
  weightValue: localize('Peso × valore', 'Weight × value'),
  weUseAMinimumDictionaryThe: localize(
    'Le due espressioni hanno lo stesso nome. Il primo numero indica il cane.',
    'The two phrases share a noun. The first number stands for the dog.',
  ),
  whiteDog: localize('Cane bianco', 'White dog'),
  whiteDogWithoutColour: localize('Cane bianco · senza colore', 'White dog · without colour'),
  window: localize('Finestra', 'Window'),
  withZeroDemandUnitWeightsAnd: localize(
    'Con richiesta zero, pesi unitari e chiavi uguali ai valori, il punteggio è la tangente iperbolica della chiave.',
    'With a zero query, unit weights and keys equal to the values, the score is the hyperbolic tangent of the key.',
  ),
  writing: localize('Scrittura', 'Writing'),
};
