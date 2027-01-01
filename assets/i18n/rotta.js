import { localize } from './locale.js';

export const copy = {
  mark: localize(',', '.'),
  forecast: localize('Previsione', 'Prediction'),
  reading: localize('Lettura', 'Reading'),
  readings: localize('Letture', 'Readings'),
  estimate: localize('Stima', 'Estimate'),
  minute: localize('Minuto ', 'Minute '),

  fusioneTitle: localize('Due valori discordi', 'Two values at odds'),
  fusioneControl: localize('Errore della lettura', 'Error of the reading'),
  fusioneIntro: localize(
    'La tabella di volo colloca la navetta a 100 km da Mneme, con 2 km di incertezza. La misura dice 103.',
    'The flight table places the shuttle 100 km from Mneme, with an uncertainty of 2 km. The measurement says 103.',
  ),
  fusioneQuestion: localize(
    'Dove si trova la navetta, se i due valori non concordano?',
    'Where is the shuttle, if the two values disagree?',
  ),
  fusioneInstructions: localize(
    'Porta l’errore da 1 a 2 km, poi a 4. Osserva dove cade la terza curva.',
    'Bring the error from 1 to 2 km, then to 4. Watch where the third curve falls.',
  ),
  fusioneMath: localize(
    'Supponiamo che gli errori siano indipendenti e gaussiani, con media nulla. P e R sono le varianze degli errori della previsione e della lettura.',
    'Assume independent Gaussian errors with mean zero. P and R are the variances of the prediction and measurement errors.',
  ),
  fusionePrompt: localize(
    'Previsione e lettura hanno entrambe 2 km di incertezza. Quanta ne ha la stima?',
    'Prediction and reading both have an uncertainty of 2 km. How much has the estimate?',
  ),
  fusioneExplanation: localize(
    'La varianza passa da 4 a 2, e la sua radice è 1,414 km. Due testimoni ugualmente incerti valgono mezzo bit in più di uno.',
    'The variance goes from 4 to 2, and its root is 1.414 km. Two equally uncertain witnesses are worth half a bit more than one.',
  ),
  twoClaims: localize('Le due versioni', 'The two versions'),
  twoClaimsBody: localize(
    'Ciascuna campana mostra dove la navetta potrebbe trovarsi secondo una sola fonte.',
    'Each bell shows where the shuttle might be according to one source alone.',
  ),
  distanceFromMneme: localize('Distanza da Mneme', 'Distance from Mneme'),
  weighThem: localize('Assegna i pesi', 'Assign the weights'),
  weighThemBody: localize(
    'Il peso della lettura è il rapporto fra la varianza della previsione e la somma delle due varianze. Si chiama guadagno.',
    'The weight of the reading is the ratio of the prediction variance to the sum of the two variances. It is called the gain.',
  ),
  weightOfEach: localize('Peso di ciascuna fonte', 'Weight of each source'),
  joinThem: localize('Unisci le due campane', 'Join the two bells'),
  joinThemBody: localize(
    'La stima cade fra i due valori, a metà strada se le incertezze sono uguali. La nuova campana è più stretta di entrambe.',
    'The estimate falls between the two values, halfway if their uncertainties are equal. The new bell is narrower than either of the others.',
  ),
  countTheGain: localize('Conta ciò che si è imparato', 'Count what has been learned'),
  countTheGainBody: localize(
    'La metà del logaritmo in base due del rapporto fra le varianze prima e dopo dà l’informazione in bit portata dalla lettura.',
    'Half the base-two logarithm of the ratio of the variances before and after gives the information in bits carried by the reading.',
  ),
  before: localize('Prima', 'Before'),
  afterwards: localize('Dopo', 'After'),
  uncertaintyInKm: localize('Incertezza in chilometri', 'Uncertainty in kilometres'),

  guadagnoTitle: localize('Prevedere e correggere', 'Predicting and correcting'),
  guadagnoControl: localize('Spostamento e rumore, q / r', 'Drift and noise, q / r'),
  guadagnoIntro: localize(
    'Un livello si sposta un poco a ogni passo e viene letto con un errore. Ogni lettura corregge la stima di una parte dello scarto.',
    'A level drifts a little at each step and is read with an error. Every reading corrects the estimate by a part of the deviation.',
  ),
  guadagnoQuestion: localize(
    'Quale parte dello scarto conviene accogliere?',
    'What part of the deviation is it best to accept?',
  ),
  guadagnoInstructions: localize(
    'Confronta q / r = 1/90 con q / r = 1. Guarda quante letture contano ancora.',
    'Compare q / r = 1/90 with q / r = 1. See how many readings still count.',
  ),
  guadagnoMath: localize(
    'q è la varianza dello spostamento a ogni passo, r quella dell’errore di lettura, qui uguale a 1.',
    'q is the variance of the drift at each step, r that of the reading error, here equal to 1.',
  ),
  guadagnoPrompt: localize(
    'Se lo spostamento e l’errore hanno la stessa varianza, quale guadagno si raggiunge?',
    'If the drift and the error have the same variance, what gain is reached?',
  ),
  guadagnoExplanation: localize(
    'Da q = r = 1 si ottiene P = (1 + √5)/2 ≈ 1,618 e K = P/(P + 1) ≈ 0,618.',
    'From q = r = 1 one obtains P = (1 + √5)/2 ≈ 1.618 and K = P/(P + 1) ≈ 0.618.',
  ),
  noisyReadings: localize('Letture disturbate', 'Noisy readings'),
  noisyReadingsBody: localize(
    'La linea è il livello vero, che di solito non si conosce. I punti sono le letture.',
    'The line is the true level, which is usually unknown. The points are the readings.',
  ),
  trueLevel: localize('Livello vero', 'True level'),
  fortySteps: localize('Quaranta passi', 'Forty steps'),
  gainSettles: localize('Il guadagno si assesta', 'The gain settles'),
  gainSettlesBody: localize(
    'All’inizio ogni lettura conta molto. Il guadagno tende a un valore costante e non dipende dai valori letti.',
    'At first every reading counts for much. The gain approaches a constant and does not depend on the values read.',
  ),
  gain: localize('Guadagno', 'Gain'),
  steadyGain: localize('A regime', 'Steady'),
  firstTwenty: localize('Primi venti passi', 'First twenty steps'),
  memoryOfTheFilter: localize('La memoria del filtro', 'The memory of the filter'),
  memoryOfTheFilterBody: localize(
    'A regime la stima è una media delle letture, con pesi che si riducono ogni volta nello stesso rapporto.',
    'In the steady state the estimate is a mean of the readings, with weights that shrink each time in the same ratio.',
  ),
  ago: localize(
    ['Ultima', '1 passo fa', '2 passi fa', '3 passi fa', '4 passi fa'],
    ['Latest', '1 step ago', '2 steps ago', '3 steps ago', '4 steps ago'],
  ),
  weightOfEachReading: localize('Peso di ogni lettura', 'Weight of each reading'),
  followTheLevel: localize('Segui il livello', 'Follow the level'),
  followTheLevelBody: localize(
    'Un guadagno piccolo rende la stima quieta e lenta, uno grande la rende pronta e inquieta.',
    'A small gain makes the estimate quiet and slow, a large one makes it prompt and restless.',
  ),
  typicalError: localize('Errore tipico della stima √K = ', 'Typical error of the estimate √K = '),

  navettaTitle: localize('La navetta senza misure', 'The shuttle without readings'),
  navettaControl: localize('Misure assenti dal minuto 9', 'Readings missing from minute 9'),
  navettaIntro: localize(
    'Mneme misura ogni minuto la distanza della navetta, con un errore tipico di 4 km. La velocità non viene misurata.',
    'Mneme measures the distance of the shuttle every minute, with a typical error of 4 km. The speed is not measured.',
  ),
  navettaQuestion: localize(
    'Che cosa resta quando le misure mancano?',
    'What is left when the readings are missing?',
  ),
  navettaInstructions: localize(
    'Porta le misure assenti da 0 a 4, poi a 8. Osserva l’incertezza.',
    'Bring the missing readings from 0 to 4, then to 8. Watch the uncertainty.',
  ),
  navettaMath: localize(
    'La stima iniziale della velocità è di 10 km al minuto, con 2 km al minuto di incertezza. Le accelerazioni casuali hanno media nulla e scarto tipico di 0,3 km/min².',
    'The initial speed estimate is 10 km per minute with an uncertainty of 2 km per minute. Random accelerations have mean zero and standard deviation 0.3 km/min².',
  ),
  navettaPrompt: localize(
    'Che cosa accade all’incertezza della posizione mentre le misure mancano?',
    'What happens to the uncertainty of the position while the readings are missing?',
  ),
  navettaAnswers: localize(
    ['Resta ferma', 'Diminuisce', 'Cresce a ogni minuto'],
    ['It stays still', 'It decreases', 'It grows every minute'],
  ),
  navettaExplanation: localize(
    'La previsione prosegue con l’ultima velocità stimata. L’errore di quella velocità si accumula, e la prima misura successiva riceve più peso.',
    'The prediction goes on with the last speed estimated. The error of that speed builds up, and the first reading afterwards receives more weight.',
  ),
  whatIsHeard: localize('Ciò che si misura', 'What is measured'),
  whatIsHeardBody: localize(
    'I punti sono le misure giunte a Mneme. La linea è la distanza vera.',
    'The points are the readings that reached Mneme. The line is the true distance.',
  ),
  trueDistance: localize('Distanza vera', 'True distance'),
  kilometres: localize('Chilometri da Mneme', 'Kilometres from Mneme'),
  missingReadings: localize('Misure assenti ', 'Missing readings '),
  speedAppears: localize('La velocità ricavata', 'The speed inferred'),
  speedAppearsBody: localize(
    'Nessuno l’ha misurata. Se la distanza supera la previsione, la navetta andava probabilmente più in fretta del creduto.',
    'No one measured it. If the distance exceeds the prediction, the shuttle was probably going faster than believed.',
  ),
  trueSpeed: localize('Velocità vera', 'True speed'),
  kilometresPerMinute: localize('Chilometri al minuto', 'Kilometres a minute'),
  doubtGrows: localize('L’incertezza', 'The uncertainty'),
  doubtGrowsBody: localize(
    'Ogni misura la riduce, ogni minuto senza misura la fa crescere.',
    'Every reading reduces it, every minute without one makes it grow.',
  ),
  uncertaintyShort: localize('Incertezza', 'Uncertainty'),
  uncertaintyOfPlace: localize('Incertezza della posizione, km', 'Uncertainty of the position, km'),
  widest: localize('Massimo dal minuto 5 ', 'Largest from minute 5 '),
  distanceFromTruth: localize('La distanza dal vero', 'The distance from the truth'),
  distanceFromTruthBody: localize(
    'La fascia indica l’incertezza dichiarata dal filtro. I punti mostrano gli scarti delle misure dalla distanza vera. Confrontali con quelli della stima.',
    'The band shows the uncertainty reported by the filter. The points show how far the readings stray from the true distance. Compare them with the errors of the estimate.',
  ),
  errorInKm: localize('Scarto dalla distanza vera, km', 'Deviation from the true distance, km'),
  firstAfter: localize(
    'Innovazione alla ripresa delle misure ',
    'Innovation when readings resume ',
  ),

  particelleTitle: localize('Il battello nella nebbia', 'The boat in the fog'),
  particelleControl: localize('Particelle', 'Particles'),
  particelleSizes: localize(['50', '200', '1.000', '5.000'], ['50', '200', '1,000', '5,000']),
  particelleIntro: localize(
    'L’eco del corno dà la distanza del battello dal faro, e tace sul lato. Fra un’eco e l’altra il battello avanza verso levante di circa un chilometro.',
    'The echo of the horn gives the distance of the boat from the lighthouse, and says nothing of the side. Between one echo and the next the boat moves east by about a kilometre.',
  ),
  particelleQuestion: localize(
    'Il battello è a levante o a ponente del faro?',
    'Is the boat east or west of the lighthouse?',
  ),
  particelleInstructions: localize(
    'Segui i quattro echi, poi passa da 50 a 5.000 particelle.',
    'Follow the four echoes, then go from 50 to 5,000 particles.',
  ),
  particelleMath: localize(
    'Ogni particella è una posizione possibile. Il suo peso è proporzionale alla verosimiglianza della misura. Con questi pesi si estraggono le nuove particelle. L’errore tipico è di 1,5 km.',
    'Each particle is a possible position. Its weight is proportional to the likelihood of the reading. New particles are drawn according to those weights. The typical error is 1.5 km.',
  ),
  particellePrompt: localize(
    'Dopo la prima eco la posizione media è vicina al faro. Vi si troverà il battello?',
    'After the first echo the mean position is close to the lighthouse. Will the boat be there?',
  ),
  particelleAnswers: localize(
    ['Sì, è il punto più probabile', 'No, è fra i meno probabili', 'Una volta su due'],
    ['Yes, it is the most probable point', 'No, it is among the least probable', 'One time in two'],
  ),
  particelleExplanation: localize(
    'La media cade fra due gruppi lontani. A meno di un chilometro dal faro il battello si trova con probabilità del 4%.',
    'The mean falls between two distant groups. The boat is within a kilometre of the lighthouse with probability 4%.',
  ),
  echo: localize('Eco ', 'Echo '),
  echoBodies: localize(
    [
      'Restano due gruppi, uno per lato, di numero simile.',
      'Il battello ha guadagnato un chilometro verso levante. Per ora entrambi i lati restano possibili.',
      'La distanza è cresciuta. Chi veniva da ponente avrebbe dovuto avvicinarsi al faro.',
      'Quasi tutte le particelle si trovano a levante. Il conto sulla griglia concorda.',
    ],
    [
      'Two groups are left, one on each side, of similar size.',
      'The boat has gained a kilometre towards the east. For now both sides are still possible.',
      'The distance has grown. A boat coming from the west should have drawn nearer to the lighthouse.',
      'Almost all the particles are on the east side. The calculation on the grid agrees.',
    ],
  ),
  particles: localize('Particelle', 'Particles'),
  exact: localize('Griglia', 'Grid'),
  shareByPlace: localize('Quota per chilometro', 'Share per kilometre'),
  westEnd: localize('12 km a ponente', '12 km west'),
  eastEnd: localize('12 km a levante', '12 km east'),
  onTheEast: localize('A levante ', 'On the east side '),
  meanPlace: localize('media ', 'mean '),
  compareTheSides: localize('Confronta i lati', 'Compare the sides'),
  compareTheSidesBody: localize(
    'Una sola eco non distingue i lati. La direzione del moto rende utile la seconda e decisive le successive.',
    'A single echo does not tell the sides apart. Knowing the direction of travel makes the second useful and the later ones decisive.',
  ),
  probabilityOfEast: localize('Probabilità del levante', 'Probability of the east side'),
};
