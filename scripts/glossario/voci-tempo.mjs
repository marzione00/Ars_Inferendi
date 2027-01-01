// Voci dei capitoli sulle misure nel tempo, nello stesso formato di voci-informazione.mjs.
export const series = [
  [
    'serie-temporale',
    ['Serie temporale', 'Time series'],
    'x₁, x₂, …, xₜ',
    'serie#lettura serie#cisterna',
    'autocorrelazione arima passeggiata hmm',
    [
      'Misure della stessa grandezza tenute in ordine di tempo, qui a intervalli regolari. Quello che una misura dice della successiva si perde se le si mescola.',
      'Measurements of the same quantity kept in time order, here at regular intervals. What one measurement says about the next is lost if they are shuffled.',
    ],
  ],
  [
    'autocorrelazione',
    ['Autocorrelazione e modello autoregressivo', 'Autocorrelation and autoregressive model'],
    'xₜ = φ xₜ₋₁ + eₜ',
    'serie#cisterna serie#registro',
    'media-mobile serie-temporale memoria-lunga markov autoregressiva',
    [
      'Correlazione fra una serie e la stessa serie spostata di alcuni passi. In un modello autoregressivo stazionario del primo ordine lo scarto dalla media è quello del passo precedente moltiplicato per φ, più uno scarto nuovo. A distanza k la correlazione vale φᵏ.',
      'The correlation between a series and the same series shifted by some steps. In a stationary first-order autoregressive model the deviation from the mean is the previous deviation multiplied by φ, plus a new disturbance. At lag k the correlation is φᵏ.',
    ],
    [
      'La cisterna di Helion-9, dove resta ogni notte il 60% dello scarto. Le distanze vanno da uno a cinque giorni.',
      'The cistern of Helion-9, where 60% of the deviation is left every night. The distances go from one to five days.',
    ],
  ],
  [
    'media-mobile',
    ['Media mobile', 'Moving average'],
    'xₜ = eₜ + θ eₜ₋₁',
    'serie#registro',
    'autocorrelazione arima',
    [
      'Serie ottenuta sommando con pesi fissi lo scarto di oggi e alcuni dei precedenti. Se gli scarti sono rumore bianco, la correlazione è nulla oltre l’ultimo ritardo.',
      'A series formed by adding today’s deviation and some earlier ones with fixed weights. If the deviations are white noise, the correlation vanishes beyond the last lag.',
    ],
    [
      'Cinque giorni con θ = 0,5. Ogni colonna somma lo scarto di oggi e metà di quello di ieri.',
      'Five days with θ = 0.5. Each column adds today’s deviation to half of yesterday’s.',
    ],
  ],
  [
    'passeggiata',
    ['Passeggiata casuale', 'Random walk'],
    'xₜ = xₜ₋₁ + eₜ',
    'serie#bloccata',
    'arima illusoria esponenziale',
    [
      'A ogni passo si aggiunge al livello uno scarto casuale. Gli scarti sono indipendenti e hanno la stessa legge. Se si parte da un livello fissato, la varianza cresce in proporzione al numero dei passi.',
      'At each step a random deviation is added to the previous level. The deviations are independent and have the same distribution. From a fixed starting level the variance grows in proportion to the number of steps.',
    ],
    [
      'La cisterna bloccata del laboratorio, coppia 7. La linea tratteggiata è il segno di partenza.',
      'The stuck cistern of the lab, pair 7. The dashed line is the starting mark.',
    ],
  ],
  [
    'arima',
    ['ARIMA', 'ARIMA'],
    '(p, d, q)',
    'serie#bloccata serie#ordine',
    'autocorrelazione media-mobile passeggiata memoria-lunga mdl',
    [
      'Si prendono le differenze d volte per ottenere una serie stazionaria. Il modello ne descrive ogni nuovo valore con i p valori precedenti, lo scarto di oggi e i q scarti precedenti.',
      'Differences are taken d times to obtain a stationary series. The model describes each new value of that series using its p previous values, today’s deviation and the q previous deviations.',
    ],
  ],
  [
    'illusoria',
    ['Correlazione illusoria', 'Spurious correlation'],
    'r ≠ 0',
    'serie#bloccata',
    'passeggiata arima indipendenza',
    [
      'Correlazione elevata fra due serie prive di legame. È frequente quando ciascuna conserva i propri scarti. Confrontando le variazioni da un passo all’altro la si può veder diminuire.',
      'A high correlation between two series with no link. It is frequent when each keeps its own deviations. It may be much smaller when the changes from one step to the next are compared.',
    ],
    [
      'Due cisterne indipendenti per cento giorni. I livelli hanno correlazione 0,71, le variazioni 0,07.',
      'Two independent cisterns over a hundred days. The levels have correlation 0.71, the changes 0.07.',
    ],
  ],
  [
    'memoria-lunga',
    ['Memoria lunga e FARIMA', 'Long memory and FARIMA'],
    '(1 − B)ᵈ xₜ = eₜ',
    'serie#frazione serie#salto',
    'arima hurst autocorrelazione',
    [
      'Nel caso qui studiato la correlazione diminuisce come una potenza della distanza, tanto lentamente che la somma delle correlazioni diverge. Un modello FARIMA la descrive con una differenza di ordine d fra zero e un mezzo.',
      'In the case studied here the correlation decreases as a power of the lag, so slowly that the sum of the correlations diverges. A FARIMA model describes it with a difference of order d between zero and one half.',
    ],
    [
      'La correlazione da 1 a 40 passi. Dopo un passo vale 0,667 per entrambe le serie.',
      'The correlation at lags from 1 to 40 steps. At one step it is 0.667 for both series.',
    ],
  ],
  [
    'hurst',
    ['Esponente di Hurst', 'Hurst exponent'],
    'R / S = (n / 2)ᴴ',
    'serie#serbatoio serie#salto',
    'memoria-lunga serie-temporale',
    [
      'Misura come cresce con la durata la capienza del serbatoio, espressa in scarti tipici della portata. Per valori indipendenti con la stessa legge e varianza finita e positiva ci si attende un mezzo. Un esponente maggiore può venire da una memoria lunga oppure da un livello che è cambiato.',
      'Measures how the required reservoir capacity, in standard deviations of the flow, grows with time. For independent values with the same distribution and finite positive variance one expects one half. A larger exponent may come from long memory or from a level that has changed.',
    ],
    [
      'Il serbatoio per un secolo del Nilo, 4.995 unità da cento milioni di metri cubi. L’esponente è 0,87.',
      'The reservoir for a century of the Nile, 4,995 units of a hundred million cubic metres. The exponent is 0.87.',
    ],
  ],
];
export const hidden = [
  [
    'hmm',
    ['Modello di Markov nascosto', 'Hidden Markov model'],
    'P(j ∣ i) · P(o ∣ j)',
    'catena#lettura catena#nastro',
    'markov avanti-indietro viterbi baum-welch stato',
    [
      'Catena di Markov di cui si osservano soltanto i segni lasciati dagli stati. Si può calcolare la probabilità del nastro, risalire alle probabilità degli stati e stimare i parametri del modello.',
      'A Markov chain in which only the marks left by the states are observed. One can calculate the probability of the tape, infer the probabilities of the states and estimate the model parameters.',
    ],
    [
      'Cinque giorni a Vesper-3. Dietro il tempo, davanti i segni del relè. A sta per asciutto, P per pioggia.',
      'Five days at Vesper-3. The weather is shown at the back and the relay marks at the front. D stands for dry, R for rain.',
    ],
  ],
  [
    'avanti-indietro',
    ['Filtro e lisciamento di una catena', 'Filtering and smoothing of a chain'],
    'aₜ(s) · bₜ(s)',
    'catena#avanti catena#indietro',
    'hmm viterbi kalman posteriore',
    [
      'Due tabelle, una riempita in avanti e una a ritroso. Il filtro normalizza la riga della prima tabella e dà le probabilità degli stati secondo i segni già arrivati. Il lisciamento moltiplica le due righe stato per stato e normalizza il risultato, tenendo conto anche dei segni successivi.',
      'Two tables, one filled forwards and one backwards. Filtering normalises a row of the first table to give state probabilities based on the marks already received. Smoothing multiplies the two rows state by state and normalises the result, taking later marks into account too.',
    ],
  ],
  [
    'viterbi',
    ['Algoritmo di Viterbi', 'Viterbi algorithm'],
    'min ∑ −log₂ P',
    'catena#cammino',
    'hmm avanti-indietro controllo',
    [
      'Trova la successione di stati più probabile dato un nastro. Per ogni stato e ogni passo conserva soltanto l’arrivo che costa meno, poi risale dalla fine.',
      'Finds the most probable sequence of states given a tape. For every state and every step it keeps only the cheapest arrival, then goes back from the end.',
    ],
    [
      'Dieci giorni con quattro scatti consecutivi. Il percorso in verde, 6 giorni di pioggia e 4 asciutti, è la storia che costa meno.',
      'Ten days with four signals in a row. The path in green, 6 days of rain and 4 dry ones, is the story that costs least.',
    ],
  ],
  [
    'baum-welch',
    ['Algoritmo di Baum e Welch', 'Baum–Welch algorithm'],
    'E[n(i → j)] / E[n(i → ·)]',
    'catena#taratura catena#fiume',
    'em hmm avanti-indietro kmeans',
    [
      'Stima i parametri di un modello di Markov nascosto. Per aggiornare la probabilità di passare da i a j divide il numero atteso di tali passaggi per quello di tutti i passaggi da i, se positivo. È il procedimento EM applicato a una catena.',
      'Estimates the parameters of a hidden Markov model. To update the probability of moving from i to j, it divides the expected number of those transitions by the expected number of all transitions from i, provided the latter is positive. It is the EM procedure applied to a chain.',
    ],
  ],
];
export const filters = [
  [
    'kalman',
    ['Filtro di Kalman', 'Kalman filter'],
    'x + K (y − x)',
    'rotta#lettura rotta#fusione rotta#navetta',
    'guadagno-kalman innovazione avanti-indietro particelle bayes',
    [
      'Stima da letture incerte una grandezza che varia nel tempo secondo un modello lineare. A ogni passo prevede e poi corregge secondo la lettura. Per proseguire bastano l’ultima stima e la sua varianza.',
      'Estimates from noisy readings a quantity that changes over time according to a linear model. At each step it predicts, then corrects the prediction using the reading. Only the latest estimate and its variance need be kept.',
    ],
  ],
  [
    'guadagno-kalman',
    ['Guadagno di Kalman', 'Kalman gain'],
    'K = P / (P + R)',
    'rotta#fusione rotta#guadagno',
    'kalman innovazione varianza guadagno',
    [
      'Peso della lettura nella nuova stima. Per una misura diretta con errore indipendente è il rapporto fra la varianza P della previsione e quella P + R dell’innovazione. Nel modello a livello locale tende a un valore costante.',
      'The weight of the reading in the new estimate. For a direct measurement with independent error it is the ratio of the prediction variance P to the innovation variance P + R. In the local level model it tends to a constant.',
    ],
    [
      'Previsione con varianza 4, lettura con varianza 1. La lettura riceve quattro quinti del peso.',
      'Prediction with variance 4, reading with variance 1. The reading receives four fifths of the weight.',
    ],
  ],
  [
    'innovazione',
    ['Innovazione', 'Innovation'],
    'y − x',
    'rotta#fusione rotta#sordo',
    'kalman sorpresa guadagno-kalman',
    [
      'Scarto fra una lettura e la sua previsione. In un filtro ben regolato le innovazioni sono imprevedibili. Se hanno a lungo lo stesso segno, il modello potrebbe fidarsi troppo della previsione.',
      'The deviation between a reading and its prediction. In a well-tuned filter the innovations are unpredictable. A long run of the same sign may mean the model puts too much trust in the prediction.',
    ],
    [
      'Le prime 8 innovazioni della navetta, positive o negative senza un ordine apparente.',
      'The first 8 innovations of the shuttle, positive or negative with no apparent order.',
    ],
  ],
  [
    'esponenziale',
    ['Lisciamento esponenziale', 'Exponential smoothing'],
    'K (1 − K)ᵏ',
    'rotta#guadagno rotta#fiume',
    'kalman passeggiata arima adam',
    [
      'Media di tutte le letture con pesi che si riducono ogni volta nello stesso rapporto. È il filtro di Kalman a regime per un livello che si sposta a caso.',
      'A mean of the readings with weights that decrease by a constant factor for each step back in time. It is the steady-state Kalman filter for a level that drifts at random.',
    ],
    [
      'I pesi delle portate del Nilo, da quella dell’anno in corso a 5 anni prima. Il guadagno è 0,267.',
      'Weights assigned to the flows of the Nile from the current year back to 5 years earlier. The gain is 0.267.',
    ],
  ],
  [
    'particelle',
    ['Filtro a particelle', 'Particle filter'],
    'wᵢ ∝ P(y ∣ xᵢ)',
    'rotta#particelle',
    'kalman campionamento posteriore',
    [
      'Rappresenta ciò che si sa con una folla di stati possibili. Qui ciascuno avanza secondo la previsione e riceve un peso dalla lettura. Si estrae una nuova folla con probabilità proporzionali ai pesi. Può seguire forme che una sola campana non descrive.',
      'Represents what is known with a crowd of possible states. Here each moves according to the prediction and receives a weight from the reading. A new crowd is drawn with probabilities proportional to those weights. It can follow shapes that a single bell does not describe.',
    ],
  ],
];
