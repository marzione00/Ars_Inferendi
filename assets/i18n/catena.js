import { localize } from './locale.js';

export const copy = {
  mark: localize(',', '.'),
  dry: localize('Asciutto', 'Dry'),
  rain: localize('Pioggia', 'Rain'),
  dryShort: localize('A', 'D'),
  rainShort: localize('P', 'R'),
  day: localize('Giorno ', 'Day '),
  probabilityOfRain: localize('Probabilità di pioggia', 'Probability of rain'),
  thatEvening: localize('Quella sera', 'That evening'),
  wholeTapeShort: localize('Nastro intero', 'Whole tape'),

  avantiTitle: localize('Una credenza che avanza', 'A belief that moves on'),
  avantiControl: localize('Nastro del relè', 'Tape of the relay'),
  avantiIntro: localize(
    'Ogni giorno il relè scatta oppure tace. Il tempo non si vede. La probabilità di pioggia passa da un giorno al successivo e si corregge con il nuovo segno.',
    'Every day the relay trips or stays silent. The weather is not seen. The probability of rain passes from one day to the next and is corrected by the new mark.',
  ),
  avantiQuestion: localize(
    'Che cosa si sa del tempo la sera di ogni giorno?',
    'What is known of the weather on the evening of each day?',
  ),
  avantiInstructions: localize(
    'Segui i dieci giorni, poi scegli il nastro con gli scatti distanti fra loro.',
    'Follow the ten days, then choose the tape with signals far apart.',
  ),
  avantiMath: localize(
    'Prima del primo segno la probabilità di pioggia è 1/4. Dopo un giorno asciutto piove una volta su dieci, dopo uno di pioggia sette su dieci. Il relè scatta nel 30% dei giorni di pioggia e nel 10% di quelli asciutti.',
    'Before the first mark the probability of rain is 1/4. After a dry day it rains one time in ten, after a day of rain seven in ten. The relay trips on 30% of days of rain and on 10% of dry ones.',
  ),
  avantiPrompt: localize(
    'Questa sera la probabilità di pioggia è 0,3. Quanto varrà domani, prima di leggere il relè?',
    'This evening the probability of rain is 0.3. What will it be tomorrow, before the relay is read?',
  ),
  avantiExplanation: localize(
    'Si pesano i due passaggi, 0,3 · 0,7 + 0,7 · 0,1 = 0,28. Uno scatto la porterebbe poi a 0,538.',
    'Weighting the two possible transitions gives 0.3 · 0.7 + 0.7 · 0.1 = 0.28. A signal would then bring it to 0.538.',
  ),
  signal: localize(' · scatto', ' · signal'),
  silence: localize(' · silenzio', ' · silence'),
  signalBody: localize(
    'Il relè è scattato. Con la pioggia accade tre volte più spesso che all’asciutto, e la probabilità sale.',
    'The relay has tripped. With rain this happens three times as often as in the dry, and the probability rises.',
  ),
  silenceBody: localize(
    'Il relè tace. Il silenzio pesa poco, e la probabilità scende adagio.',
    'The relay is silent. Silence weighs little, and the probability goes down slowly.',
  ),
  before: localize('Attesa', 'Expected'),
  afterReading: localize('Dopo la lettura', 'After reading'),
  costOfReading: localize('Costo della lettura ', 'Cost of the reading '),
  wholeTape: localize('Il nastro intero', 'The whole tape'),
  wholeTapeBody: localize(
    'Dopo ogni segno resta un solo numero. Basta quello per prevedere il giorno seguente.',
    'After every mark a single number is left. It is enough to predict the following day.',
  ),
  tapeCosts: localize('Il nastro costa ', 'The tape costs '),
  againstAlone: localize(' bit, a giorni indipendenti ', ' bits, with independent days '),

  indietroTitle: localize('Il futuro corregge il passato', 'The future corrects the past'),
  indietroControl: localize('Giorno da ricostruire', 'Day to reconstruct'),
  indietroIntro: localize(
    'Il nastro è 0010111000. Ciò che accadde dopo un certo giorno dice ancora qualcosa di quel giorno.',
    'The tape is 0010111000. What happened after a given day still says something about that day.',
  ),
  indietroQuestion: localize(
    'Pioveva il quarto giorno, quando il relè tacque?',
    'Was it raining on the fourth day, when the relay was silent?',
  ),
  indietroInstructions: localize(
    'Confronta il giorno 4 con il giorno 10. Leggi il fattore che viene dal futuro.',
    'Compare day 4 with day 10. Read the factor that comes from the future.',
  ),
  indietroMath: localize(
    'Il fattore bₜ(s) è proporzionale alla probabilità dei segni successivi, se quel giorno lo stato era s.',
    'The factor bₜ(s) is proportional to the probability of the later marks, if the state on that day was s.',
  ),
  indietroPrompt: localize(
    'Di quanto il nastro intero corregge la probabilità dell’ultimo giorno?',
    'By how much does the whole tape correct the probability of the last day?',
  ),
  indietroAnswers: localize(
    ['La raddoppia', 'La porta a 1/4', 'Non la corregge'],
    ['It doubles it', 'It brings it to 1/4', 'It does not correct it'],
  ),
  indietroExplanation: localize(
    'Dopo l’ultimo giorno non vi sono altri segni. Il fattore vale uno per entrambi gli stati.',
    'After the last day there are no further marks. The factor is one for both states.',
  ),
  untilThatEvening: localize('Fino a quella sera', 'Up to that evening'),
  untilThatEveningBody: localize(
    'La probabilità in avanti usa i segni fino al giorno scelto, segnato in basso.',
    'The forward probability uses the marks up to the chosen day, marked below.',
  ),
  rainOnDay: localize('Pioggia nel giorno ', 'Rain on day '),
  whatCameLater: localize('Quel che venne dopo', 'What came later'),
  whatCameLaterBody: localize(
    'Il peso del futuro in bit è il logaritmo in base due del rapporto fra il fattore della pioggia e quello dell’asciutto.',
    'The weight of the future in bits is the base-two logarithm of the ratio of the rain factor to the dry factor.',
  ),
  factorFromFuture: localize('Fattore che viene dal futuro', 'Factor from the future'),
  futureWeighs: localize('Il futuro pesa ', 'The future weighs '),
  joinTheTwo: localize('Unisci i due conti', 'Join the two counts'),
  joinTheTwoBody: localize(
    'Moltiplica i due fattori per ciascuno stato. Dividendo il prodotto della pioggia per la somma dei due prodotti si usano tutti e dieci i segni.',
    'Multiply the two factors for each state. Dividing the product for rain by the sum of both products takes all ten marks into account.',
  ),
  allTheDays: localize('Tutti i giorni', 'All the days'),
  allTheDaysBody: localize(
    'Le due linee si ricongiungono all’ultimo giorno, dove non resta futuro.',
    'The two lines meet again on the last day, where no future is left.',
  ),

  camminoTitle: localize('La storia più probabile', 'The most probable story'),
  camminoControl: localize('Nastro del relè', 'Tape of the relay'),
  camminoIntro: localize(
    'Una storia è una successione completa di dieci giorni. Se ne cerca la meno sorprendente fra 1.024.',
    'Each history covers all ten days. We want the least surprising of the 1,024 histories.',
  ),
  camminoQuestion: localize(
    'La storia migliore è fatta dei giorni migliori?',
    'Is the best story made of the best days?',
  ),
  camminoInstructions: localize(
    'Confronta il primo nastro con l’ultimo. Leggi quanto costano le due storie.',
    'Compare the first tape with the last. Read how much the two stories cost.',
  ),
  camminoMath: localize(
    'Lo stato iniziale, ogni passaggio e ogni segno hanno un costo in bit. Per ciascun giorno e ciascuno stato si conserva soltanto l’arrivo che costa meno.',
    'The initial state, each transition and each mark have a cost in bits. For each day and each state only the cheapest arrival is kept.',
  ),
  camminoPrompt: localize(
    'Quante storie bisogna conservare a ogni giorno, con due stati?',
    'How many stories must be kept on each day, with two states?',
  ),
  camminoAnswers: localize(
    ['Due', 'Quante sono i giorni', 'Tutte'],
    ['Two', 'As many as the days', 'All of them'],
  ),
  camminoExplanation: localize(
    'Se due storie arrivano allo stesso stato nello stesso giorno, ogni possibile seguito costa altrettanto per entrambe. Quella più cara si può abbandonare.',
    'If two stories reach the same state on the same day, any given continuation costs the same for both. The dearer one can be dropped.',
  ),
  costOfEachEnd: localize('Un costo per ogni arrivo', 'A cost for each arrival'),
  costOfEachEndBody: localize(
    'Le due linee danno il costo della migliore storia che quel giorno termina all’asciutto o sotto la pioggia.',
    'The two lines give the cost of the best story that ends that day in the dry or in the rain.',
  ),
  endsDry: localize('Finisce asciutto', 'Ends dry'),
  endsInRain: localize('Finisce in pioggia', 'Ends in rain'),
  lowestCost: localize('Costo minimo in bit', 'Lowest cost in bits'),
  walkBack: localize('Ripercorri le provenienze', 'Walk back along the origins'),
  walkBackBody: localize(
    'Si parte dall’arrivo meno caro e si risale di giorno in giorno. A sta per asciutto, P per pioggia.',
    'One starts from the cheapest arrival and goes back day by day. D stands for dry, R for rain.',
  ),
  pathCosts: localize('Questa storia costa ', 'This story costs '),
  chooseDayByDay: localize('Scegli giorno per giorno', 'Choose day by day'),
  chooseDayByDayBody: localize(
    'Per ogni giorno si prende lo stato più probabile secondo il nastro intero. I dieci giorni sono stati scelti ciascuno per conto proprio.',
    'For each day the state most probable according to the whole tape is taken. The ten days have each been chosen on their own.',
  ),
  compareTheStories: localize('Confronta le due storie', 'Compare the two stories'),
  compareTheStoriesBody: localize(
    'In alto la storia più probabile, in basso i giorni più probabili. Rispondono a due domande diverse.',
    'Above, the most probable story; below, the most probable days. They answer two different questions.',
  ),
  daysApart: localize('Giorni diversi ', 'Days that differ '),
  shareOfPath: localize('probabilità della storia migliore ', 'probability of the best story '),

  regimiTitle: localize('Regolare senza vedere', 'Tuning without seeing'),
  regimiControl: localize('Giri di regolazione', 'Rounds of tuning'),
  regimiIntro: localize(
    'Le cento portate del Nilo provengono, per ipotesi, da due livelli. Nessuno ha scritto quale fosse in vigore in ciascun anno.',
    'The hundred flows of the Nile come, by hypothesis, from two levels. No one wrote down which was in force in each year.',
  ),
  regimiQuestion: localize(
    'Si possono trovare insieme i livelli e gli anni in cui valsero?',
    'Can the levels be found together with the years in which they held?',
  ),
  regimiInstructions: localize(
    'Parti da 0 e avanza di un giro alla volta. Osserva il conto dell’ultimo passo.',
    'Start from 0 and go forward one round at a time. Watch the count in the last step.',
  ),
  regimiMath: localize(
    'Si parte dai livelli 1.000 e 700. Ogni giro pesa gli anni con le probabilità in avanti e a ritroso, poi rifà le medie. Il denominatore conta in media i passaggi che partono da i.',
    'The levels start at 1,000 and 700. Each round weights the years using the forward and backward probabilities, then recalculates the means. The denominator is the expected number of transitions out of i.',
  ),
  regimiPrompt: localize(
    'Che cosa accade al costo del registro da un giro al successivo?',
    'What happens to the cost of the register from one round to the next?',
  ),
  regimiAnswers: localize(
    ['Può salire', 'Non sale mai', 'Si dimezza'],
    ['It may rise', 'It never rises', 'It halves'],
  ),
  regimiExplanation: localize(
    'Ogni giro migliora la descrizione o la lascia uguale. Può però arrestarsi in un punto che non è il migliore di tutti.',
    'Each round improves the description or leaves it as it is. It may however stop at a point that is not the best of all.',
  ),
  twoLevels: localize('I due livelli', 'The two levels'),
  twoLevelsBody: localize(
    'La linea spezzata mostra le portate annue. Le due orizzontali sono i livelli stimati fino a questo giro.',
    'The broken line shows the yearly flows. The two horizontal ones are the levels estimated up to this round.',
  ),
  flow: localize('Portata', 'Flow'),
  high: localize('Livello alto', 'High level'),
  low: localize('Livello basso', 'Low level'),
  nileTitle: localize('Nilo ad Assuan, 10⁸ m³ l’anno', 'Nile at Aswan, 10⁸ m³ a year'),
  assignTheYears: localize('Attribuisci gli anni', 'Assign the years'),
  assignTheYearsBody: localize(
    'Ogni anno appartiene al livello alto con una certa probabilità, calcolata sul secolo intero.',
    'Each year belongs to the high level with a certain probability, calculated over the whole century.',
  ),
  probabilityOfHigh: localize('Probabilità del livello alto', 'Probability of the high level'),
  countTheMoves: localize('Conta i passaggi', 'Count the changes'),
  countTheMovesBody: localize(
    'I passaggi si contano a frazioni, secondo la loro probabilità. La probabilità di tornare al livello alto scende quasi a zero.',
    'The changes are counted in fractions, according to their probability. The probability of returning to the high level falls almost to zero.',
  ),
  highToLow: localize('Alto → basso', 'High → low'),
  lowToHigh: localize('Basso → alto', 'Low → high'),
  probabilityOfMove: localize('Probabilità in un anno', 'Probability in a year'),
  typicalSpread: localize('Ampiezza attorno ai livelli ', 'Spread about the levels '),
  payTheBill: localize('Fai il conto', 'Do the count'),
  payTheBillBody: localize(
    'Il costo delle cento portate scende a ogni giro, prima in fretta e poi sempre più lentamente.',
    'The cost of the hundred flows falls at every round, quickly at first and then hardly at all.',
  ),
  costOfRegister: localize('Costo del registro', 'Cost of the register'),
  bitsForCentury: localize('Bit per cento portate', 'Bits for a hundred flows'),
  after: localize('Giri ', 'Rounds '),
};
