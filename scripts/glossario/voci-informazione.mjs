// Voci dei capitoli 1–5. Ogni riga: identificatore, titoli, simbolo, sezioni, voci vicine, testo, didascalia.
// Le sezioni sono scritte capitolo#ancora. La prima è quella che introduce il termine.
export const measures = [
  [
    'sorgente',
    ['Sorgente', 'Source'],
    'X',
    'informazione#mneme informazione#entropia',
    'entropia tipica markov',
    [
      'Una sorgente è un modello che assegna probabilità alle successioni di simboli. A Helion-9 i simboli sono due, pioggia e sole. Il registro conserva una delle successioni possibili. Se conoscere il passato non cambia le probabilità del prossimo simbolo, la sorgente si dice senza memoria.',
      'A source is a model that assigns probabilities to strings of symbols. At Helion-9 the two symbols stand for rain and sunshine. The register records one possible string. If knowing the past leaves the probabilities of the next symbol unchanged, the source is memoryless.',
    ],
    [
      'La sorgente emette una cifra al giorno. L’uno segna la pioggia.',
      'The source emits one digit a day. One marks rain.',
    ],
  ],
  [
    'bit',
    ['Bit', 'Bit'],
    'log₂ N',
    'informazione#bit informazione#sorpresa',
    'sorpresa entropia deciban',
    [
      'Quantità di informazione fornita dalla risposta a una domanda i cui due esiti sono ugualmente probabili. Per individuare un caso fra N equiprobabili ne occorrono log₂ N.',
      'The amount of information given by the answer to a question whose two outcomes are equally probable. Finding one case among N equiprobable ones takes log₂ N of them.',
    ],
  ],
  [
    'sorpresa',
    ['Sorpresa', 'Surprise'],
    '−log₂ p',
    'informazione#sorpresa testo#costo',
    'bit entropia incrociata',
    [
      'Costo ideale in bit di un esito al quale la previsione assegnava probabilità p. Un esito certo non sorprende. A ogni dimezzamento della probabilità la sorpresa cresce di un bit.',
      'The ideal cost in bits of an outcome to which the prediction gave probability p. A certain outcome does not surprise. At each halving of the probability the surprise grows by one bit.',
    ],
    [
      'Probabilità da 1/2 a 1/32 e sorprese da 1 a 5 bit.',
      'Probabilities from 1/2 to 1/32 and surprises from 1 to 5 bits.',
    ],
  ],
  [
    'entropia',
    ['Entropia di Shannon', 'Shannon entropy'],
    'H(X)',
    'informazione#entropia informazione#lettura generazione#ritmo',
    'sorpresa sorgente entropia-condizionata entropia-fisica',
    [
      'Media delle sorprese, ciascuna contata secondo la propria probabilità. È il minor numero di cifre binarie per simbolo con cui si possa trascrivere in media una sorgente senza perderne nulla.',
      'The mean of the surprises, each counted by its own probability. It is the smallest number of binary digits per symbol with which a source can on average be written down without loss.',
    ],
    [
      'Ogni colonna è p per −log₂ p. I quattro esiti con probabilità 1/2, 1/4, 1/8 e 1/8 danno in tutto 1,75 bit.',
      'Each column is p times −log₂ p. The four outcomes with probabilities 1/2, 1/4, 1/8 and 1/8 give 1.75 bits in all.',
    ],
  ],
  [
    'microstato',
    ['Microstato e macrostato', 'Microstate and macrostate'],
    'Ω',
    'informazione#microstati',
    'entropia-fisica entropia bit',
    [
      'Il microstato è la disposizione completa di un sistema, il macrostato ciò che se ne legge da fuori. Il numero Ω dei microstati compatibili con una lettura si chiama molteplicità.',
      'The microstate is the complete arrangement of a system, the macrostate what is read of it from outside. The number Ω of microstates compatible with a reading is called multiplicity.',
    ],
    [
      'Sei righe per sei microstati. In ognuna due magneti su quattro puntano in alto, e la lettura è la stessa.',
      'Six rows for six microstates. In each, two magnets of four point up, and the reading is the same.',
    ],
  ],
  [
    'entropia-fisica',
    ['Entropia di Boltzmann e Gibbs', 'Boltzmann and Gibbs entropy'],
    'S = k ln Ω',
    'informazione#equilibrio inferenza#equilibrio',
    'microstato entropia energia-libera',
    [
      'Misura fisica di quanti microstati rimangano possibili quando si conosce il solo macrostato. Differisce dall’entropia di Shannon per la costante di Boltzmann e per la base del logaritmo.',
      'A physical measure of how many microstates remain possible when only the macrostate is known. It differs from Shannon entropy by Boltzmann’s constant and by the base of the logarithm.',
    ],
    [
      'Quattro magneti, secondo il numero di quelli che puntano in alto. La lettura centrale ha sei microstati.',
      'Four magnets, by the number of those pointing up. The central reading has six microstates.',
    ],
  ],
  [
    'tipica',
    ['Sequenza tipica', 'Typical sequence'],
    '2ᴺᴴ',
    'informazione#compressione',
    'sorgente entropia prefisso',
    [
      'Sequenza lunga nella quale gli esiti compaiono con frequenze vicine alle loro probabilità. Le sequenze tipiche di N simboli sono circa 2 elevato a N H, e quasi tutta la probabilità si raccoglie su di esse.',
      'A long sequence in which the outcomes appear with frequencies close to their probabilities. The typical sequences of N symbols number about 2 to the power N H, and almost all the probability gathers on them.',
    ],
    [
      'Cento giorni di Helion-9 con una sola pioggia. La sequenza costa 8,08 bit, contro i cento di una trascrizione cifra per cifra.',
      'A hundred days of Helion-9 with a single rain. The sequence costs 8.08 bits, against the hundred of a digit-by-digit record.',
    ],
  ],
  [
    'prob',
    ['Probabilità', 'Probability'],
    'P(A)',
    'informazione#laboratorio mathematica#probabilita',
    'condizionata sorpresa densita',
    [
      'Peso fra zero e uno attribuito a un evento. I pesi di esiti che si escludono a vicenda, e fra i quali uno deve verificarsi, hanno somma uno.',
      'A weight between zero and one given to an event. The weights of outcomes that exclude one another, one of which must occur, sum to one.',
    ],
    [
      'Tre esiti incompatibili si dividono una massa unitaria.',
      'Three mutually exclusive outcomes share a mass of one.',
    ],
  ],
  [
    'mutua',
    ['Informazione mutua', 'Mutual information'],
    'I(X; Y)',
    'informazione#canale comunicazione#spia curiosita#indizio',
    'entropia-condizionata canale capacita kl',
    [
      'Riduzione media dell’incertezza su X quando si conosce Y. È simmetrica e non è mai negativa, benché un singolo indizio possa accrescere il dubbio.',
      'The average reduction of the uncertainty about X when Y is known. It is symmetric and never negative, although a single clue can increase the doubt.',
    ],
    [
      'Un canale simmetrico che sbaglia una volta su dieci. I due segmenti celesti sono la parte comune alle due entropie.',
      'A symmetric channel that errs once in ten. The two blue segments are the part common to both entropies.',
    ],
  ],
  [
    'incrociata',
    ['Entropia incrociata', 'Cross-entropy'],
    'H(P, Q)',
    'informazione#modelli apprendimento#colore testo#costo',
    'kl sorpresa perplessita massima',
    [
      'Sorpresa media di chi prevede con Q mentre gli esiti seguono P. Si stima facendo la media di −log₂ Q su dati di prova, ed è il costo con cui si addestrano quasi tutti i modelli del libro.',
      'The mean surprise of whoever predicts with Q while the outcomes follow P. It is estimated by averaging −log₂ Q over test data, and it is the cost with which almost all the models of the book are trained.',
    ],
    [
      'P = (3/4, 1/4), Q uniforme. All’entropia di P si aggiunge la distanza, e insieme fanno un bit.',
      'P = (3/4, 1/4), Q uniform. The distance is added to the entropy of P, and together they make one bit.',
    ],
  ],
  [
    'kl',
    ['Divergenza di Kullback e Leibler', 'Kullback–Leibler divergence'],
    'KL(P ∥ Q)',
    'informazione#modelli sintesi#prezzo',
    'incrociata energia-libera vae fisher-rao',
    [
      'Costo medio che si aggiunge quando si prevede con Q una sorgente che segue P. Vale zero soltanto se le due distribuzioni coincidono. Scambiando P e Q il valore in generale cambia.',
      'The mean cost added when a source that follows P is predicted with Q. It is zero only if the two distributions coincide. Exchanging P and Q in general changes the value.',
    ],
    [
      'P = (1/2, 1/4, 1/8, 1/8) davanti a Q uniforme. La distanza vale un quarto di bit.',
      'P = (1/2, 1/4, 1/8, 1/8) in front of a uniform Q. The distance is a quarter of a bit.',
    ],
  ],
];
export const beliefs = [
  [
    'condizionata',
    ['Probabilità condizionata', 'Conditional probability'],
    'P(A ∣ B)',
    'inferenza#condizione',
    'prob bayes indipendenza',
    [
      'Probabilità di A fra i soli casi nei quali B si è verificato. Si ottiene dividendo la probabilità di A e B insieme per quella di B.',
      'The probability of A among only those cases in which B has occurred. It is obtained by dividing the probability of A and B together by that of B.',
    ],
    [
      'Cento collaudi. Nelle venti prove bagnate il relè scatta sei volte, nelle ottanta asciutte otto.',
      'A hundred trials. In the twenty wet ones the relay gives the signal six times, in the eighty dry ones eight.',
    ],
  ],
  [
    'prior',
    ['Probabilità a priori', 'Prior probability'],
    'P(H)',
    'inferenza#regola inferenza#laboratorio',
    'posteriore bayes verosimiglianza',
    [
      'Probabilità di un’ipotesi prima di considerare l’osservazione in esame. Il medesimo segnale conduce a conclusioni diverse in luoghi dove l’ipotesi era più o meno credibile in partenza.',
      'The probability of a hypothesis before the observation at hand is considered. The same signal leads to different conclusions in places where the hypothesis was more or less credible to begin with.',
    ],
    [
      'La probabilità della pioggia al banco di prova e nelle tre stazioni.',
      'The probability of rain at the test bench and at the three stations.',
    ],
  ],
  [
    'verosimiglianza',
    ['Verosimiglianza', 'Likelihood'],
    'P(O ∣ H)',
    'inferenza#regola inferenza#limiti',
    'posteriore massima deciban',
    [
      'Probabilità che un’ipotesi assegnava all’osservazione raccolta, considerata al variare dell’ipotesi. I valori relativi a ipotesi diverse possono non avere somma uno.',
      'The probability that a hypothesis gave to the observation collected, considered as the hypothesis varies. The values for different hypotheses need not sum to one.',
    ],
    [
      'Lo scatto R aveva probabilità 0,1 con il tempo asciutto e 0,3 con la pioggia.',
      'The signal R had probability 0.1 in dry weather and 0.3 in the rain.',
    ],
  ],
  [
    'posteriore',
    ['Probabilità a posteriori', 'Posterior probability'],
    'P(H ∣ O)',
    'inferenza#regola inferenza#inchiesta',
    'prior verosimiglianza bayes marginale',
    [
      'Probabilità di un’ipotesi dopo l’osservazione. È proporzionale al prodotto della probabilità a priori per la verosimiglianza, e può servire da probabilità a priori per l’osservazione seguente.',
      'The probability of a hypothesis after the observation. It is proportional to the product of the prior and the likelihood, and it can serve as the prior for the next observation.',
    ],
  ],
  [
    'bayes',
    ['Regola di Bayes', 'Bayes’s rule'],
    'P(H ∣ O) = P(O ∣ H) P(H) / P(O)',
    'inferenza#regola inferenza#lettura',
    'condizionata posteriore prior marginale kalman',
    [
      'Relazione fra le due letture di una probabilità congiunta. Permette di risalire dall’effetto osservato alle cause che avrebbero potuto produrlo.',
      'The relation between the two readings of a joint probability. It lets one go back from the observed effect to the causes that could have produced it.',
    ],
    [
      'Cento prove divise prima per tempo e poi per segnale. Degli scatti, otto vengono dall’asciutto e sei dalla pioggia.',
      'A hundred trials divided first by weather and then by signal. Of the signals, eight come from dry weather and six from rain.',
    ],
  ],
  [
    'deciban',
    ['Peso dell’evidenza', 'Weight of evidence'],
    'log₂ P(O ∣ H) / P(O ∣ K)',
    'inferenza#bit',
    'verosimiglianza bit posteriore',
    [
      'Logaritmo del rapporto fra le probabilità che due ipotesi assegnavano alla medesima osservazione. I pesi di osservazioni indipendenti si sommano. Turing e i suoi colleghi li misuravano in deciban, decimi di un’unità in base dieci.',
      'The logarithm of the ratio between the probabilities that two hypotheses gave to the same observation. The weights of independent observations add. Turing and his colleagues measured them in decibans, tenths of a unit in base ten.',
    ],
    [
      'Lo scatto era tre volte più probabile con la pioggia, e pesa 1,585 bit a suo favore.',
      'The signal was three times more probable in the rain, and weighs 1.585 bits in its favour.',
    ],
  ],
  [
    'indipendenza',
    ['Indipendenza condizionata', 'Conditional independence'],
    'X ⊥ Y ∣ Z',
    'inferenza#grafo curiosita#parete',
    'condizionata coperta-markov markov',
    [
      'Due variabili sono indipendenti dato un terzo elemento quando, noto questo, conoscere l’una non modifica la probabilità dell’altra. Prima di conoscerlo possono apparire legate.',
      'Two variables are independent given a third element when, once this is known, knowing one does not alter the probability of the other. Before it is known they may appear linked.',
    ],
    [
      'Il tempo X agisce sul segnale S soltanto attraverso l’ombrello O. Visto l’ombrello, il tempo non aggiunge nulla.',
      'The weather X acts on the signal S only through the umbrella O. Once the umbrella is seen, the weather adds nothing.',
    ],
  ],
  [
    'marginale',
    ['Marginalizzazione', 'Marginalization'],
    'P(O) = ∑ P(X, O)',
    'inferenza#grafo inferenza#regola',
    'posteriore condizionata prob',
    [
      'Somma delle probabilità congiunte su tutti i valori di una variabile che non si osserva. Il risultato è la probabilità dell’altra variabile da sola.',
      'The sum of the joint probabilities over all the values of a variable that is not observed. The result is the probability of the other variable alone.',
    ],
    [
      'Le due righe celesti sono pioggia e asciutto, le colonne con e senza ombrello. La riga verde contiene le somme 0,24 e 0,76.',
      'The two blue rows are rain and dry weather, the columns with and without umbrella. The green row holds the sums 0.24 and 0.76.',
    ],
  ],
  [
    'massima',
    ['Massima verosimiglianza', 'Maximum likelihood'],
    'arg max P(D ∣ θ)',
    'inferenza#limiti apprendimento#unita',
    'verosimiglianza incrociata fisher overfitting',
    [
      'Criterio che sceglie il parametro per il quale i dati raccolti sarebbero stati più probabili. Equivale a rendere minima la sorpresa media sui medesimi dati.',
      'A criterion that chooses the parameter under which the data collected would have been most probable. It is equivalent to making the mean surprise on those data as small as possible.',
    ],
    [
      'Verosimiglianza di p⁶(1 − p)¹⁴. Il massimo cade su 6/20.',
      'The likelihood p⁶(1 − p)¹⁴. The maximum falls on 6/20.',
    ],
  ],
  [
    'fisher',
    ['Informazione di Fisher', 'Fisher information'],
    'J(θ)',
    'inferenza#fisher-rao',
    'fisher-rao massima',
    [
      'Misura di quanto una distribuzione cambi al variare minimo di un parametro. Dove è grande, bastano poche osservazioni per distinguere due valori vicini.',
      'A measure of how much a distribution changes when a parameter varies slightly. Where it is large, few observations are enough to tell two close values apart.',
    ],
    [
      'Per una probabilità p vale 1/[p(1 − p)]. È minima al centro e cresce senza limite verso gli estremi.',
      'For a probability p it is 1/[p(1 − p)]. It is smallest at the centre and grows without limit towards the ends.',
    ],
  ],
  [
    'fisher-rao',
    ['Distanza di Fisher–Rao', 'Fisher–Rao distance'],
    'd(p, q)',
    'inferenza#fisher-rao',
    'fisher kl',
    [
      'Lunghezza del cammino più breve fra due distribuzioni, misurata con l’informazione di Fisher. Per una probabilità p si legge come il doppio di un angolo su un quarto di circonferenza.',
      'The length of the shortest path between two distributions, measured with Fisher information. For a probability p it can be read as twice an angle on a quarter of a circle.',
    ],
    [
      'Cinque punti percentuali presso l’estremo distano quasi tre volte più di cinque punti presso il centro.',
      'Five percentage points near the end are almost three times as far apart as five points near the centre.',
    ],
  ],
];
export const codes = [
  [
    'prefisso',
    ['Codice a prefisso', 'Prefix code'],
    '∑ 2⁻ˡ ≤ 1',
    'compressione#mesi',
    'huffman tipica aritmetica',
    [
      'Codice nel quale nessuna parola è l’inizio di un’altra. Si può leggere una cifra alla volta senza segni di separazione. Le lunghezze possibili soddisfano la disuguaglianza di Kraft.',
      'A code in which no word is the beginning of another. It can be read one digit at a time without separators. The possible lengths satisfy Kraft’s inequality.',
    ],
    [
      'Ogni parola sta in fondo a un ramo. L’altezza dei blocchi segue la probabilità 2 elevato a −l.',
      'Each word stands at the end of a branch. The height of the blocks follows the probability 2 to the power −l.',
    ],
  ],
  [
    'huffman',
    ['Codice di Huffman', 'Huffman code'],
    'H ≤ L < H + 1',
    'compressione#mesi',
    'prefisso entropia aritmetica',
    [
      'Codice a prefisso di lunghezza media minima. Si costruisce unendo ogni volta i due casi meno probabili in uno solo, finché ne resta uno.',
      'A prefix code of the least mean length. It is built by joining each time the two least probable cases into one, until a single one is left.',
    ],
    [
      'Quattro esiti con probabilità 1/2, 1/4, 1/8 e 1/8. La lunghezza media di 1,75 bit coincide qui con l’entropia.',
      'Four outcomes with probabilities 1/2, 1/4, 1/8 and 1/8. The mean length of 1.75 bits here coincides with the entropy.',
    ],
  ],
  [
    'entropia-condizionata',
    ['Entropia condizionata', 'Conditional entropy'],
    'H(X ∣ Y)',
    'compressione#lettura compressione#memoria informazione#canale',
    'entropia mutua markov ngramma',
    [
      'Incertezza media che resta su X quando Y è noto. Non supera mai l’entropia di X. La differenza fra le due è l’informazione mutua.',
      'The mean uncertainty left about X when Y is known. It never exceeds the entropy of X. The difference between the two is the mutual information.',
    ],
    [
      'Vocali e consonanti nelle ventimila lettere contate da Markov, 0,987 bit per lettera e 0,762 dopo avere veduto la precedente.',
      'Vowels and consonants in the twenty thousand letters counted by Markov, 0.987 bits per letter and 0.762 once the previous one is seen.',
    ],
  ],
  [
    'aritmetica',
    ['Codifica aritmetica', 'Arithmetic coding'],
    '−log₂ P(x₁ … xₙ)',
    'compressione#intervallo gpt#gemello',
    'huffman prefisso markov',
    [
      'Codifica che rappresenta un’intera sequenza con un punto di un intervallo. Ogni simbolo ne conserva una parte proporzionale alla propria probabilità. Il costo complessivo supera di due cifre al più la sorpresa della sequenza.',
      'A coding that represents a whole sequence by a point of an interval. Each symbol keeps a part of it proportional to its own probability. The overall cost exceeds the surprise of the sequence by two digits at most.',
    ],
  ],
  [
    'mdl',
    ['Lunghezza minima di descrizione', 'Minimum description length'],
    'L(M) + L(D ∣ M)',
    'compressione#regola strutture#ramo',
    'overfitting huffman parametro',
    [
      'Criterio che giudica un modello dalle cifre occorrenti per scrivere il modello stesso e, con il suo aiuto, i dati. Un modello più ricco conviene quando risparmia sui dati più di quanto costi.',
      'A criterion that judges a model by the digits needed to write the model itself and, with its help, the data. A richer model pays when it saves more on the data than it costs.',
    ],
    [
      'Per dodici lampade di cui una discorde, trascriverle tutte costa 13 bit. La regola con l’eccezione ne costa 9.',
      'For twelve lamps with one at odds, copying them all costs 13 bits. The rule with its exception costs 9.',
    ],
  ],
  [
    'markov',
    ['Catena di Markov', 'Markov chain'],
    'P(xₜ ∣ xₜ₋₁)',
    'compressione#lettura compressione#memoria generazione#contesto',
    'entropia-condizionata ngramma stato indipendenza hmm',
    [
      'Successione nella quale la probabilità del passo seguente dipende soltanto dallo stato presente. Una tabella con una riga per stato la descrive per intero.',
      'A sequence in which the probability of the next step depends only on the present state. A table with one row per state describes it in full.',
    ],
    [
      'Due stati con le probabilità di passare all’altro o di restare. La somma delle frecce uscenti è uno.',
      'Two states with the probabilities of moving to the other or of staying. The arrows that leave a state sum to one.',
    ],
  ],
];
export const lines = [
  [
    'canale',
    ['Canale simmetrico', 'Symmetric channel'],
    'P(Y ∣ X)',
    'comunicazione#controllo informazione#canale',
    'mutua capacita ripetizione rumore',
    [
      'Un canale è descritto dalla probabilità di ogni simbolo ricevuto per ciascun simbolo inviato. In quello binario simmetrico ogni cifra si inverte con la stessa probabilità p.',
      'A channel is described by the probability of each received symbol for every symbol sent. In the binary symmetric one each digit flips with the same probability p.',
    ],
    [
      'Le linee celesti conservano la cifra, quelle tratteggiate la invertono.',
      'The blue lines preserve the digit, the dashed ones flip it.',
    ],
  ],
  [
    'ripetizione',
    ['Codice a ripetizione', 'Repetition code'],
    '3p²(1 − p) + p³',
    'comunicazione#copie comunicazione#laboratorio',
    'controllo interlacciamento capacita distanza-hamming',
    [
      'Ogni cifra si invia più volte e si decide a maggioranza. Con tre copie si corregge un errore, al prezzo di una linea tre volte più lenta.',
      'Each digit is sent several times and the majority decides. With three copies one error is corrected, at the price of a line three times slower.',
    ],
  ],
  [
    'distanza-hamming',
    ['Distanza di Hamming', 'Hamming distance'],
    'd(x, y)',
    'comunicazione#laboratorio comunicazione#posizione',
    'ripetizione controllo',
    [
      'Numero delle posizioni nelle quali due parole di uguale lunghezza differiscono. Un codice le cui parole distano almeno 2t + 1 corregge fino a t errori.',
      'The number of positions in which two words of equal length differ. A code whose words are at least 2t + 1 apart corrects up to t errors.',
    ],
    [
      'Le otto parole di tre cifre stanno sui vertici di un cubo. Da 000 a 111 si percorrono tre spigoli.',
      'The eight words of three digits stand on the vertices of a cube. From 000 to 111 one travels along three edges.',
    ],
  ],
  [
    'controllo',
    ['Codice di Hamming', 'Hamming code'],
    '(11, 7)',
    'comunicazione#posizione comunicazione#controllo',
    'distanza-hamming ripetizione xor',
    [
      'Codice che aggiunge alcune cifre di controllo, ciascuna uguale alla parità di un gruppo di posizioni. I controlli falliti, letti insieme, compongono il numero della posizione errata.',
      'A code that adds some check digits, each equal to the parity of a group of positions. The failed checks, read together, make up the number of the wrong position.',
    ],
  ],
  [
    'interlacciamento',
    ['Interlacciamento', 'Interleaving'],
    'ABCABC…',
    'comunicazione#rischio',
    'ripetizione canale',
    [
      'Disposizione che allontana nel tempo le copie di uno stesso segnale. Una scarica breve colpisce così parole diverse, e il voto può ancora correggerle.',
      'An arrangement that moves the copies of one signal apart in time. A short discharge then strikes different words, and the vote can still correct them.',
    ],
  ],
  [
    'capacita',
    ['Capacità di un canale', 'Channel capacity'],
    'C = max I(X; Y)',
    'comunicazione#capacita',
    'mutua canale rumore',
    [
      'Massima informazione mutua per simbolo che un canale possa trasportare. Al di sotto di questo ritmo esistono codici lunghi con errore piccolo quanto si vuole. Al di sopra non ne esistono.',
      'The largest mutual information per symbol that a channel can carry. Below this rate there exist long codes with as small an error as one likes. Above it there are none.',
    ],
    [
      'La capacità del canale simmetrico è uno agli estremi e zero quando p vale un mezzo.',
      'The capacity of the symmetric channel is one at the ends and zero when p is a half.',
    ],
  ],
  [
    'rumore',
    ['Rumore termico', 'Thermal noise'],
    'W log₂(1 + P/N)',
    'comunicazione#fruscio',
    'capacita canale densita',
    [
      'Agitazione elettrica che ogni conduttore produce per il solo fatto di essere caldo. La formula di Shannon ne ricava le cifre al secondo che una linea può trasportare, secondo la banda W e il rapporto fra segnale e rumore.',
      'The electrical agitation that every conductor produces merely by being warm. From it Shannon’s formula derives the digits per second a line can carry, according to the band W and the ratio of signal to noise.',
    ],
    [
      'A ogni bit in più corrisponde quasi un raddoppio della potenza.',
      'Each further bit takes almost a doubling of the power.',
    ],
  ],
];
export const lessons = [
  [
    'quadrati',
    ['Minimi quadrati', 'Least squares'],
    'min ∑ (y − ŷ)²',
    'apprendimento#lettura apprendimento#unita',
    'perdita densita grad',
    [
      'Metodo che sceglie i parametri per i quali è minima la somma dei quadrati degli scarti. Se gli scarti seguono una campana di Gauss coincide con la massima verosimiglianza.',
      'A method that chooses the parameters for which the sum of the squared residuals is least. If the residuals follow a Gaussian bell it coincides with maximum likelihood.',
    ],
    [
      'Quattro sere e la retta migliore. Ogni quadrato ha per lato lo scarto della propria sera.',
      'Four evenings and the best line. Each square has the residual of its own evening as its side.',
    ],
  ],
  [
    'perdita',
    ['Funzione di perdita', 'Loss function'],
    'L(w)',
    'apprendimento#perdita',
    'grad quadrati incrociata',
    [
      'Numero che dice quanto costino gli errori di un modello con una data scelta dei pesi. Addestrare significa cercare i pesi che lo rendono piccolo.',
      'A number that says how much the errors of a model cost for a given choice of the weights. To train is to look for the weights that make it small.',
    ],
    [
      'La sera con x = 2 e y = 6. La perdita (2w − 6)²/2 si annulla per w = 3.',
      'The evening with x = 2 and y = 6. The loss (2w − 6)²/2 vanishes at w = 3.',
    ],
  ],
  [
    'grad',
    ['Gradiente', 'Gradient'],
    '∇L',
    'apprendimento#pendenza strati#laboratorio mathematica#gradiente',
    'derivata tasso backprop sgd',
    [
      'Lista delle derivate della perdita rispetto a ciascun peso. Indica la direzione nella quale la perdita cresce più in fretta, e per ridurla ci si muove in quella opposta.',
      'The list of the derivatives of the loss with respect to each weight. It points in the direction in which the loss grows fastest, and to reduce the loss one moves the opposite way.',
    ],
    [
      'In w = 1 la pendenza vale −8. La correzione porta il peso verso il fondo.',
      'At w = 1 the slope is −8. The correction carries the weight towards the bottom.',
    ],
  ],
  [
    'tasso',
    ['Tasso di apprendimento', 'Learning rate'],
    'η',
    'apprendimento#laboratorio strati#ottimizzatore',
    'grad sgd adam',
    [
      'Numero che moltiplica il gradiente a ogni correzione. Se è troppo piccolo l’addestramento procede a stento, se è troppo grande i pesi scavalcano il minimo e possono allontanarsene.',
      'The number that multiplies the gradient at each correction. If it is too small the training hardly advances, if it is too large the weights leap over the minimum and may move away from it.',
    ],
  ],
  [
    'overfitting',
    ['Sovradattamento', 'Overfitting'],
    'L′ ≫ L',
    'apprendimento#prova strutture#ramo confini#foresta',
    'validazione mdl parametro',
    [
      'Condizione di un modello che segue anche gli accidenti dei dati di addestramento e per questo prevede male quelli nuovi. Si riconosce misurando l’errore su dati tenuti da parte.',
      'The condition of a model that follows even the accidents of the training data and therefore predicts new ones badly. It is recognised by measuring the error on data kept aside.',
    ],
    [
      'Quattro punti. La curva con quattro parametri li tocca tutti e fuori di essi si allontana dalla retta.',
      'Four points. The curve with four parameters touches them all, and beyond them moves away from the line.',
    ],
  ],
  [
    'validazione',
    ['Addestramento, validazione e prova', 'Training, validation and test'],
    'D₁ ∪ D₂ ∪ D₃',
    'apprendimento#prova gpt#laboratorio',
    'overfitting perplessita',
    [
      'Tre parti nelle quali si dividono i dati. La prima serve a correggere i pesi, la seconda a scegliere fra più modelli, la terza a misurare una volta sola quello scelto.',
      'Three parts into which the data are divided. The first serves to correct the weights, the second to choose among several models, the third to measure once only the one chosen.',
    ],
    [
      'Le trentasei frasi del piccolo GPT, divise in 28, 4 e 4.',
      'The thirty-six sentences of the small GPT, divided into 28, 4 and 4.',
    ],
  ],
  [
    'sigmoide',
    ['Sigmoide', 'Sigmoid'],
    'σ(z)',
    'apprendimento#fiducia',
    'logistica logit softmax neurone',
    [
      'Funzione che trasforma un punteggio qualunque in un numero fra zero e uno. L’aumento di una unità moltiplica per e il rapporto fra la probabilità dell’evento e quella del contrario.',
      'A function that turns any score into a number between zero and one. An increase of one unit multiplies by e the ratio between the probability of the event and that of its opposite.',
    ],
    [
      'Al punteggio zero corrisponde la probabilità un mezzo.',
      'A score of zero corresponds to a probability of a half.',
    ],
  ],
  [
    'logistica',
    ['Regressione logistica', 'Logistic regression'],
    'σ(a + b x)',
    'apprendimento#vento apprendimento#colore',
    'sigmoide incrociata neurone',
    [
      'Modello che ricava la probabilità di un evento da una somma pesata delle misure, passata per la sigmoide. Si addestra con l’entropia incrociata.',
      'A model that obtains the probability of an event from a weighted sum of the measurements, passed through the sigmoid. It is trained with cross-entropy.',
    ],
    [
      'Schede salve secondo la forza del vento, da uno a quattro. I punti sono le frequenze osservate, 20, 18, 18 e 16 su venti.',
      'Cards saved according to the strength of the wind, from one to four. The points are the observed frequencies, 20, 18, 18 and 16 in twenty.',
    ],
  ],
  [
    'densita',
    ['Densità e campana di Gauss', 'Density and the Gaussian bell'],
    'f(x)',
    'apprendimento#unita proiezioni#miscela mathematica#probabilita',
    'prob varianza quadrati miscela',
    [
      'Funzione la cui area su un intervallo dà la probabilità di cadervi. La campana di Gauss è determinata dalla media e dallo scarto tipico.',
      'A function whose area over an interval gives the probability of falling there. The Gaussian bell is determined by its mean and its standard deviation.',
    ],
    [
      'Entro uno scarto tipico dalla media cade il 68,3% dei casi.',
      'Within one standard deviation of the mean fall 68.3% of the cases.',
    ],
  ],
  [
    'varianza',
    ['Varianza', 'Variance'],
    'σ²',
    'proiezioni#pca apprendimento#unita',
    'densita mse pca',
    [
      'Media dei quadrati delle distanze dalla media. La radice quadrata è lo scarto tipico e ha la stessa unità di misura dei dati.',
      'The mean of the squared distances from the mean. Its square root is the standard deviation and has the same unit as the data.',
    ],
    [
      'Quattro letture di una marea, 2, 1, −1 e −2, con media zero. I quadrati hanno media 2,5.',
      'Four readings of a tide, 2, 1, −1 and −2, with mean zero. The squares have mean 2.5.',
    ],
  ],
  [
    'derivata',
    ['Derivata', 'Derivative'],
    'dL/dw',
    'mathematica#gradiente apprendimento#pendenza',
    'grad backprop jacobiana',
    [
      'Rapporto fra la variazione di una grandezza e quella, piccolissima, della variabile da cui dipende. È la pendenza della retta tangente.',
      'The ratio between the change in a quantity and the very small change in the variable on which it depends. It is the slope of the tangent line.',
    ],
    [
      'La parabola L(w) = (w − 3)²/2 e la sua tangente in w = 2.',
      'The parabola L(w) = (w − 3)²/2 and its tangent at w = 2.',
    ],
  ],
  [
    'mse',
    ['Errore quadratico medio', 'Mean squared error'],
    'MSE',
    'strutture#centri strutture#gruppi visione#autoencoder',
    'perdita quadrati varianza kmeans',
    [
      'Media dei quadrati degli scarti fra valori veri e valori restituiti. Pesa molto gli errori grandi e poco quelli piccoli.',
      'The mean of the squared differences between true values and values returned. It weighs large errors heavily and small ones lightly.',
    ],
    [
      'Sei temperature sostituite da due centri, 2 e 8,33. La somma dei quadrati è 10,67.',
      'Six temperatures replaced by two centres, 2 and 8.33. The sum of the squares is 10.67.',
    ],
  ],
];
