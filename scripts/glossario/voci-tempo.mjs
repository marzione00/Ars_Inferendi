// Voci dei capitoli sulle misure nel tempo, nello stesso formato di voci-informazione.mjs.
export const series = [
  [
    'serie-temporale',
    ['Serie temporale', 'Time series'],
    'x₁, x₂, …, xₜ',
    'serie#lettura serie#cisterna',
    'autocorrelazione arima passeggiata hmm',
    [
      'Misure della stessa grandezza prese a intervalli regolari e tenute nel loro ordine. Quello che una misura dice della successiva si perde se le si mescola.',
      'Measurements of the same quantity taken at regular intervals and kept in their order. What one measurement says about the next is lost if they are shuffled.',
    ],
  ],
  [
    'autocorrelazione',
    ['Autocorrelazione e modello autoregressivo', 'Autocorrelation and autoregressive model'],
    'xₜ = φ xₜ₋₁ + eₜ',
    'serie#cisterna serie#registro',
    'media-mobile serie-temporale memoria-lunga markov autoregressiva',
    [
      'Correlazione fra una serie e la stessa serie spostata di alcuni passi. In un modello autoregressivo stazionario del primo ordine ogni valore è una frazione del precedente più uno scarto nuovo, e la correlazione si riduce ogni volta nello stesso rapporto.',
      'The correlation between a series and the same series shifted by some steps. In a stationary first-order autoregressive model each value is a fraction of the previous one plus a new deviation, and the correlation shrinks each time in the same ratio.',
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
      'Serie composta con lo scarto di oggi e una parte di quelli degli ultimi giorni. La correlazione si interrompe quando finisce il ritardo.',
      'A series made of today’s deviation and a part of those of the last few days. The correlation breaks off when the delay ends.',
    ],
    [
      'Cinque giorni con θ = 0,5. Ogni riga contiene i prelievi del giorno e metà dei precedenti.',
      'Five days with θ = 0.5. Every line holds the withdrawals of the day and half of the previous ones.',
    ],
  ],
  [
    'passeggiata',
    ['Passeggiata casuale', 'Random walk'],
    'xₜ = xₜ₋₁ + eₜ',
    'serie#bloccata',
    'arima illusoria esponenziale',
    [
      'Serie nella quale ogni scarto resta per sempre. Non ha un livello al quale ritornare, e la sua varianza cresce in proporzione ai passi.',
      'A series in which every deviation stays for ever. It has no level to return to, and its variance grows in proportion to the steps.',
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
      'Modello che unisce p misure precedenti, d differenze e q scarti precedenti. Le differenze tolgono ciò che non torna a un livello, gli altri due numeri descrivono i legami rimasti.',
      'A model that joins p earlier measurements, d differences and q earlier deviations. The differences remove what does not return to a level, the other two numbers describe the bonds that are left.',
    ],
  ],
  [
    'illusoria',
    ['Correlazione illusoria', 'Spurious correlation'],
    'r ≠ 0',
    'serie#bloccata',
    'passeggiata arima indipendenza',
    [
      'Correlazione elevata fra due serie prive di legame. È frequente quando ciascuna conserva i propri scarti. Le differenze da un passo all’altro la fanno scomparire.',
      'A high correlation between two series with no link. It is frequent when each keeps its own deviations. The differences from one step to the next make it vanish.',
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
      'Dipendenza che diminuisce come una potenza della distanza e resta misurabile dopo centinaia di passi. Un modello FARIMA la descrive con una differenza di ordine d fra zero e un mezzo.',
      'A dependence that decreases as a power of the distance and can still be measured after hundreds of steps. A FARIMA model describes it with a difference of order d between zero and one half.',
    ],
    [
      'La correlazione fino a 40 passi. Le due serie partono dallo stesso valore, 0,667.',
      'The correlation up to 40 steps. The two series start from the same value, 0.667.',
    ],
  ],
  [
    'hurst',
    ['Esponente di Hurst', 'Hurst exponent'],
    'R / S = (n / 2)ᴴ',
    'serie#serbatoio serie#salto',
    'memoria-lunga serie-temporale',
    [
      'Misura quanto cresce, con la durata, il serbatoio necessario a rendere costante una portata. Vale un mezzo per valori indipendenti. Un esponente maggiore può venire da una memoria lunga oppure da un livello che è cambiato.',
      'Measures how much the reservoir needed to make a flow constant grows with the duration. It is one half for independent values. A larger exponent may come from a long memory or from a level that has changed.',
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
      'Catena di stati che non si osservano, ciascuno dei quali lascia un segno. Dai segni si ricavano la probabilità del nastro, gli stati e, se occorre, le probabilità stesse.',
      'A chain of states that are not observed, each of which leaves a mark. From the marks one obtains the probability of the tape, the states and, if need be, the probabilities themselves.',
    ],
    [
      'Cinque giorni a Vesper-3. Dietro il tempo, davanti i segni del relè. A sta per asciutto, P per pioggia.',
      'Five days at Vesper-3. Behind, the weather; in front, the marks of the relay. D stands for dry, R for rain.',
    ],
  ],
  [
    'avanti-indietro',
    ['Filtro e lisciamento di una catena', 'Filtering and smoothing of a chain'],
    'aₜ(s) · bₜ(s)',
    'catena#avanti catena#indietro',
    'hmm viterbi kalman posteriore',
    [
      'Due tabelle, una riempita in avanti e una a ritroso. La prima da sola dà la probabilità dello stato secondo i segni già arrivati, e si chiama filtro. Il prodotto delle due usa anche i segni successivi, e si chiama lisciamento.',
      'Two tables, one filled forwards and one backwards. The first alone gives the probability of the state according to the marks already received, and is called the filter. The product of the two uses the later marks as well, and is called smoothing.',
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
    'E[n(i → j)] / E[n(i)]',
    'catena#taratura catena#fiume',
    'em hmm avanti-indietro kmeans',
    [
      'Regola le probabilità di un modello nascosto senza conoscere gli stati. Conta i passaggi secondo la loro probabilità, rifà le stime e ricomincia. È il procedimento EM applicato a una catena.',
      'Tunes the probabilities of a hidden model without knowing the states. It counts the passages according to their probability, makes the estimates again and begins anew. It is the EM procedure applied to a chain.',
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
      'Stima una grandezza che si muove e viene letta con un errore. A ogni passo prevede, allargando l’incertezza, e corregge, restringendola. Conserva soltanto l’ultima stima e la sua varianza.',
      'Estimates a quantity that moves and is read with an error. At every step it predicts, widening the uncertainty, and corrects, narrowing it. It keeps only the last estimate and its variance.',
    ],
  ],
  [
    'guadagno-kalman',
    ['Guadagno di Kalman', 'Kalman gain'],
    'K = P / (P + R)',
    'rotta#fusione rotta#guadagno',
    'kalman innovazione varianza guadagno',
    [
      'Peso della lettura nella nuova stima. È la parte della varianza totale che spetta alla previsione. Non dipende dai valori letti, e con il tempo si ferma.',
      'The weight of the reading in the new estimate. It is the part of the total variance that belongs to the prediction. It does not depend on the values read, and in time it settles.',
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
      'Scarto fra una lettura e la sua previsione. In un filtro ben regolato le innovazioni sono imprevedibili. Se hanno a lungo lo stesso segno, il modello è troppo sicuro.',
      'The deviation between a reading and its prediction. In a well-tuned filter the innovations are unpredictable. If they keep the same sign for long, the model is too sure.',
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
      'A mean of all the readings with weights that shrink each time in the same ratio. It is the steady Kalman filter for a level that drifts at random.',
    ],
    [
      'I pesi delle portate del Nilo, da quella dell’anno in corso a 5 anni prima. Il guadagno è 0,267.',
      'The weights of the flows of the Nile, from the current year’s to that of 5 years before. The gain is 0.267.',
    ],
  ],
  [
    'particelle',
    ['Filtro a particelle', 'Particle filter'],
    'wᵢ ∝ P(y ∣ xᵢ)',
    'rotta#particelle',
    'kalman campionamento posteriore',
    [
      'Rappresenta ciò che si sa con una folla di stati possibili. Ciascuno avanza secondo la previsione, riceve un peso dalla lettura e viene estratto di nuovo in proporzione. Può seguire forme che una sola campana non descrive.',
      'Represents what is known with a crowd of possible states. Each moves on according to the prediction, receives a weight from the reading and is drawn again in proportion. It can follow shapes that a single bell does not describe.',
    ],
  ],
];
