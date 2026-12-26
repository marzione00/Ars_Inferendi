import { localize } from './locale.js';

export const copy = {
  theCostDependsOnHowThe: localize(
    '. Il costo dipende da come nasce la sequenza, anche quando le due righe si assomigliano.',
    '. The cost depends on how the sequence is generated, even when the two rows look alike.',
  ),
  withAlternationYouRead: localize('. Con l’alternanza leggi ', '. With alternation you read '),
  withIndependentTossesYouRead: localize(
    'Con i lanci indipendenti leggi ',
    'With independent tosses you read ',
  ),
  inTheFirstRow7Bits: localize(
    '. Nella prima riga mancano 7 bit. Nella seconda puoi già ricostruire tutti i giorni seguendo la regola.',
    '. In the first row 7 bits are missing. In the second you can already reconstruct every day.',
  ),
  sunshine: localize('sole', 'sunshine'),
  rain: localize('pioggia', 'rain'),
  onTheFirstDayWeHave: localize('Il primo giorno c’è ', 'On the first day we have '),
  revealOnlyTheFirstDay: localize('Conosci solo il primo giorno', 'Reveal only the first day'),
  revealAllDays: localize('Mostra tutti i giorni', 'Reveal all days'),
  lessOnAverageAnnaPays1: localize(
    ' in meno. In media Anna paga 1 bit al giorno e Bruno ',
    ' less. On average Anna pays 1 bit per day and Bruno ',
  ),
  spent: localize(' ha speso ', ' spent '),
  ofSunshine: localize(' di sole. ', ' of sunshine. '),
  days: localize(' giorni', ' days'),
  day: localize(' giorno', ' day'),
  oneRainyDayAnd: localize('Una pioggia e ', 'One rainy day and '),
  itRainsToday: localize('Oggi piove. ', 'It rains today. '),
  day2: localize('Giorno ', 'Day '),
  oneDay: localize('Un giorno', 'One day'),
  surpriseIs: localize('. La sorpresa vale ', '. Surprise is '),
  outOf128TheProbabilityIs: localize(
    ' su 128. La probabilità è ',
    ' out of 128. The probability is ',
  ),
  squares: localize(' caselle', ' squares'),
  remainingSquares: localize('Restano ', 'Remaining squares · '),
  oneSquareRemains: localize('Resta una casella', 'One square remains'),
  theOutcomeIsCertainYouHave: localize(
    'L’esito è certo. Non hai eliminato alcuna alternativa, quindi la sorpresa è zero.',
    'The outcome is certain. You have not eliminated any alternative, so the surprise is zero.',
  ),
  oneCentCoversAWholeBox: localize(
    'Un centesimo copre una casella intera e il 28% della successiva. La sorpresa è compresa fra 6 e 7 bit.',
    'One hundredth covers one full square and 28% of the next. The surprise is between 6 and 7 bits.',
  ),
  halve: localize('Dimezza', 'Halve'),
  goTo1128: localize('Vai a 1/128', 'Go to 1/128'),
  double: localize('Raddoppia', 'Double'),
  goTo164: localize('Vai a 1/64', 'Go to 1/64'),
  contextLog: localize('» | contesto) ≈ −log₂(', '” ∣ context) ≈ −log₂('),
  logQ: localize('−log₂ Q(«', '−log₂ Q(“'),
  itSpends: localize('» spende ', '” it spends '),
  whenItReads: localize('». Leggendo «', '”. When it reads “'),
  theModelAssignsTheHighestProbability: localize(
    '» il modello assegna la probabilità più alta a «',
    '” the model assigns the highest probability to “',
  ),
  after: localize('Dopo «', 'After “'),
  r: localize('P', 'R'),
};
