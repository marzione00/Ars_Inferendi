import { localize } from './locale.js';

export const copy = {
  aSingleZeroStandsForThirty: localize(
    'Lo zero da solo rappresenta trenta giorni di sole. Il destinatario può ricostruire il mese intero risparmiando 29 bit.',
    'A single zero stands for thirty sunny days. The receiver can reconstruct the whole month while saving 29 bits.',
  ),
  thePrefix1SignalsThatThirty: localize(
    'Il prefisso 1 avvisa che seguono trenta cifre. La dodicesima indica pioggia. In questo mese spendiamo un bit in più.',
    'The prefix 1 signals that thirty digits follow. The twelfth indicates rain. We spend one extra bit this month.',
  ),
  rainOnDay12: localize(' pioggia al giorno 12', ' rain on day 12'),
  add: localize('Aggiungi', 'Add'),
  remove: localize('Togli la', 'Remove'),
  play: localize('Avvia', 'Play'),
  replay: localize('Rivedi', 'Replay'),
  noCommentsAnAdvanceOfA: localize(
    'Nessuna osservazione. Avanza di un giorno per estrarre il primo bollettino.',
    'The diary is empty. Advance one day to draw the first report.',
  ),
  total: localize('. Totale ', '. Total '),
  outOf: localize(' su ', ' out of '),
  rainyDays: localize('Giorni di pioggia ', 'Rainy days '),
  limitOf10000Days: localize('Limite di 10.000 giorni. ', 'Limit of 10,000 days. '),
  sunshine: localize('Sole', 'Sunshine'),
  rain: localize('Pioggia', 'Rain'),
  draw: localize('Estrazione ', 'Draw '),
  aDayGoesForwardToFilling: localize(
    'Avanza di un giorno per riempire il diario.',
    'Advance one day to start the diary.',
  ),
  reports: localize(' bollettini.', ' reports.'),
  theFirst: localize('i primi ', 'the first '),
  theFirstReport: localize('il primo bollettino.', 'the first report.'),
  copy: localize('Copia ', 'Copy '),
  rain2: localize(' · Pioggia ', ' · Rain '),
  day: localize('Giorno ', 'Day '),
  perDay: localize(' al giorno.', ' per day.'),
  byExchangingTheTwoOutcomesThe: localize(
    '% scambiando i due esiti. La sorpresa media è ',
    '% by exchanging the two outcomes. The mean surprise is ',
  ),
  theHorizontalAxisIndicatesTheProbability: localize(
    'L’asse orizzontale indica la probabilità di pioggia. La stessa altezza si ottiene al ',
    'The horizontal axis indicates the probability of rain. We reach the same height at ',
  ),
  atTheTopOfTheCurve: localize(
    'Alla sommità della curva entrambi gli esiti valgono un bit. Con due possibilità non si può avere più incertezza.',
    'At the top of the curve both outcomes are worth a bit. With two possibilities there can be no greater uncertainty.',
  ),
  theOnlyPossibleMessageIsCertain: localize(
    'L’unico messaggio possibile è certo. L’esito impossibile non compare nella media.',
    'The only possible message is certain. The impossible outcome does not appear in the average.',
  ),
  ofInformation: localize(' di informazione.', ' of information.'),
  addUpTheTwoProductsBefore: localize(
    'Somma i due prodotti. Prima di ricevere il bollettino ti aspetti in media ',
    'Add up the two products. Before receiving the report you expect on average ',
  ),
  multiplyAnySurprisesByTheLikelihood: localize(
    'Moltiplica ogni sorpresa per la probabilità di incontrarla. La barra mostra il peso dei due contributi.',
    'Multiply the surprise of each outcome by its probability. The bar shows the two contributions to the mean.',
  ),
  calculateTheSurpriseOfEachOutcome: localize(
    'Calcola la sorpresa di ciascun esito. Il logaritmo trasforma ogni probabilità in bit.',
    'Calculate the surprise of each outcome. The negative base-two logarithm gives the cost in bits.',
  ),
  startFromTheProbabilitiesOfThe: localize(
    'Parti dalle probabilità dei due esiti. La loro somma vale uno.',
    'The two outcome probabilities sum to one.',
  ),
  of4: localize(' di 4', ' of 4'),
  step: localize('Passo ', 'Step '),
  nextQuestionTheNumberIsGreater: localize(
    'Prossima domanda. Il numero è maggiore di ',
    'Is the drawer number greater than ',
  ),
  theKeyIsInDrawer: localize('La chiave è nel cassetto ', 'The key is in drawer '),
  code: localize('. Codice ', '. Code '),
  yes: localize('Sì', 'Yes'),
  numberGreaterThan: localize('Numero maggiore di ', 'Number greater than '),
  drawers: localize(' cassetti', ' drawers'),
  drawer: localize(' cassetto', ' drawer'),
  start: localize('Inizio', 'Start'),
  restart: localize('Ricomincia', 'Restart'),
  step2: localize('Passo', 'Step'),
  back: localize('Indietro', 'Back'),
  pause: localize('Pausa', 'Pause'),
  sunshineAppearsInAmberItFills: localize(
    'In ambra il sole. A Nereide-7 occupa metà dei posti, a Helion-9 ben 99. Il sole vale 1 bit a Nereide-7 e solo 0,0145 a Helion-9.',
    'Sunshine appears in amber. It fills half the squares at Nereide-7 and 99 at Helion-9. Sunshine carries 1 bit at Nereide-7 and just 0.0145 bits at Helion-9.',
  ),
  rainAppearsInBlueItFills: localize(
    'In azzurro la pioggia. A Nereide-7 occupa metà dei posti, a Helion-9 uno solo. La stessa notizia vale 1 bit a Nereide-7 e circa 6,644 a Helion-9. I quadrati rappresentano probabilità, non un calendario.',
    'Rain appears in blue. It fills half the squares at Nereide-7 and just one at Helion-9. The same report carries 1 bit at Nereide-7 and about 6.644 bits at Helion-9. The squares represent probabilities, without specifying the order of the days.',
  ),
  theSummationRepeatsTheCalculationFor: localize(
    'La sommatoria ripete il calcolo per ogni esito e somma i risultati. Qui ci sono due addendi, uno per la pioggia e uno per il sole nella stessa città.',
    'The sum includes one term for each outcome. Here we add the contributions from rain and sunshine in the same town.',
  ),
  hXIsEntropyBeforeReading: localize(
    'H(X) è l’entropia. Prima di leggere il bollettino è la media delle sorprese che potresti ricevere.',
    'H(X) denotes entropy, the expected surprise before the report arrives.',
  ),
  pXIsTheProbabilityOf: localize(
    'P(x) è la probabilità di x prima del messaggio. Nella media fa da peso. Un esito raro pesa poco.',
    'P(x) is the probability of x before the message. In the average it acts as a weight. A rare outcome weighs little.',
  ),
  theLogarithmOnBaseTwoCounts: localize(
    'Il logaritmo in base due conta i dimezzamenti. Il segno meno rende il risultato positivo o nullo.',
    'The base-two logarithm counts successive halvings. The minus sign makes the result positive or zero.',
  ),
  iXIsTheBitSurprise: localize(
    'I(x) è la sorpresa in bit del singolo esito x. Dimezzando la probabilità aggiungi un bit.',
    'I(x) is the surprise of outcome x in bits. Halving its probability adds one bit.',
  ),
  impossible: localize('Impossibile', 'Impossible'),
  r: localize('P', 'R'),
};
