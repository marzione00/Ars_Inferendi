import { localize } from './locale.js';

export const copy = {
  days: localize(' giorni', ' days'),
  day: localize(' giorno', ' day'),
  yourDiary: localize('Il tuo diario · ', 'Your diary · '),
  gradient: localize(' · Gradiente ', ' · Gradient '),
  weight: localize(' Peso ', ' Weight '),
  nextRainPrediction: localize('Prossima stima di pioggia ', 'Next rain prediction '),
  reachedTheLimitOf200Updates: localize(
    'Limite di 200 correzioni raggiunto. La stima si sta avvicinando alla frequenza del diario.',
    'Reached the limit of 200 updates. The estimate is approaching the observed frequency.',
  ),
  theEstimateIsWithin0005: localize(
    'La stima è entro 0,005 punti percentuali dalla frequenza del diario.',
    'The estimate is within 0.005 percentage points of the diary frequency.',
  ),
  theProgramLearnsFromTheDiary: localize(
    '. Il programma impara dal diario.',
    '. The program learns from the diary.',
  ),
  climateProbability: localize(' · Probabilità secondo il clima ', ' · Climate probability '),
  rainyDaysInTheDiary: localize('Giorni di pioggia nel diario ', 'Rainy days in the diary '),
  theClimateCostWillRiseTo: localize(', sul clima salirà a ', ', the climate cost will rise to '),
  watchTheNextUpdateDiaryLoss: localize(
    'Attenzione alla prossima correzione. Sul diario il costo scenderà a ',
    'Watch the next update. Diary loss will fall to ',
  ),
  theProportionsInTheDiaryMatch: localize(
    'Il diario riproduce le proporzioni del clima. Le due medie coincidono.',
    'The proportions in the diary match the climate. Both averages agree.',
  ),
  diaryLossFallsWhileExpectedClimate: localize(
    ' Il costo sul diario scende, quello atteso sul clima sale.',
    ' Diary loss falls while expected climate cost rises.',
  ),
  climate: localize(' · Clima ', ' · Climate '),
  lastUpdateDiary: localize('Ultima correzione · Diario ', 'Last update · Diary '),
  of6: localize(' di 6', ' of 6'),
  stage: localize('Fase ', 'Stage '),
  play: localize('Avvia', 'Play'),
  replay: localize('Rivedi', 'Replay'),
  pressApplyToUseTheUpdate: localize(
    'Premi «Applica» per registrare la modifica.',
    'Press “Apply” to use the update.',
  ),
  theExpectedCostUnderTheTrue: localize(
    'Il costo atteso sul clima sale, anche se il costo sul diario scende.',
    'The expected cost under the true climate rises even though the diary loss falls.',
  ),
  from: localize(' da ', ' from '),
  theGradientMeasuresTheSlopeOf: localize(
    'Il gradiente misura la pendenza del costo sul diario. Sottraendolo dal peso, la stima ',
    'The gradient measures the slope of the diary loss. Subtract it from the weight and the estimate ',
  ),
  theSimulationHasStoppedTheFormula: localize(
    'La simulazione si è fermata. La formula mostra quale sarebbe il prossimo aggiornamento. Puoi annullare una correzione o cambiare la stima iniziale.',
    'The simulation has stopped. The formula shows the next update. Undo a step or change the initial estimate.',
  ),
  theEstimateMatchesTheObservedFrequency: localize(
    'La stima coincide con la frequenza osservata. Il gradiente è nullo e il peso resta fermo.',
    'The estimate matches the observed frequency. The gradient is zero and the weight stays fixed.',
  ),
  howWillTheNextPredictionChange: localize(
    'Come cambia la prossima previsione?',
    'How will the next prediction change?',
  ),
  value00001Bit: localize(' < 0,0001 bit', ' < 0.0001 bits'),
  subtractTheClimateEntropyToSee: localize(
    '. Sottrai l’entropia del clima per vedere il costo della previsione imperfetta.',
    '. Subtract the climate entropy to see the cost of an imperfect prediction.',
  ),
  perDayInTheActualClimate: localize(
    ' al giorno. Sul clima reale ci aspettiamo ',
    ' per day. In the actual climate we expect ',
  ),
  onTheDiaryTheModelSpends: localize(
    'Sul diario il modello spende ',
    'On the diary the model spends ',
  ),
  whichAverageAreYouMeasuring: localize(
    'Quale media stai misurando?',
    'Which average are you measuring?',
  ),
  theLossIsTheSurpriseCalculated: localize(
    'La perdita è la sorpresa calcolata con la previsione del modello. Se il programma avesse assegnato a questo esito metà della probabilità, pagherebbe un bit in più.',
    'The loss is the surprise calculated with the model prediction. If the program had assigned half the probability to this outcome, it would pay an extra bit.',
  ),
  whatDoesThisPageCost: localize('Quanto costa questa pagina?', 'What does this page cost?'),
  beforeSeeingIt: localize('» prima di conoscerlo.', '” before seeing it.'),
  theModelMakesTheSameForecast: localize(
    'Il modello usa la stessa previsione q per ogni pagina. Per valutare la pagina scelta, leggi la probabilità che aveva dato all’esito «',
    'The model makes the same forecast q for every page. To score this page, read the probability it gave to “',
  ),
  whatProbabilityDidTheModelAssign: localize(
    'Che probabilità aveva assegnato?',
    'What probability did the model assign?',
  ),
  hereItDiffersFromTheClimate: localize(
    ' Qui differisce dalla probabilità del clima (',
    ' Here it differs from the climate probability (',
  ),
  hereItMatchesTheClimateProbability: localize(
    ' Qui coincide con la probabilità del clima.',
    ' Here it matches the climate probability.',
  ),
  ofSunshineTheFrequencyRIs: localize(
    ' di sole. La frequenza r è la quota di giorni piovosi.',
    ' of sunshine. The frequency r is the fraction of rainy days.',
  ),
  ofRainAnd: localize(' di pioggia e ', ' of rain and '),
  oneDay: localize('un giorno', 'one day'),
  inTheDiaryYouCount: localize('Nel diario conti ', 'In the diary you count '),
  countObservations: localize('Conta le osservazioni', 'Count observations'),
  pSun: localize('   ·   P(sole) = ', '   ·   P(sun) = '),
  pRain: localize('P(pioggia) = ', 'P(rain) = '),
  youCanSeeTheTownS: localize(
    '». Conosci il clima della città perché stai osservando la simulazione. La macchina riceve soltanto i bollettini.',
    '”. You can see the town’s climate because you are observing the simulation. The machine only sees the reports.',
  ),
  openTheDiaryYouRead: localize(
    'Apri una pagina del diario. Leggi «',
    'Open the diary. You read “',
  ),
  whereDoesTheReportComeFrom: localize(
    'Da dove arriva il bollettino?',
    'Where does the report come from?',
  ),
  increases: localize('aumenta', 'increases'),
  decreases: localize('diminuisce', 'decreases'),
  sunshine: localize('sole', 'sunshine'),
  rain: localize('pioggia', 'rain'),
  value00001Bit2: localize('< 0,0001 bit', '< 0.0001 bits'),
  to: localize(' a ', ' to '),
};
