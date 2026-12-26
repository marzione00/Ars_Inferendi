import { localize } from './locale.js';

export const copy = {
  generazioneReferences: localize(
    'MacKay § 6.3 · Murphy II § 2.6',
    'MacKay § 6.3 · Murphy II § 2.6',
  ),
  mutuaReferences: localize(
    'MacKay capp. 8–9 · Murphy I § 6.3 · Murphy II § 5.3',
    'MacKay chs. 8–9 · Murphy I § 6.3 · Murphy II § 5.3',
  ),
  bayesReferences: localize(
    'MacKay capp. 2–3 · Murphy I cap. 2 · Murphy II cap. 2',
    'MacKay chs. 2–3 · Murphy I ch. 2 · Murphy II ch. 2',
  ),
  theModelSpecifiesProbabilities: localize(
    'Il modello stabilisce le probabilità. Con estrazioni diverse si ottengono strisce diverse, a parità di modello.',
    'The model sets the probabilities. Different draws give different strips, with the same model.',
  ),
  theRandomDrawsChange: localize('Cambiano le estrazioni casuali', 'The random draws change'),
  allCountsAreForgotten: localize('Dimentica tutti i conteggi', 'All counts are forgotten'),
  theArchiveStripChanges: localize('Cambia la striscia d’archivio', 'The archive strip changes'),
  whyCanTheSameModelProduce: localize(
    'Perché lo stesso modello può produrre due sequenze diverse?',
    'Why can the same model produce two different sequences?',
  ),
  theCompressorUsesThePredictionTo: localize(
    'Il compressore usa la previsione per descrivere la cifra osservata, il generatore per estrarne una nuova. I modelli linguistici si servono di contesti molto più lunghi.',
    'The compressor uses the prediction to describe the digit observed, the generator to draw a new one. Language models make use of much longer contexts.',
  ),
  theChainRuleBreaksDownThe: localize(
    'La regola della catena scompone la probabilità di una sequenza. Qui il passato è ridotto alla sola cifra precedente. Una tacca iniziale per ogni esito lascia possibile anche un passaggio mai visto.',
    'The chain rule breaks down the probability of a sequence. Here the past is reduced to the preceding digit alone. One initial tally for each outcome keeps even a transition never seen possible.',
  ),
  changeTheStartingStripAndThen: localize(
    'Cambia la striscia di partenza e poi la serie di estrazioni. I numeri estratti si possono ripetere, così da confrontare due modelli con la stessa serie.',
    'Change the starting strip and then the series of draws. The numbers drawn can be repeated, so that two models may be compared on the same series.',
  ),
  theLookoutsNeedNewStrips: localize(
    'Le vedette si esercitano su strisce di lampade accese e spente, uno e zero. Dalla striscia d’archivio si conta quale cifra segue ciascun’altra. Per comporre una striscia nuova si estrae ogni cifra secondo quelle probabilità.',
    'The lookouts practise on strips of lamps lit and unlit, one and zero. From the archive strip we count which digit follows each of the others. To compose a new strip, every digit is drawn according to those probabilities.',
  ),
  howIsANewStripComposed: localize(
    'Come si compone una striscia nuova?',
    'How is a new strip composed?',
  ),
  generatingASequence: localize('Generare una sequenza', 'Generating a sequence'),
  mackay441Murphy133: localize(
    'MacKay § 44.1 · Murphy I § 13.3 · Floreano e Mattiussi § 3.8.1',
    'MacKay § 44.1 · Murphy I § 13.3 · Floreano and Mattiussi § 3.8.1',
  ),
  theDerivativeWithRespectToW: localize(
    'La derivata rispetto a w contiene il fattore x. Il secondo peso può ancora cambiare.',
    'The derivative with respect to w contains the factor x. The second weight can still change.',
  ),
  itBecomesZero: localize('Diventa zero', 'It becomes zero'),
  itDoubles: localize('Raddoppia', 'It doubles'),
  itStaysTheSame: localize('Non cambia', 'It stays the same'),
  withLightX0AndWithout: localize(
    'Con luce x = 0 e senza termine costante, come cambia il primo peso w?',
    'With light x = 0 and no constant term, how does the first weight w change?',
  ),
  backpropagationCalculatesTheDerivatives: localize(
    'La propagazione all’indietro calcola le derivate, che servono poi a correggere i pesi. Qui si esegue una sola correzione su un esempio e si calcola di nuovo la sorpresa.',
    'Backpropagation calculates the derivatives, which are then used to correct the weights. Here a single correction is made on one example and the surprise is calculated again.',
  ),
  theSigmoidTransformsANumberInto: localize(
    'La sigmoide σ trasforma un numero in un valore fra zero e uno. Il valore intermedio è h. Il segnale d’errore in uscita vale (q − 1)/ln 2. Per il primo peso va moltiplicato per v, per la derivata h(1 − h) e per x. È la regola della catena.',
    'The sigmoid σ turns a number into a value between zero and one. The intermediate value is h. The error signal at the output is (q − 1)/ln 2. For the first weight it must be multiplied by v, by the derivative h(1 − h) and by x. This is the chain rule.',
  ),
  followTheValuesFromLeftTo: localize(
    'Segui i valori da sinistra a destra, poi osserva le derivate che tornano verso i pesi. Cambia l’intensità e ripeti.',
    'Follow the values from left to right, then watch the derivatives return to the weights. Change the intensity and repeat.',
  ),
  aPhotocellSendsTheIntensityOf: localize(
    'Una fotocellula misura la luce al faro. L’apparecchio deve annunciare la probabilità che sia giorno. Un primo stadio ricava un valore intermedio, un secondo produce la probabilità. Per questo esempio il guardiano ha annotato che era giorno.',
    'A photocell measures the light at the lighthouse. The device must announce the probability that it is day. A first stage derives an intermediate value, a second produces the probability. For this example the keeper noted that it was day.',
  ),
  howDoesAnErrorReachThe: localize(
    'Come raggiunge un errore il primo stadio?',
    'How does an error reach the first stage?',
  ),
  insideANeuralNetwork: localize('Dentro una rete neurale', 'Inside a neural network'),
  mackayCh28MurphyIChs: localize(
    'MacKay cap. 28 · Murphy I capp. 1 e 4 · Murphy II cap. 3',
    'MacKay ch. 28 · Murphy I chs. 1 and 4 · Murphy II ch. 3',
  ),
  oneChoiceBitFourBitsFor: localize(
    'Un bit di scelta, quattro bit per la posizione e quattro per chiudere la lista.',
    'One choice bit, four bits for the location, and four to close the list.',
  ),
  ifThereIsOnlyOneException: localize(
    'Se c’è una sola eccezione, quanti bit usa la regola compreso il terminatore?',
    'If there is only one exception, how many bits does the rule use including the terminator?',
  ),
  theTwoPartDescriptionIsAn: localize(
    'La descrizione a due parti è un esempio di MDL. Per giudicare le previsioni future misuriamo separatamente gli errori su dati nuovi. Nel confronto bayesiano si pesa la verosimiglianza su tutti i parametri usando la distribuzione iniziale.',
    'The two-part description is an example of MDL. To judge future predictions we separately measure errors on new data. In the Bayesian comparison the likelihood is averaged over all the parameters, weighted by the prior distribution.',
  ),
  weUseAPreciseTeachingCode: localize(
    'Usiamo un codice didattico preciso. Un bit identifica il metodo. La memoria aggiunge i dodici stati. La regola elenca le posizioni spente con quattro bit per posizione e termina con 0000. La lunghezza del blocco è nota a entrambi. Altri codici darebbero costi differenti.',
    'We use one particular code, chosen for teaching. One bit identifies the method. The memory adds the twelve states. The rule lists the unlit positions with four bits each and ends with 0000. The block length is known to both. Other codes would give different costs.',
  ),
  totalDescriptionLengthModelBitsMessage: localize(
    'Descrizione totale = bit del modello + bit del messaggio dato il modello',
    'Total description length = model bits + message bits given the model',
  ),
  changeTheNumberOfLightsOff: localize(
    'Cambia il numero di luci spente. Confronta la regola e la memoria sul primo blocco e su quello di prova, con le eccezioni spostate.',
    'Change the number of unlit lamps. Compare the rule and the memory on the first block and on the test block, where the exceptions have moved.',
  ),
  twoDevicesDescribeAStripOf: localize(
    'Due dispositivi descrivono una striscia di dodici lampadine. Il primo prevede sempre acceso. Il secondo può salvare l’intera striscia in memoria. Sul primo esempio la memoria è perfetta. Quanto costa inviare anche le istruzioni?',
    'Two devices describe a strip of twelve bulbs. The first always predicts that they are lit. The second can store the whole strip in memory. On the first example the memory is perfect. What does it cost to send the instructions as well?',
  ),
  isItWorthMemorisingEveryException: localize(
    'Vale la pena memorizzare ogni eccezione?',
    'Is it worth memorising every exception?',
  ),
  learningOrMemorising: localize('Imparare o ricordare?', 'Learning or memorising?'),
  mackayChs16And26Murphy: localize(
    'MacKay capp. 16 e 26 · Murphy II §§ 9.2–9.3',
    'MacKay chs. 16 and 26 · Murphy II §§ 9.2–9.3',
  ),
  uninformativeCamera: localize(
    'Il segnale ha la stessa probabilità con e senza pioggia. Rimane il 30% di partenza.',
    'The signal is equally likely in wet and dry weather. The probability of rain stays at 30%.',
  ),
  ifTheCameraRespondsRandomlyHow: localize(
    'Se la telecamera risponde a caso, quanto vale la probabilità di pioggia dopo il segnale?',
    'If the camera reports at random, what is the probability of rain given a positive signal?',
  ),
  theModelArrowGoesFromRain: localize(
    'La freccia del modello va dalla pioggia al segnale. Per inferire la causa, il messaggio viaggia nella direzione opposta. Su catene e alberi il metodo somma-prodotto permette di calcolare probabilità esatte.',
    'The model arrow goes from rain to signal. To infer the cause, the message travels in the opposite direction. On chains and trees the sum-product method allows you to calculate exact probabilities.',
  ),
  umbrellaPaths: localize(
    'La lettera o indica i due casi, ombrello presente o assente. Moltiplica le probabilità lungo ogni percorso e somma i percorsi compatibili. Infine applica Bayes con i pesi iniziali di pioggia e sole.',
    'The letter o takes two values, umbrella present or absent. Multiply the probabilities along each path and add the contributions. Then apply Bayes’s rule using the original proportions of wet and dry crossings.',
  ),
  pSignalRainSumOverO: localize(
    'P(segnale | pioggia) = somma su o di P(segnale | o) P(o | pioggia)',
    'P(signal ∣ rain) = sum over o of P(signal ∣ o) P(o ∣ rain)',
  ),
  followTheSignalFromTheCamera: localize(
    'Segui il segnale dalla telecamera fino alla pioggia. Prova a rendere la telecamera inaffidabile e osserva quanto cambia la conclusione.',
    'Follow the signal from the camera to the rain. Try to make the camera unreliable and observe how much the conclusion changes.',
  ),
  walkwayCamera: localize(
    'Per collaudare la telecamera della passerella si osservano 300 passaggi sotto la pioggia e 700 all’asciutto. Nel primo gruppo otto persone su dieci portano l’ombrello, nel secondo una su dieci. La telecamera può sbagliare in entrambe le direzioni.',
    'The walkway camera is tested on 300 crossings in rain and 700 in dry weather. Eight people in ten carry an umbrella in the first group, one in ten in the second. The camera can make errors in either direction.',
  ),
  whatCanAnUmbrellaTellYou: localize(
    'Cosa sai del tempo se vedi un ombrello?',
    'What can an umbrella tell you about the weather?',
  ),
  messagesOnAGraph: localize('Messaggi su un grafo', 'Messages on a graph'),
  mackay20Murphy213: localize(
    'MacKay §§ 20.1 e 20.2 · Murphy I § 21.3 · Murphy II § 28.2',
    'MacKay §§ 20.1 and 20.2 · Murphy I § 21.3 · Murphy II § 28.2',
  ),
  theAverageIs249: localize(
    'La media è (2 + 4 + 9)/3 = 5. Con i valori assoluti degli scarti si sceglierebbe la mediana, 4.',
    'The mean is (2 + 4 + 9)/3 = 5. With the absolute values of the residuals the choice would be the median, 4.',
  ),
  whichValueMinimisesTheSumOf: localize(
    'Quale valore rende minima la somma dei quadrati degli scarti da 2, 4 e 9?',
    'Which value makes the sum of the squared residuals from 2, 4 and 9 smallest?',
  ),
  clusterMembershipIsHiddenInA: localize(
    'L’appartenenza a un gruppo è nascosta. In una miscela probabilistica una scheda vicina al confine può avere una probabilità per ciascun gruppo. Qui la scelta è netta.',
    'Cluster membership is hidden. In a probabilistic mixture a card near the boundary can have a probability for each cluster. Here the choice is clear-cut.',
  ),
  theMeanMinimisesTheSumOf: localize(
    'Il centro che rende minima la somma dei quadrati è la media. K-means alterna la scelta del centro più vicino e il ricalcolo delle medie. La somma non aumenta mai. Valori iniziali diversi possono portare a divisioni diverse.',
    'The centre that makes the sum of squares smallest is the mean. K-means alternates between choosing the nearest centre and recalculating the means. The sum never increases. Different starting values can lead to different divisions.',
  ),
  costSumOfSquaredDistancesTo: localize(
    'Costo = somma dei quadrati degli scarti dal centro assegnato',
    'Cost = sum of the squared residuals from the assigned centre',
  ),
  chooseTwoStartingValuesPressStep: localize(
    'Scegli i due valori iniziali. Con Passo alterna l’assegnazione delle schede e lo spostamento dei centri. Controlla se una scheda cambia gruppo.',
    'Choose the two starting values. Press Step to alternate between assigning the cards and moving the centres. Watch for a card that changes cluster.',
  ),
  sixTemperaturesOneDigit: localize(
    'Sei temperature vanno spedite al faro con una cifra ciascuna. Ogni scheda usa il più vicino fra due valori concordati. I due valori si spostano nella media delle proprie schede, e dopo ogni spostamento le assegnazioni possono cambiare.',
    'Six temperatures have to be sent to the lighthouse with one digit each. Every card uses the nearer of two agreed values. The two values move to the mean of their own cards, and after each move the assignments may change.',
  ),
  whichTwoValuesWouldYouAgreeOn: localize(
    'Quali due valori converrebbe concordare?',
    'Which two values would be worth agreeing on?',
  ),
  kMeansAndHiddenClusters: localize('K-means e gruppi nascosti', 'K-means and hidden clusters'),
  mackayCh8MurphyI6: localize(
    'MacKay cap. 8 · Murphy I §§ 6.3 e 18.1',
    'MacKay ch. 8 · Murphy I §§ 6.3 and 18.1',
  ),
  ifTheGroupContainsOnlyHelion: localize(
    'Se il gruppo contiene solo schede di Helion-9, il nome è già noto.',
    'If the group contains only cards from Helion-9, the name is already known.',
  ),
  oneHelionAndThreeNereide: localize(
    'Una di Helion-9 e tre di Nereide-7',
    'One from Helion-9 and three from Nereide-7',
  ),
  twoAndTwo: localize('Due per stazione', 'Two per station'),
  fourHelion: localize('Quattro di Helion-9', 'Four from Helion-9'),
  whichGroupHasZeroEntropyCompared: localize(
    'Quale gruppo ha entropia zero rispetto alla stazione?',
    'Which group has zero entropy with respect to the station?',
  ),
  aTreeCanRepeatTheSearch: localize(
    'Un albero può ripetere la ricerca su ciascun ramo. Le soglie scelte su un fascio vanno poi verificate su schede nuove.',
    'A tree can repeat the search on each branch. The thresholds chosen on one bundle must then be checked on new cards.',
  ),
  forEachGroupCalculatesTheEntropy: localize(
    'Per ogni gruppo si calcola l’entropia dei nomi delle stazioni. Ciascuna entropia si pesa con la frazione di schede che finisce in quel gruppo. Il guadagno è l’informazione mutua fra la risposta e la stazione, calcolata sulle frequenze del fascio.',
    'For each group we calculate the entropy of the names of the stations. Each entropy is weighted by the fraction of cards that ends up in that group. The gain is the mutual information between the answer and the station, calculated on the frequencies of the bundle.',
  ),
  gainHBeforeWeightedAverageOf: localize(
    'Guadagno = H(prima) − media pesata delle entropie dopo',
    'Gain = H(before) − weighted average of entropies after',
  ),
  moveTheThresholdAndCompareThe: localize(
    'Sposta la soglia e confronta le due parti. Il cerchio indica una scheda di Helion-9 e il triangolo una di Nereide-7. Leggi il guadagno prima di scegliere.',
    'Move the threshold and compare the two parts. The circle marks a card from Helion-9 and the triangle one from Nereide-7. Read the gain before choosing.',
  ),
  eightCardsTwoStations: localize(
    'Otto schede provengono da due stazioni e riportano l’umidità dell’alba. Una domanda sull’umidità divide il fascio in due gruppi. In ciascuno il nome della stazione può diventare più facile da indovinare.',
    'Eight cards come from two stations and give the humidity at dawn. A question about the humidity divides the bundle into two groups. In each of them the name of the station may become easier to guess.',
  ),
  whichQuestionBestSeparatesTheCards: localize(
    'Quale domanda separa meglio le schede?',
    'Which question best separates the cards?',
  ),
  theDecisionTree: localize('L’albero di decisione', 'The decision tree'),
  mackay26And411: localize(
    'MacKay §§ 2.6 e 41.1 · Murphy I §§ 6.1–6.2 e 10.2 · Murphy II §§ 5.1–5.2',
    'MacKay §§ 2.6 and 41.1 · Murphy I §§ 6.1–6.2 and 10.2 · Murphy II §§ 5.1–5.2',
  ),
  withQPTheDivergenceKl: localize(
    'Con q = p la divergenza KL è zero. Rimane l’incertezza sulla sorte della prossima scheda.',
    'With q = p the KL divergence is zero. The uncertainty about the fate of the next card remains.',
  ),
  whatProbabilityMinimizesTheAverageCost: localize(
    'Quale fiducia rende minimo il costo medio delle dieci schede?',
    'What confidence minimises the mean cost of the ten cards?',
  ),
  theModelLearnsOnlyOneParameter: localize(
    'Il modello impara un solo parametro z. La sigmoide 1/(1+exp(−z)) lo trasforma in probabilità q. Il gradiente della perdita in bit è (q−p)/ln 2. Su dati reali, P di solito è ignota e stimiamo la perdita su nuovi esempi.',
    'The model learns only one parameter z. The sigmoid 1/(1+exp(−z)) turns it into probability q. The gradient of the loss in bits is (q−p)/ln 2. On real data, P is usually unknown and we estimate the loss on new examples.',
  ),
  pIsTheDistributionOfThe: localize(
    'P è la frequenza delle schede salve e perdute, nota in questo esempio. Q è la previsione del modello. L’entropia incrociata è la sorpresa media calcolata con Q sugli esiti di P. La divergenza KL misura l’eccesso rispetto all’entropia di P. Con logaritmi in base due si misura in bit.',
    'P is the frequency of saved and lost cards, known in this example. Q is the prediction of the model. Cross-entropy is the mean surprise calculated with Q on the outcomes of P. The KL divergence measures the excess over the entropy of P. With logarithms to base two it is measured in bits.',
  ),
  changeTheInitialConfidenceAndStart: localize(
    'Cambia la fiducia iniziale e avvia l’apprendimento. Guarda quale parte del costo rimane anche se il modello trova la probabilità giusta.',
    'Change the initial confidence and start learning. See what part of the cost remains even if the model finds the right probability.',
  ),
  ofTenCardsEightAreSaved: localize(
    'Nelle sere di vento forte otto schede su dieci si possono riparare. Due impiegati annunciano sempre che la scheda si salverà, ma con fiducia diversa. Il 60% e il 99% portano alla stessa scelta. Quando una scheda si perde, la seconda previsione costa molto di più.',
    'On evenings of strong wind eight cards in ten can be repaired. Two assistants always announce that the card will be saved, but with different confidence. 60% and 99% lead to the same choice. When a card is lost, the second prediction costs much more.',
  ),
  areTwoCorrectPredictionsEquallyGood: localize(
    'Due previsioni giuste valgono lo stesso?',
    'Are two correct predictions equally good?',
  ),
  learningInBits: localize('Imparare in bit', 'Learning in bits'),
  mackay39MurphyI8: localize(
    'MacKay § 39.3 · Murphy I §§ 8.4 e 11.2 · Murphy II § 15.2',
    'MacKay § 39.3 · Murphy I §§ 8.4 and 11.2 · Murphy II § 15.2',
  ),
  theGapIsNegativeSoThe: localize(
    'Lo scarto è negativo, quindi il gradiente è negativo. Sottraendolo aumenti il peso.',
    'The residual is negative, so the gradient is negative. Subtracting it increases the weight.',
  ),
  itRises: localize('Aumenta', 'It rises'),
  itStaysTheSame2: localize('Resta identico', 'It stays the same'),
  itFalls: localize('Diminuisce', 'It falls'),
  theEstimateIsTooLowAnd: localize(
    'La stima è troppo bassa e x è positivo. Con un piccolo passo come cambia w?',
    'The estimate is too low and x is positive. With a small step, how does w change?',
  ),
  thisLossIsInSquareDigits: localize(
    'Questa perdita è il quadrato di un numero di cifre. Per interpretarla come costo informativo occorre un modello del rumore e una precisione di lettura. La prossima lezione parte direttamente dalle probabilità.',
    'This loss is the square of a number of digits. To interpret it as an information cost we need a noise model and a reading precision. The next lesson starts directly from probabilities.',
  ),
  isThePredictionAndYThe: localize(
    'ŷ è la previsione e y il conteggio. Il quadrato rende costosi gli scarti grandi. Il gradiente è la pendenza della perdita rispetto al peso. η, il tasso di apprendimento, decide la lunghezza del passo. Qui usiamo un esempio alla volta.',
    'ŷ is the prediction and y the count. Squaring makes large errors expensive. The gradient measures the slope of the loss with respect to the weight. The learning rate η controls the length of the step. Here we use one example at a time.',
  ),
  wxLY2WW: localize(
    'ŷ = wx     L = (ŷ − y)² / 2     w nuovo = w − η(ŷ − y)x',
    'ŷ = wx     L = (ŷ − y)² / 2     w′ = w − η(ŷ − y)x',
  ),
  followTheFirstExampleUntilThe: localize(
    'Segui il primo esempio fino alla correzione del peso. Poi confronta due velocità di apprendimento sullo stesso esempio.',
    'Follow the first example until the weight changes. Then compare two learning rates on the same example.',
  ),
  aLineSendsAHundredZeros: localize(
    'Ogni sera una linea telegrafica trasmette cento zeri e si contano le cifre arrivate alterate. La regola suppone che ogni grado x di vento ne guasti lo stesso numero w. Nella prima sera, con vento di forza 2, se ne contano sei. Con w uguale a uno se ne prevedevano due.',
    'Every evening a telegraph line transmits a hundred zeros, and the digits that arrive altered are counted. The rule supposes that every degree x of wind spoils the same number w of them. On the first evening, with wind of force 2, six are counted. With w equal to one, two were predicted.',
  ),
  howDoYouCorrectANumerical: localize(
    'Come si corregge una previsione numerica?',
    'How do you correct a numerical prediction?',
  ),
  aLineThatLearns: localize('La retta che impara', 'A line that learns'),
  with50RandomBitFlipsBoth: localize(
    'Con inversioni casuali al 50% entrambe le letture sono ugualmente probabili per ciascuno stato del motore.',
    'With 50% random bit flips, both readings are equally likely for each engine state.',
  ),
  whenItAlwaysWorks: localize('Quando funziona sempre', 'When it always works'),
  whenItFlipsAtRandomHalf: localize(
    'Quando inverte una volta su due a caso',
    'When it flips at random half the time',
  ),
  whenItAlwaysFlips: localize('Quando inverte sempre', 'When it always flips'),
  whenDoesTheIndicatorGiveNo: localize(
    'Quando la spia non dà alcuna informazione?',
    'When does the indicator give no information?',
  ),
  aVariableCanBeUsefulEven: localize(
    'Una variabile può essere utile anche se indica una relazione inversa. In un albero possiamo misurare in bit quanto ci aiuta una domanda.',
    'A variable can be useful even if it indicates an inverse relationship. In a tree we can measure in bits how much a question helps us.',
  ),
  xIsTheEngineAndY: localize(
    'X è il motore e Y la spia. H(X | Y) è l’incertezza che rimane in media quando conosci Y. La differenza è l’informazione mutua. Qui i due stati sono equiprobabili e le inversioni sono simmetriche, quindi I = 1 − H₂(p).',
    'X is the engine and Y is the indicator. H(X ∣ Y) is the uncertainty that remains on average once you know Y. The difference is the mutual information. Here the two states are equally likely and the flips are symmetric, so I = 1 − H₂(p).',
  ),
  try1050And100Reversals: localize(
    'Prova il 10%, il 50% e il 100% di inversioni. Confronta quanto sai prima e dopo aver guardato la spia.',
    'Try 10%, 50% and 100% flips. Compare how much you know before and after looking at the indicator.',
  ),
  anEngineRunsHalfTheTime: localize(
    'Un motore è acceso per metà del tempo. Una spia segnala il suo stato, ma a volte lo inverte. Se la spia sbaglia sempre, puoi comunque usarla. Basta leggere il significato opposto.',
    'An engine runs half the time. An indicator reports its state, but sometimes shows the opposite. If the indicator is always wrong you can still use it. Just read it the other way round.',
  ),
  whatDoesAMachineSIndicator: localize(
    'Quanto rivela la spia di un macchinario?',
    'What does a machine’s indicator light reveal?',
  ),
  mutualInformation: localize('Informazione mutua', 'Mutual information'),
  mackayChs19And11: localize(
    'MacKay capp. 1, 9 e 11 · Murphy II § 5.3',
    'MacKay chs. 1, 9 and 11 · Murphy II § 5.3',
  ),
  twoOutOfThreeCorrectCopies: localize(
    'Due copie corrette su tre bastano. Se due sono invertite, il voto è sbagliato.',
    'Two out of three correct copies are enough. If two are reversed, the vote is wrong.',
  ),
  three: localize('Tre', 'Three'),
  two: localize('Due', 'Two'),
  one: localize('Una', 'One'),
  withThreeCopiesHowManyBit: localize(
    'Con tre copie, quante inversioni puoi sempre correggere a maggioranza?',
    'With three copies, how many bit flips can you always correct?',
  ),
  toProtectABitYouSent: localize(
    'Per proteggere un bit hai inviato tre bit. La compressione elimina ridondanza prevedibile, la protezione del canale ne introduce di controllata.',
    'To protect one bit you sent three. Compression removes predictable redundancy, channel protection adds redundancy in a controlled way.',
  ),
  ifTheThreeBitFlipsAre: localize(
    'Se le tre inversioni sono indipendenti e ciascuna ha probabilità p, gli errori decisivi sono due oppure tre. Due inversioni possono colpire tre coppie diverse. Tutte e tre insieme hanno probabilità p³.',
    'If the three bit flips are independent and each has probability p, the decisive errors are two or three. Two bit flips can affect three different pairs. All three together have probability p³.',
  ),
  pFinalError3p1P: localize('P(errore finale) = 3p²(1−p) + p³', 'P(final error) = 3p²(1−p) + p³'),
  changeWhichCopiesGetCorruptedFollow: localize(
    'Cambia le copie disturbate. Segui prima un errore, poi due. Cerca il punto in cui la maggioranza diventa ingannevole.',
    'Change which copies get corrupted. Follow one error, then two. When does a majority vote become misleading?',
  ),
  aSensorSends1ToSay: localize(
    'Un sensore invia 1 per dire che una porta è aperta. Un disturbo può trasformarlo in 0. Se lo stesso segnale viaggia tre volte, il destinatario può scegliere la risposta più frequente.',
    'A sensor sends 1 to say that a door is open. Noise can turn it into 0. If the same signal is sent three times, the recipient can choose the most frequent answer.',
  ),
  canYouRecoverASignalAfter: localize(
    'Come recuperi un segnale che si è capovolto?',
    'Can you recover a signal after a bit flip?',
  ),
  aNoisyChannel: localize('Il canale rumoroso', 'A noisy channel'),
  mackay32And62: localize(
    'MacKay §§ 3.2 e 6.2 · Murphy I § 6.1.4 · Murphy II § 5.2.4',
    'MacKay §§ 3.2 and 6.2 · Murphy I § 6.1.4 · Murphy II § 5.2.4',
  ),
  theEntropyOfTheSingleFrequencies: localize(
    'L’entropia delle frequenze singole è uguale. Cambiano le transizioni, quindi le previsioni del modello con memoria.',
    'The entropy of the single frequencies is the same. The transitions differ, and with them the predictions of the model with memory.',
  ),
  theModelUsesThePreviousSymbol: localize(
    'Il modello usa il simbolo precedente',
    'The model uses the previous symbol',
  ),
  zeroCostsLess: localize('Lo zero pesa meno', 'Zero costs less'),
  theSymbolCountChanges: localize('Cambia il numero di simboli', 'The symbol count changes'),
  whyDoesTheOrderCountEven: localize(
    'Perché l’ordine conta, anche con lo stesso numero di zeri e di uni?',
    'Why does the order matter, even with the same number of zeros and ones?',
  ),
  theRecipientKnowsTheLengthAnd: localize(
    'Il destinatario conosce la lunghezza e la regola. Per ogni prefisso mostriamo il codice che lo chiude in quel momento. Il numero intero di bit può superare il costo ideale, e una previsione inadatta può allungare il messaggio.',
    'The recipient knows the length and the rule. For each prefix we show the code that closes it at that point. The whole number of bits can exceed the ideal cost, and an unsuitable prediction can lengthen the message.',
  ),
  qIsThePredictionMadeBefore: localize(
    'q è la previsione fatta prima di leggere il simbolo. Dopo ciascun 0 o 1 contiamo separatamente gli esiti successivi. Partiamo con un conteggio virtuale per esito, la regola di Laplace. La codifica aritmetica restringe un intervallo in proporzione alla probabilità osservata. Un codice binario individua un intervallo ancora più piccolo al suo interno.',
    'q is the prediction made before reading the symbol. After each 0 or 1 we count separately the outcomes that follow. We start with one virtual count per outcome, Laplace’s rule. Arithmetic coding narrows an interval in proportion to the probability of the symbol observed. A binary code picks out a still smaller interval inside it.',
  ),
  idealCostSumOfLogQ: localize(
    'Costo ideale = somma di −log₂ q(simbolo | passato)',
    'Ideal cost = sum of −log₂ q(symbol ∣ past)',
  ),
  compareAlternatingAndShuffledAtThe: localize(
    'Confronta Alternata e Mescolata alla fine della sequenza. Entrambe contengono sei zeri e sei uni. Premi Decodifica per controllare che ogni simbolo sia tornato al suo posto.',
    'Compare Alternating and Shuffled at the end of the sequence. Each contains six zeros and six ones. Press Decode to check that each symbol returns to its original position.',
  ),
  aLampTurnsOnAndOff: localize(
    'Una lampada si accende e si spegne. Scrivi 1 quando è accesa e 0 quando è spenta. Se l’alternanza è regolare puoi prevedere il prossimo segnale osservando l’ultimo. Anche un ricevitore lontano può imparare la stessa regola.',
    'A lamp turns on and off. Write 1 when it is on and 0 when it is off. If the alternation is regular you can predict the next signal by looking at the last. A distant receiver can learn the same rule.',
  ),
  doTwelveSymbolsAlwaysRequireTwelve: localize(
    'Dodici simboli richiedono sempre dodici bit?',
    'Do twelve symbols always require twelve bits?',
  ),
  predictionAndCompression: localize('Prevedere per comprimere', 'Prediction and compression'),
  relayExplanation: localize(
    'Il relè è scattato 8 volte all’asciutto e 6 sotto la pioggia. Le prove compatibili con lo scatto sono 14.',
    'The relay tripped 8 times in dry conditions and 6 times in rain. Fourteen trials are consistent with a signal.',
  ),
  value6OutOf14: localize('6 su 14', '6 out of 14'),
  value8OutOf14: localize('8 su 14', '8 out of 14'),
  value8OutOf80: localize('8 su 80', '8 out of 80'),
  relayQuiz: localize(
    'Nella prova iniziale, con 80 casi asciutti e 20 di pioggia, quale frazione degli scatti avviene all’asciutto?',
    'With 80 dry trials and 20 rainy trials, what fraction of the signals come from dry trials?',
  ),
  aProbabilisticClassifierUsesObservedClues: localize(
    'Un classificatore probabilistico usa gli indizi osservati per aggiornare il peso delle possibili classi.',
    'A probabilistic classifier uses observed clues to update the probability of each possible class.',
  ),
  relayRule: localize(
    'La barra si legge «sapendo che». A indica una prova asciutta, R lo scatto del relè. Una volta osservato lo scatto, la verosimiglianza di A è la probabilità che il relè scatti in una prova asciutta. Per trovare la probabilità di A dopo la lettura, contiamo fra tutti gli scatti quelli avvenuti all’asciutto.',
    'Read the bar as “given”. A denotes a dry trial, R a relay signal. For an observed signal, the likelihood of each weather hypothesis is the probability of a signal under that hypothesis. To infer the weather, count the dry trials among all the signals.',
  ),
  relayFormula: localize('P(A ∣ R) = P(R ∣ A) P(A) / P(R)', 'P(A ∣ R) = P(R ∣ A) P(A) / P(R)'),
  relayPrompt: localize(
    'Conta gli scatti in ciascun ramo. Porta le prove asciutte da 80 a 70 e confronta le quote di A e B fra gli scatti.',
    'Count the signals on each branch. Reduce the dry trials from 80 to 70 and compare the shares of A and B among the signals.',
  ),
  relayBench: localize(
    'Sul banco di Vesper-3 si provano i relè di Helion-9. Nelle 80 prove asciutte il contatto scatta una volta su dieci, nelle 20 prove di pioggia tre volte su dieci. Dal registro si estrae a caso la scheda di uno scatto.',
    'Vesper-3 tests the relays of Helion-9. The contact trips in one in ten of the 80 dry trials and three in ten of the 20 rainy trials. One record is drawn at random from the trials that produced a signal.',
  ),
  relayQuestion: localize(
    'Quando il relè scatta, è più probabile che piova o che sia asciutto?',
    'When the relay trips, is rain or dry weather more likely?',
  ),
  bayesRule: localize('La regola di Bayes', 'Bayes’s rule'),
  youAlreadyKnowTheNextOutcome: localize(
    'Conosci già il prossimo esito. Nessuna domanda è necessaria.',
    'You already know the next outcome. No question is required.',
  ),
  infinite: localize('Infinita', 'Infinite'),
  aCoinAlwaysLandsHeadsWhat: localize(
    'Una moneta mostra sempre testa. Qual è la sua entropia?',
    'A coin always lands heads. What is its entropy?',
  ),
  theProbabilityDescribesWhatMightHappen: localize(
    'La probabilità descrive ciò che potrebbe accadere. L’entropia riassume quanto resta da indovinare. In un classificatore con due classi vale lo stesso ragionamento.',
    'The probability describes what might happen. Entropy summarises what remains to be guessed. The same reasoning applies to a classifier with two classes.',
  ),
  hIsEntropyMultiplyTheSurprise: localize(
    'H è l’entropia. Moltiplica la sorpresa di ciascun esito per la sua probabilità e somma. Un esito impossibile contribuisce zero alla media. La curva raggiunge 1 bit quando testa e croce sono equiprobabili.',
    'H is entropy. Multiply the surprise of each outcome by its probability, then add. An impossible outcome contributes zero to the average. The curve reaches 1 bit when heads and tails are equally likely.',
  ),
  setTheProbabilityOfHeadsTo: localize(
    'Sposta la probabilità di testa al 50%, poi al 95%. Confronta la sorpresa della singola croce con la media su molti lanci.',
    'Set the probability of heads to 50%, then to 95%. Compare the surprise of tails with the average over many tosses.',
  ),
  oneCoinAlmostAlwaysLandsHeads: localize(
    'Una moneta dà quasi sempre testa. La croce ti sorprende molto, ma la vedi raramente. Per misurare l’incertezza prima del lancio bisogna tenere conto di entrambi gli esiti e di quanto spesso si presentano.',
    'One coin almost always lands heads. Tails may be a huge surprise, yet on most tosses you learn very little. How do you weigh the two outcomes?',
  ),
  whichCoinIsHarderToPredict: localize(
    'Quale moneta è più difficile da prevedere?',
    'Which coin is harder to predict?',
  ),
  surpriseAndEntropy: localize('Sorpresa ed entropia', 'Surprise and entropy'),
  fourHalvingsTakeYouFrom16: localize(
    'Con quattro dimezzamenti si passa da 16 a 8, poi a 4, a 2 e infine a 1.',
    'Four halvings take you from 16 to 8, then 4, then 2 and finally 1.',
  ),
  howManyBalancedQuestionsSufficeFor: localize(
    'Se i cassetti equiprobabili fossero 16, quante domande bilanciate basterebbero?',
    'How many balanced questions suffice for 16 equally likely drawers?',
  ),
  aDecisionTreeWorksInMuch: localize(
    'Un albero di decisione fa qualcosa di simile. Cerca una domanda che riduca molto l’incertezza sulle risposte.',
    'A decision tree works in much the same way. It looks for a question that removes as much uncertainty as possible.',
  ),
  theLetterPIsTheProbability: localize(
    'La lettera p indica la probabilità assegnata all’esito prima di osservarlo. Il logaritmo in base due conta quanti dimezzamenti servono per passare da 1 a p. Un esito con probabilità 1/8 vale 3 bit. Ogni risposta qui vale un bit perché elimina esattamente metà delle alternative equiprobabili.',
    'The letter p is the probability assigned to the outcome before you observe it. The base-two logarithm counts the halvings needed to get from 1 to p. An outcome with probability 1/8 costs 3 bits. Every answer here is worth one bit because it rules out exactly half of the equally likely alternatives.',
  ),
  surpriseLogP: localize('Sorpresa = −log₂ p', 'Surprise = −log₂ p'),
  chooseADrawerAndPressStep: localize(
    'Scegli un cassetto e premi Passo. Prima di ogni risposta prova a dire quanti cassetti resteranno. Poi cambia nascondiglio.',
    'Choose a drawer and press Step. Before each answer, predict how many drawers will remain. Then hide the key somewhere else.',
  ),
  youHaveEightIdenticalDrawersAnd: localize(
    'Hai otto cassetti identici e una sola chiave. Una persona sa dov’è e può rispondere solo sì o no. Chiedi se la chiave è in un cassetto con numero maggiore di quattro. Dopo la risposta restano quattro possibilità.',
    'You have eight identical drawers and one key. Someone knows where it is and can only answer yes or no. Ask whether the key is in a drawer numbered above four. After the answer four possibilities remain.',
  ),
  whichDrawerHoldsTheKey: localize(
    'Quale cassetto contiene la chiave?',
    'Which drawer holds the key?',
  ),
  theFirstBit: localize('Il primo bit', 'The first bit'),
  followTheSignalAndTheGradient: localize(
    'Segui il segnale e il gradiente in una rete. Genera una sequenza a partire dalle probabilità apprese.',
    'Follow the signal and the gradient through a network. Generate a sequence from the probabilities learnt.',
  ),
  whereDoesTheNextPredictionCome: localize(
    'Come nasce la previsione successiva?',
    'Where does the next prediction come from?',
  ),
  neuralNetworksAndGeneration: localize(
    'Reti neurali e generazione',
    'Neural networks and generation',
  ),
  networks: localize('Reti', 'Networks'),
  formGroupsCombineCluesAlongA: localize(
    'Forma gruppi, combina indizi lungo un grafo e scopri quando un modello impara a memoria.',
    'Form groups, combine clues along a graph, and find out when a model learns by heart.',
  ),
  whatStructureLiesHiddenInThe: localize(
    'Quale struttura si nasconde nei dati?',
    'What structure lies hidden in the data?',
  ),
  clustersGraphsAndComplexity: localize(
    'Gruppi, grafi e complessità',
    'Clusters, graphs and complexity',
  ),
  structures: localize('Strutture', 'Structures'),
  moveALineComparePredictionsAnd: localize(
    'Muovi una retta, confronta due previsioni e scegli come dividere i dati in un albero.',
    'Move a line, compare two predictions and choose how to split the data in a tree.',
  ),
  howDoesAMachineLearnFrom: localize(
    'Come impara una macchina dai suoi errori?',
    'How does a machine learn from its mistakes?',
  ),
  modelsAndPredictions: localize('Modelli e previsioni', 'Models and predictions'),
  models: localize('Modelli', 'Models'),
  flipBitsInTransitMeasureHow: localize(
    'Altera i bit durante il viaggio. Misura quanto il segnale ricevuto rivela di quello originale.',
    'Flip bits in transit. Measure how much the receiver can still learn.',
  ),
  canYouTrustANoisyMessage: localize(
    'Puoi fidarti di un messaggio disturbato?',
    'Can you trust a noisy message?',
  ),
  communicationAndNoise: localize('Comunicazione e rumore', 'Communication and noise'),
  channels: localize('Canali', 'Channels'),
  updateAPredictionUsingBayesRule: localize(
    'Aggiorna una previsione con Bayes. Usa ciò che hai imparato per inviare un messaggio più corto.',
    'Update a prediction using Bayes’s rule. Use what you learn to send a shorter message.',
  ),
  whatCanYouLearnFromA: localize(
    'Quanto puoi imparare da un indizio?',
    'What can you learn from a clue?',
  ),
  inferenceAndCompression: localize('Inferenza e compressione', 'Inference and compression'),
  inference: localize('Inferenza', 'Inference'),
  countTheChoicesThenTryA: localize(
    'Conta le scelte, poi prova una moneta sbilanciata. Scoprirai che cosa misura un bit.',
    'Count the choices, then try a biased coin. See how the probability of an outcome determines its surprise.',
  ),
  howManyQuestionsDoYouNeed: localize(
    'Quante domande servono per trovare una chiave?',
    'How many questions do you need to find a key?',
  ),
  informationAndProbability: localize('Informazione e probabilità', 'Information and probability'),
  foundations: localize('Fondamenti', 'Foundations'),
};
