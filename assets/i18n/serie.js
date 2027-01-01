import { localize } from './locale.js';

export const copy = {
  mark: localize(',', '.'),
  level: localize('Livello', 'Level'),
  correlation: localize('Correlazione', 'Correlation'),
  informationInBits: localize('Informazione in bit', 'Information in bits'),
  deviationInCentimetres: localize(
    'Scarto dal segno, in centimetri',
    'Deviation from the mark, in cm',
  ),
  dayOne: localize('Giorno 1', 'Day 1'),
  dayTwo: localize('Giorno 2', 'Day 2'),
  dayThirtyOne: localize('Giorno 31', 'Day 31'),
  dayForty: localize('Giorno 40', 'Day 40'),
  dayHundred: localize('Giorno 100', 'Day 100'),

  ieriTitle: localize('Il peso di ieri', 'The weight of yesterday'),
  ieriControl: localize('Parte dello scarto che resta', 'Share of the deviation that is left'),
  ieriIntro: localize(
    'Ogni notte la valvola corregge una parte dello scarto della cisterna. I prelievi del giorno ne aggiungono uno nuovo, di scarto tipico un centimetro.',
    'Every night the valve corrects part of the deviation of the cistern. The day’s withdrawals add a new deviation with a standard deviation of one centimetre.',
  ),
  ieriQuestion: localize(
    'Quanto dice la lettura di ieri di quella di oggi?',
    'How much does yesterday’s reading say about today’s?',
  ),
  ieriInstructions: localize(
    'Porta la parte che resta dal 60% allo 0%, poi al 90%.',
    'Bring the share that is left from 60% to 0%, then to 90%.',
  ),
  ieriMath: localize(
    'Gli scarti eₜ dovuti ai prelievi sono indipendenti e gaussiani, con media zero e varianza 1. Il disegno usa sempre gli stessi quaranta scarti arrotondati, i conti si riferiscono al modello a regime.',
    'The disturbances eₜ due to withdrawals are independent and Gaussian with mean zero and variance 1. The plot uses the same forty rounded disturbances each time. The calculations refer to the stationary model.',
  ),
  ieriPrompt: localize(
    'Con φ = 0,6, se si conosce già lo scarto di ieri, quanti bit aggiunge quello dell’altro ieri?',
    'With φ = 0.6, if yesterday’s deviation is already known, how many bits does that of the day before add?',
  ),
  ieriAnswers: localize(['0,322', '0,100', 'Nessuno'], ['0.322', '0.100', 'None']),
  ieriExplanation: localize(
    'La correlazione a due giorni è 0,36, ma passa tutta per ieri. Noto il livello di ieri, resta incerto soltanto lo scarto dovuto ai prelievi di oggi.',
    'The correlation at two days is 0.36, but all of it passes through yesterday. Given yesterday’s level, only the effect of today’s withdrawals is uncertain.',
  ),
  fortyMornings: localize('Quaranta mattine', 'Forty mornings'),
  fortyMorningsBody: localize(
    'Con una parte piccola il livello oscilla attorno al segno. Con una grande se ne allontana a lungo e torna adagio.',
    'With a small share the level swings about the mark. With a large one it strays for long and comes back slowly.',
  ),
  kept: localize('Quota che resta ogni notte ', 'Left every night '),
  compareTwoMornings: localize('Confronta due mattine', 'Compare two mornings'),
  compareTwoMorningsBody: localize(
    'A regime la correlazione con ieri è la parte che resta. Ogni giorno in più la moltiplica per lo stesso numero.',
    'In the stationary model the correlation with yesterday is the share that is left. Every further day multiplies it by the same number.',
  ),
  lag: localize(
    ['Ieri', '2 giorni fa', '3 giorni fa', '4 giorni fa'],
    ['Yesterday', '2 days ago', '3 days ago', '4 days ago'],
  ),
  correlationWithToday: localize('Correlazione con oggi', 'Correlation with today'),
  measureTheSpread: localize('Misura l’ampiezza', 'Measure the spread'),
  measureTheSpreadBody: localize(
    'Lo scarto giornaliero dovuto ai prelievi ha varianza 1. Se la valvola ne conserva una parte, la varianza del livello è maggiore.',
    'The daily disturbance due to withdrawals has variance 1. If the valve retains part of each disturbance, the variance of the level is greater.',
  ),
  withdrawals: localize('Scarti eₜ', 'Disturbances eₜ'),
  varianceTitle: localize('Varianza in centimetri quadrati', 'Variance in square centimetres'),
  countTheBits: localize('Conta i bit', 'Count the bits'),
  countTheBitsBody: localize(
    'Quanto più è lontana la lettura, tanto meno si risparmia. Se ogni notte lo scarto si annulla, il risparmio è nullo.',
    'The older the reading, the less it saves. If the deviation is fully corrected each night, there is no saving.',
  ),
  after: localize(
    ['1 giorno', '2 giorni', '3 giorni', '4 giorni'],
    ['1 day', '2 days', '3 days', '4 days'],
  ),

  estraneeTitle: localize('Due cisterne estranee', 'Two unrelated cisterns'),
  estraneeControl: localize('Coppia di cisterne', 'Pair of cisterns'),
  estraneeIntro: localize(
    'Le valvole di due cisterne lontane sono bloccate. Ogni giorno ciascuna sale o scende di un centimetro, a caso.',
    'The valves of two distant cisterns are stuck. Every day each goes up or down by one centimetre, at random.',
  ),
  estraneeQuestion: localize(
    'Due livelli che si somigliano hanno una causa in comune?',
    'Do two levels that look alike have a common cause?',
  ),
  estraneeInstructions: localize(
    'Scorri le dodici coppie e confronta le due correlazioni.',
    'Go through the twelve pairs and compare the two correlations.',
  ),
  estraneeMath: localize(
    'Cento passi di +1 o −1 per ciascuna cisterna, estratti con monete indipendenti.',
    'A hundred steps of +1 or −1 for each cistern, drawn with independent coins.',
  ),
  estraneePrompt: localize(
    'Su 10.000 coppie indipendenti, quante mostrano fra i livelli una correlazione oltre 0,5, in un senso o nell’altro?',
    'Out of 10,000 independent pairs, how many show between the levels a correlation beyond 0.5, one way or the other?',
  ),
  estraneeAnswers: localize(
    ['Circa 5 su cento', 'Circa 40 su cento', 'Circa 95 su cento'],
    ['About 5 in a hundred', 'About 40 in a hundred', 'About 95 in a hundred'],
  ),
  estraneeExplanation: localize(
    'Senza una valvola che lo richiami al segno, il livello può restare a lungo dalla stessa parte. Due livelli così finiscono spesso per salire insieme o per opporsi, senza alcun legame.',
    'Without a valve to bring it back, the level may stay on one side of the mark for a long time. Two such levels often end up rising together or in opposition, with no link at all.',
  ),
  helion: 'Helion-9',
  vesper: 'Vesper-3',
  twoLevels: localize('Leggi i due livelli', 'Read the two levels'),
  twoLevelsBody: localize(
    'Le due linee sono indipendenti. Ciascuna conserva per sempre ogni passo compiuto.',
    'The two lines are independent. Each keeps for ever every step it has taken.',
  ),
  apparent: localize('Correlazione dei livelli ', 'Correlation of the levels '),
  takeDifferences: localize('Sottrai il giorno prima', 'Subtract the day before'),
  takeDifferencesBody: localize(
    'Le variazioni giornaliere non ricordano nulla. Si mostrano le prime trenta.',
    'The daily changes remember nothing. The first thirty are shown.',
  ),
  dailyChanges: localize('Variazioni giornaliere', 'Daily changes'),
  real: localize('Correlazione delle variazioni ', 'Correlation of the changes '),
  compareTheCorrelations: localize('Confronta le correlazioni', 'Compare the correlations'),
  compareTheCorrelationsBody: localize(
    'La prima può essere forte per caso. La seconda, su novantanove variazioni, è di solito vicina a zero.',
    'The first may be strong by chance. The second, over ninety-nine changes, is usually close to zero.',
  ),
  levels: localize('Livelli', 'Levels'),
  changes: localize('Variazioni', 'Changes'),
  manyPairs: localize(
    '|r| > 0,5 · livelli 40%, variazioni 0%',
    '|r| > 0.5 · levels 40%, changes 0%',
  ),

  frazioneTitle: localize('Una differenza a metà', 'Half a difference'),
  frazioneControl: localize('Ordine d della differenza', 'Order d of the difference'),
  frazioneIntro: localize(
    'Fra non sottrarre nulla e sottrarre per intero la lettura di ieri vi sono le differenze di ordine frazionario.',
    'Between subtracting nothing and subtracting yesterday’s entire reading lie differences of fractional order.',
  ),
  frazioneQuestion: localize(
    'Quanto resta, dopo cento passi, di una misura?',
    'After a hundred steps, how much of a measurement is left?',
  ),
  frazioneInstructions: localize(
    'Porta d da 0,4 a 0,2 e poi a 0,45. Osserva l’ultimo passo.',
    'Bring d from 0.4 to 0.2 and then to 0.45. Watch the last step.',
  ),
  frazioneMath: localize(
    'La serie è confrontata con una valvola che abbia la stessa correlazione a un passo.',
    'The series is compared with a valve that has the same correlation at one step.',
  ),
  frazionePrompt: localize(
    'Con d = 0,4, quanto vale la correlazione a cento passi?',
    'With d = 0.4, what is the correlation at a hundred steps?',
  ),
  frazioneAnswers: localize(
    ['Circa 0,27', 'Circa 0,03', 'Zero'],
    ['About 0.27', 'About 0.03', 'Zero'],
  ),
  frazioneExplanation: localize(
    'La correlazione scende come una potenza della distanza, k elevato a 2d − 1. Con una valvola che avesse la stessa correlazione a un passo, dopo cento passi ne resterebbe meno di un miliardesimo.',
    'The correlation falls as a power of the distance, k raised to 2d − 1. With a valve giving the same correlation at one step, less than a billionth of it would remain after a hundred steps.',
  ),
  weighThePast: localize('Pesa il passato', 'Weigh the past'),
  weighThePastBody: localize(
    'La differenza del primo ordine sottrae la lettura di ieri e si ferma. Quella frazionaria ne toglie una parte e continua all’indietro, con pesi sempre più piccoli.',
    'A first difference subtracts yesterday’s reading and stops. A fractional one takes away a part and goes on backwards, with ever smaller weights.',
  ),
  weightsOfDifference: localize('Pesi della differenza', 'Weights of the difference'),
  followTheEcho: localize('Segui la correlazione', 'Follow the correlation'),
  followTheEchoBody: localize(
    'Le due curve partono dallo stesso punto. Quella della valvola si spegne, l’altra resta visibile.',
    'The two curves start from the same point. That of the valve dies out, the other stays visible.',
  ),
  fractionalShort: localize('Frazionaria', 'Fractional'),
  valveShort: localize('Valvola', 'Valve'),
  correlationByLag: localize('Correlazione secondo la distanza', 'Correlation by distance'),
  lagOne: localize('1 passo', '1 step'),
  lagForty: localize('40 passi', '40 steps'),
  lookFarBack: localize('Guarda più lontano', 'Look further back'),
  lookFarBackBody: localize(
    'Moltiplicando per dieci la distanza la correlazione si riduce ogni volta di un fattore quasi uguale.',
    'Each time the distance is multiplied by ten the correlation shrinks by almost the same factor.',
  ),
  lagName: localize('Passi ', 'Steps '),
  valveWouldLeave: localize('valvola ', 'valve '),
  weighTheMean: localize('Pesa la media', 'Weigh the mean'),
  weighTheMeanBody: localize(
    'Valori così legati ripetono in parte la stessa notizia. Per ottenere una media altrettanto precisa bastano meno di cento valori indipendenti con la stessa varianza.',
    'Values so closely bound repeat in part the same news. Fewer than a hundred independent values with the same variance suffice for an equally precise mean.',
  ),
  collected: localize('Raccolti', 'Collected'),
  equivalent: localize('Equivalenti', 'Equivalent'),
  valuesInAMean: localize('Valori in una media', 'Values in a mean'),
  hundredAreWorth: localize('Cento valori ne valgono ', 'A hundred values are worth '),

  orizzonteTitle: localize('Fin dove si vede', 'How far one can see'),
  orizzonteControl: localize('Giorni di anticipo', 'Days ahead'),
  orizzonteIntro: localize(
    'Oggi la cisterna si trova quattro centimetri sopra il segno. Si prevede il livello dei giorni seguenti.',
    'Today the cistern stands four centimetres above the mark. The level of the following days is to be predicted.',
  ),
  orizzonteQuestion: localize(
    'Quanto conta la lettura di oggi dopo dodici giorni?',
    'How much does today’s reading tell us twelve days ahead?',
  ),
  orizzonteInstructions: localize(
    'Passa da 1 a 3 giorni, poi a 12. Confronta i due errori.',
    'Go from 1 day to 3, then to 12. Compare the two errors.',
  ),
  orizzonteMath: localize(
    'La valvola funzionante lascia il 60% dello scarto, quella bloccata lo lascia tutto. La fascia comprende due errori tipici per parte.',
    'The working valve leaves 60% of the deviation, the stuck one leaves all of it. The band covers two typical errors on each side.',
  ),
  orizzontePrompt: localize(
    'Con la valvola bloccata, quanto cresce l’errore tipico passando da un giorno a nove?',
    'With the valve stuck, how much does the typical error grow from one day to nine?',
  ),
  orizzonteAnswers: localize(
    ['Di nove volte', 'Di tre volte', 'Non cresce'],
    ['Nine times', 'Three times', 'It does not grow'],
  ),
  orizzonteExplanation: localize(
    'Le varianze di passi indipendenti si sommano. Dopo nove giorni la varianza è 9 e l’errore tipico 3.',
    'The variances of independent steps add up. After nine days the variance is 9 and the typical error 3.',
  ),
  working: localize('Funzionante', 'Working'),
  blocked: localize('Bloccata', 'Stuck'),
  expectedLevel: localize('Prevedi il livello', 'Predict the level'),
  expectedLevelBody: localize(
    'La valvola riporta la previsione verso il segno. Se è bloccata, il valore più ragionevole resta quello di oggi.',
    'The valve brings the prediction back to the mark. If it is stuck, the most reasonable value is still today’s.',
  ),
  levelAfter: localize('Livello previsto, giorno ', 'Predicted level, day '),
  expectedError: localize('Prevedi l’errore', 'Predict the error'),
  expectedErrorBody: localize(
    'Con la valvola funzionante l’errore tipico tende a 1,25 centimetri. Con quella bloccata cresce come la radice dei giorni.',
    'With the working valve the typical error approaches 1.25 centimetres. With the stuck one it grows as the square root of the days.',
  ),
  typicalError: localize('Errore tipico in centimetri', 'Typical error in centimetres'),
  workingFan: localize('La valvola funziona', 'The valve works'),
  workingFanBody: localize(
    'In pochi giorni la previsione si avvicina al segno e la fascia smette quasi di allargarsi.',
    'Within a few days the prediction is close to the mark and the band hardly widens any further.',
  ),
  twelveDays: localize('Dodici giorni, in centimetri', 'Twelve days, in centimetres'),
  now: localize('Oggi', 'Today'),
  afterTwelve: localize('12 giorni', '12 days'),
  blockedFan: localize('La valvola è bloccata', 'The valve is stuck'),
  blockedFanBody: localize(
    'La previsione non cambia e la fascia si allarga senza fermarsi.',
    'The prediction does not change and the band widens without end.',
  ),
  stillWorth: localize(
    'Valvola funzionante, la lettura vale ',
    'Working valve, the reading is worth ',
  ),
};
