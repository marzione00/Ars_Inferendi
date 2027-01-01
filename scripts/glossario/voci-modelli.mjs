// Voci dei capitoli dal Transformer all’ultimo e dei quaderni, nello stesso formato di voci-informazione.mjs.
export const transformers = [
  [
    'attenzione',
    ['Attenzione', 'Attention'],
    'softmax(QKᵀ/√d) V',
    'memoria#attenzione transformer#riga',
    'qkv softmax maschera teste',
    [
      'Operazione con cui una posizione raccoglie informazioni dalle altre. I confronti fra query e chiavi diventano pesi, e l’uscita è la media pesata dei valori.',
      'The operation by which one position gathers information from the others. The comparisons between query and keys become weights, and the output is the weighted mean of the values.',
    ],
    [
      'I pesi con cui «vicino» legge i quattro foglietti nell’esempio del capitolo. La loro somma è uno.',
      'The weights with which “vicino” reads the four slips in the example of the chapter. They sum to one.',
    ],
  ],
  [
    'qkv',
    ['Query, chiave e valore', 'Query, key and value'],
    'q = xWQ, k = xWK, v = xWV',
    'transformer#laboratorio',
    'attenzione cache gqa',
    [
      'Tre liste ricavate dal medesimo vettore con tre tabelle imparate. La prima serve a cercare, la seconda a essere trovati, la terza contiene ciò che viene consegnato.',
      'Three lists drawn from the same vector with three learned tables. The first serves to search, the second to be found, the third holds what is handed over.',
    ],
    [
      'Il vettore (1, −1) di «vicino» e le tre liste che se ne ottengono nell’esempio del capitolo.',
      'The vector (1, −1) of “vicino” and the three lists obtained from it in the example of the chapter.',
    ],
  ],
  [
    'maschera',
    ['Maschera causale', 'Causal mask'],
    'j > i → −∞',
    'transformer#ordine',
    'attenzione autoregressiva cache',
    [
      'Regola che vieta a ogni posizione di leggere le successive. I punteggi vietati si pongono a meno infinito, e la softmax assegna loro peso zero. Senza di essa la macchina potrebbe copiare la risposta durante l’addestramento.',
      'A rule that forbids each position to read the later ones. The forbidden scores are set to minus infinity, and the softmax gives them weight zero. Without it the machine could copy the answer during training.',
    ],
  ],
  [
    'teste',
    ['Teste di attenzione', 'Attention heads'],
    'headₕ',
    'transformer#teste',
    'attenzione qkv gqa',
    [
      'Letture eseguite in parallelo sulla stessa sequenza, ciascuna con le proprie query. Le loro uscite si affiancano e un’ultima tabella le ricombina.',
      'Readings carried out in parallel on the same sequence, each with its own queries. Their outputs are set side by side and a last table recombines them.',
    ],
    [
      'I pesi delle due teste nel primo blocco della macchina del faro. In verde quelli superiori a un mezzo.',
      'The weights of the two heads in the first block of the lighthouse machine. In green those above a half.',
    ],
  ],
  [
    'residua',
    ['Connessione residua', 'Residual connection'],
    'y = x + F(x)',
    'visione#resnet transformer#blocco',
    'svanito transformer lstm',
    [
      'Somma dell’ingresso di un blocco alla sua uscita. Il blocco impara soltanto la correzione, e l’errore che risale trova una strada con derivata uno.',
      'The sum of the input of a block and its output. The block learns only the correction, and the error travelling back finds a path with derivative one.',
    ],
    [
      'L’arco celeste porta la copia oltre il ramo che calcola F.',
      'The blue arc carries the copy past the branch that computes F.',
    ],
  ],
  [
    'transformer',
    ['Transformer', 'Transformer'],
    'L × (att + FFN)',
    'transformer#lettura transformer#blocco transformer#famiglie',
    'attenzione residua encoder gpt',
    [
      'Rete formata da blocchi uguali per struttura, nei quali un’attenzione fra le posizioni si alterna a una rete interna applicata a ciascuna posizione. Fu proposta nel 2017 per la traduzione.',
      'A network made of blocks alike in structure, in which attention across positions alternates with an inner network applied to each position. It was proposed in 2017 for translation.',
    ],
    [
      'Due blocchi sovrapposti. FFN indica la rete interna.',
      'Two stacked blocks. FFN stands for the inner network.',
    ],
  ],
];
export const generators = [
  [
    'gpt',
    ['GPT', 'GPT'],
    'P(xₜ₊₁ ∣ x₁ … xₜ)',
    'gpt#lettura gpt#bersaglio gpt#calcolo',
    'transformer autoregressiva maschera perplessita',
    [
      'Da Generative Pre-trained Transformer. Transformer con la maschera causale, addestrato a prevedere il token seguente in ogni posizione del testo.',
      'From Generative Pre-trained Transformer. A Transformer with the causal mask, trained to predict the next token at every position of the text.',
    ],
    [
      'Il testo e, sotto, la risposta richiesta in ogni posto. La macchina del faro dà ad «abbaia» il 97,08%.',
      'The text and, below, the answer required at each place. The lighthouse machine gives “abbaia” 97.08%.',
    ],
  ],
  [
    'temperatura',
    ['Temperatura', 'Temperature'],
    'softmax(z / T)',
    'gpt#scelta',
    'softmax campionamento nucleo entropia-fisica',
    [
      'Numero positivo per cui si dividono i punteggi prima della softmax. Sotto l’unità accentua le differenze fra i punteggi, sopra le attenua. L’ordine delle voci rimane lo stesso.',
      'A positive number by which the scores are divided before the softmax. Below one it widens the gaps between scores, above one it narrows them. The order of the entries stays the same.',
    ],
  ],
  [
    'nucleo',
    ['Top-k e top-p', 'Top-k and top-p'],
    'k · p',
    'gpt#scelta',
    'campionamento temperatura',
    [
      'Due modi di escludere le voci improbabili prima del sorteggio. Il primo conserva un numero fisso di voci. Il secondo conserva le più probabili fino a raggiungere una massa stabilita.',
      'Two ways of excluding improbable entries before the draw. The first keeps a fixed number of entries. The second keeps the most probable ones until a set mass is reached.',
    ],
  ],
  [
    'posizione',
    ['Posizione e RoPE', 'Position and RoPE'],
    'θ · i',
    'scala#posizione gpt#calcolo gpt#limiti',
    'attenzione embedding',
    [
      'Per indicare all’attenzione il posto delle parole, RoPE, da rotary position embedding, ruota query e chiavi di angoli proporzionali al posto. A parità di query e chiave, il prodotto scalare dipende soltanto dalla differenza fra i due posti.',
      'RoPE, from rotary position embedding, marks word order for attention by rotating queries and keys through angles proportional to their positions. For a given query and key the dot product then depends only on the difference between the two positions.',
    ],
  ],
];
export const scaling = [
  [
    'parametro',
    ['Parametro', 'Parameter'],
    'V d + 12 L d²',
    'apprendimento#registro scala#laboratorio',
    'grad embedding quantizzazione mdl',
    [
      'Numero regolabile di un modello, detto anche peso. In un Transformer il conto cresce con il vocabolario V, con il numero dei blocchi L e con il quadrato della larghezza d.',
      'An adjustable number of a model, also called a weight. In a Transformer the count grows with the vocabulary V, with the number of blocks L and with the square of the width d.',
    ],
    [
      'Il preventivo del capitolo, con V = 4096, d = 256 e L = 8.',
      'The estimate of the chapter, with V = 4096, d = 256 and L = 8.',
    ],
  ],
  [
    'cache',
    ['Cache KV', 'KV cache'],
    'O(n²) → O(n)',
    'scala#cache',
    'qkv gqa maschera autoregressiva',
    [
      'Deposito delle chiavi e dei valori già calcolati. La maschera impedisce alle parole nuove di modificare le precedenti. Per n parole le coppie di chiavi e valori da calcolare scendono da 1 + … + n a n per testa e per blocco.',
      'A store of the keys and values already computed. The mask prevents new words from changing earlier ones. For n words the number of key and value pairs to compute per head and per block falls from 1 + … + n to n.',
    ],
    [
      'Otto parole. Senza deposito occorrono 1 + 2 + … + 8 letture, con il deposito otto.',
      'Eight words. Without the store 1 + 2 + … + 8 readings are needed, with the store eight.',
    ],
  ],
  [
    'gqa',
    ['GQA', 'GQA'],
    '8 → 2 → 1',
    'scala#gruppi',
    'cache qkv teste',
    [
      'Da grouped-query attention. Più teste di domanda consultano lo stesso registro di chiavi e valori. La cache si riduce in proporzione al numero dei registri.',
      'From grouped-query attention. Several query heads consult the same register of keys and values. The cache shrinks in proportion to the number of registers.',
    ],
    [
      'Otto teste e due registri. La cache dell’esempio passa da 24 a 6 MiB.',
      'Eight heads and two registers. The cache of the example goes from 24 to 6 MiB.',
    ],
  ],
  [
    'esperti',
    ['Miscela di esperti', 'Mixture of experts'],
    '∑ gᵢ(x) fᵢ(x)',
    'scala#esperti',
    'transformer parametro miscela softmax',
    [
      'Strato con più reti interne. Nella versione sparsa un selettore, il router, ne sveglia solo alcune per ogni parola. Si risparmia il calcolo delle altre, mentre tutti i pesi vanno comunque conservati.',
      'A layer with several inner networks. In a sparse mixture a selector, the router, wakes only a few for each word. This saves the work of the others, though all the weights must still be stored.',
    ],
    [
      'Punteggi 3, 1 e 0. Lavora il primo dei tre esperti.',
      'Scores 3, 1 and 0. The first of the three experts works.',
    ],
  ],
  [
    'quantizzazione',
    ['Quantizzazione', 'Quantisation'],
    'q = round(w / s)',
    'scala#precisione',
    'parametro mse capacita',
    [
      'Nella tabella del capitolo si conserva per ogni peso il numero intero della tacca più vicina e per l’intera tabella la scala. Si riduce lo spazio e si introduce un errore, il cui effetto si misura sulle previsioni.',
      'In the chapter each weight is stored as the number of the nearest mark on a scale. The table shares a single scale. This saves space and introduces a rounding error whose effect is measured on the predictions.',
    ],
    [
      'Quattro pesi e la loro tacca, da −7 a 7, con quattro cifre binarie.',
      'Four weights and the nearest marks on a scale from −7 to 7, with four binary digits.',
    ],
  ],
];
export const assistants = [
  [
    'sft',
    ['Messa a punto supervisionata', 'Supervised fine-tuning'],
    '−log₂ P(y ∣ x)',
    'assistente#laboratorio',
    'rlhf lora gpt incrociata',
    [
      'In sigla SFT. Adattamento di un modello già addestrato mediante esempi della risposta desiderata. Nel capitolo le coppie di domanda e risposta sono scritte da persone e il costo si calcola sulla sola risposta.',
      'SFT for short. Adapting a trained model by giving it examples of the desired answer. In the chapter people write the questions and answers, and only the answer counts towards the cost.',
    ],
    [
      'La domanda fa da contesto. Il costo riguarda il blocco celeste.',
      'The question serves as context. The cost concerns the blue block.',
    ],
  ],
  [
    'lora',
    ['LoRA', 'LoRA'],
    'W x + s B(A x)',
    'assistente#lora',
    'sft parametro',
    [
      'Da low-rank adaptation. Adattamento che lascia immutata una grande tabella e vi affianca il prodotto di due strisce sottili, le sole a essere addestrate.',
      'From low-rank adaptation. An adaptation that leaves a large table unchanged and sets beside it the product of two thin strips, the only ones to be trained.',
    ],
    [
      'Trentasei pesi fermi e due strisce di sei pesi ciascuna.',
      'Thirty-six fixed weights and two strips of six weights each.',
    ],
  ],
  [
    'rlhf',
    ['RLHF', 'RLHF'],
    'π ∝ ρ exp(r/β)',
    'assistente#preferenze',
    'dpo sft kl policy',
    [
      'Da reinforcement learning from human feedback. Dalle preferenze di alcune persone si ricava un modello di ricompensa, e la macchina si corregge per ottenere punteggi alti senza allontanarsi troppo dal riferimento. β regola il prezzo della distanza.',
      'From reinforcement learning from human feedback. A reward model is learnt from people’s preferences. The machine is then trained to score well without straying too far from the reference. β sets the price of the distance.',
    ],
    [
      'Probabilità della risposta preferita, partendo da un mezzo, per tre valori di β.',
      'Probability of the preferred answer, starting from a half, for three values of β.',
    ],
  ],
  [
    'dpo',
    ['DPO', 'DPO'],
    '−log₂ σ(β u)',
    'assistente#dpo',
    'rlhf sigmoide logistica',
    [
      'Da direct preference optimization. Il generatore impara direttamente dalle coppie di risposte, nelle quali è indicata la preferita. Si fa a meno di un modello di ricompensa separato.',
      'From direct preference optimization. Training the generator directly on pairs of answers marked to show which is preferred, without a separate reward model.',
    ],
    [
      'Probabilità 0,75 e 0,25 dove il riferimento dava un mezzo ciascuna. Il vantaggio è ln 3.',
      'Probabilities 0.75 and 0.25 where the reference gave a half each. The advantage is ln 3.',
    ],
  ],
  [
    'rag',
    ['Generazione con recupero', 'Retrieval-augmented generation'],
    'P(y ∣ x, d)',
    'assistente#fonti assistente#controllo',
    'sft soglia attenzione',
    [
      'In sigla RAG. Un cercatore trova i documenti pertinenti e li mette davanti alla domanda. Le informazioni si aggiornano cambiando i documenti, e la risposta può indicare la propria fonte.',
      'RAG for short. A searcher finds the relevant documents and puts them before the question. The information is updated by changing the documents, and the answer can state its source.',
    ],
  ],
  [
    'soglia',
    ['Soglia di astensione', 'Abstention threshold'],
    'p > 1 − a/e',
    'assistente#soglia assistente#delegati',
    'posteriore rag energia-attesa',
    [
      'Se la probabilità di rispondere bene scende sotto questa soglia conviene tacere. La soglia dipende dal rapporto fra il costo a dell’astensione e il costo e di una risposta errata.',
      'If the probability of being right falls below this threshold, it is better to abstain. The threshold depends on the ratio between the cost a of abstaining and the cost e of a wrong answer.',
    ],
    [
      'Una risposta sbagliata costa quattro ore, l’astensione una. Le due rette si incontrano a tre quarti.',
      'A wrong answer costs four hours, abstaining one. The two lines meet at three quarters.',
    ],
  ],
];
export const messengers = [
  [
    'inferenza-attiva',
    ['Inferenza attiva', 'Active inference'],
    'F, G',
    'curiosita#lettura curiosita#indizio curiosita#omeostasi',
    'energia-libera energia-attesa coperta-markov rinforzo',
    [
      'Teoria che lega percezione e azione. Si corregge la credenza alla luce delle osservazioni riducendo l’energia libera F. Fra le azioni si cerca quella che rende minima l’energia libera attesa G.',
      'A theory linking perception and action. One adjusts a belief in the light of observations by reducing free energy F. In choosing an action one seeks to minimise expected free energy G.',
    ],
    [
      'Dall’aria alla lettura S, alla credenza, all’azione A e di nuovo all’aria.',
      'From the air to the reading S, to the belief, to the action A and back to the air.',
    ],
  ],
  [
    'energia-libera',
    ['Energia libera variazionale', 'Variational free energy'],
    'F = −log₂ P(o) + KL',
    'curiosita#umido',
    'kl sorpresa posteriore vae inferenza-attiva',
    [
      'Limite superiore della sorpresa di un’osservazione. Coincide con la sorpresa quando la credenza è quella prescritta dalla regola di Bayes. Ogni altra credenza aggiunge la propria distanza.',
      'An upper bound on the surprise of an observation. It equals the surprise when the belief is the one prescribed by Bayes’s rule. Any other belief adds its distance from that one.',
    ],
    [
      'La lampada accesa sorprende di un bit. Il costo è minimo quando la credenza vale tre quarti.',
      'The lit lamp surprises by one bit. The cost is least when the belief is three quarters.',
    ],
  ],
  [
    'coperta-markov',
    ['Coperta di Markov', 'Markov blanket'],
    'I(X; M ∣ S, A) = 0',
    'curiosita#parete',
    'indipendenza mutua inferenza-attiva',
    [
      'Variabili che, una volta note, rendono indipendente un sistema da tutto ciò che sta oltre. Nel deposito di Vesper-3 sono la lettura dell’igrometro e lo stato della stufa.',
      'The variables that, once known, make a system independent of all that lies beyond. In the room at Vesper-3 they are the reading of the hygrometer and the state of the stove.',
    ],
    [
      'Fra l’aria X e il quaderno M ogni via passa per la lettura S o per l’azione A.',
      'Every path between the air X and the notebook M passes through the reading S or the action A.',
    ],
  ],
  [
    'omeostasi',
    ['Omeostasi', 'Homeostasis'],
    'H(π) + KL(π ∥ P)',
    'curiosita#omeostasi',
    'inferenza-attiva energia-libera entropia',
    [
      'Mantenimento entro limiti stretti delle grandezze da cui un organismo dipende. Nel linguaggio del capitolo le osservazioni restano fra quelle attese, e la sorpresa media si conserva bassa.',
      'The keeping within narrow limits of the quantities on which an organism depends. In the language of the chapter the observations stay among the expected ones, and the mean surprise is kept low.',
    ],
    [
      'Cinquantasei mattine simulate senza stufa, in alto, e con la stufa, in basso. I blocchi celesti sono le mattine umide.',
      'Fifty-six simulated mornings without the stove, above, and with it, below. The blue blocks are the damp mornings.',
    ],
  ],
  [
    'energia-attesa',
    ['Energia libera attesa', 'Expected free energy'],
    '−G = I(S; O) + E[log₂ P(O)]',
    'curiosita#indizio',
    'inferenza-attiva mutua ambiguita esplorazione',
    [
      'Quantità con cui l’inferenza attiva confronta le azioni prima di compierle. Cambiata di segno, è la somma di quanto un’azione insegnerà in media e della preferenza media per le sue conseguenze.',
      'The quantity with which active inference compares actions before carrying them out. Its negative is the sum of the expected information gain and the mean preference for the consequences of the action.',
    ],
    [
      'Posta a zero la tappa neutra, con le due direzioni equiprobabili il registro vale 4 e il viaggio diretto 1.',
      'With the neutral stage set to zero and the two directions equally likely, the register is worth 4 and the direct journey 1.',
    ],
  ],
  [
    'ambiguita',
    ['Ambiguità', 'Ambiguity'],
    'H(O ∣ S)',
    'curiosita#almanacco',
    'energia-attesa entropia-condizionata mutua',
    [
      'Incertezza che resta sull’osservazione quando lo stato è già noto. Se il lancio di un dado è indipendente dallo stato, tutta la sua entropia è ambiguità e il lancio non insegna nulla sullo stato.',
      'The uncertainty left about the observation when the state is already known. If a throw of the die is independent of the state, all its entropy is ambiguity and the throw tells us nothing about the state.',
    ],
    [
      'Entropia dell’esito e parte che informa sullo stato, per il dado, per il registro e per l’almanacco.',
      'Entropy of the outcome and the part that tells us about the state, for the die, the register and the almanac.',
    ],
  ],
];
export const notebooks = [
  [
    'margine',
    ['Margine', 'Margin'],
    'd = min(b − 6, 9 − b)',
    'confini#svm',
    'svm percettrone',
    [
      'Distanza fra la soglia e l’esempio più vicino. A parità di errori si preferisce la soglia che lo rende massimo, perché piccole imprecisioni della misura non cambiano la risposta.',
      'The distance between the threshold and the nearest example. For equal errors one prefers the threshold that makes it greatest, because small inaccuracies in the measurement do not change the answer.',
    ],
    [
      'Sei schede. La soglia a 7,5 dista una tacca e mezza dalle due più vicine.',
      'Six cards. The threshold at 7.5 is a notch and a half from the two nearest.',
    ],
  ],
  [
    'svm',
    ['Macchina a vettori di supporto', 'Support vector machine'],
    'max 2/‖w‖',
    'confini#svm confini#misure',
    'margine percettrone logistica',
    [
      'In sigla SVM. Nella versione a margine rigido cerca la striscia vuota più larga fra le due classi. Gli esempi che ne fissano i bordi si chiamano vettori di supporto. A margine morbido si pagano le intrusioni.',
      'SVM for short. The hard-margin classifier seeks the widest empty strip between the two classes. The examples that determine its edges are called support vectors. A soft margin allows intrusions at a cost.',
    ],
    [
      'I due cilindri alti toccano la striscia e fissano la retta. Gli altri si potrebbero togliere.',
      'The two tall cylinders touch the strip and fix the line. The others could be removed.',
    ],
  ],
  [
    'foresta',
    ['Foresta casuale', 'Random forest'],
    'σ²[ρ + (1 − ρ)/T]',
    'confini#foresta confini#somiglianza',
    'albero boosting overfitting',
    [
      'Voto di molti alberi, ciascuno cresciuto su un campione estratto con ripetizione. A ogni domanda si sorteggiano poche misure fra cui scegliere. A parità di varianza, meno le previsioni sono correlate, più la media ne riduce la variabilità.',
      'A vote of many trees, each grown on a sample drawn with replacement. At each split a tree chooses from a few measurements drawn at random. For a given variance, the less the predictions are correlated, the more averaging reduces their variability.',
    ],
    [
      'Tre giudici con soglie 5, 6 e 8 davanti a una scheda da 7 tacche. Due votano per Nereide-7.',
      'Three judges with thresholds 5, 6 and 8 before a card with 7 notches. Two vote for Nereide-7.',
    ],
  ],
  [
    'boosting',
    ['Boosting', 'Boosting'],
    'F ← F + η h',
    'confini#boosting',
    'albero foresta logistica',
    [
      'Costruzione di un buon classificatore con regole deboli aggiunte una alla volta. Ogni nuova regola si occupa soprattutto degli esempi che le precedenti hanno sbagliato.',
      'The construction of a good classifier from weak rules added one at a time. Each new rule deals above all with the examples that the previous ones got wrong.',
    ],
  ],
  [
    'pca',
    ['Componenti principali', 'Principal components'],
    'max uᵀ Σ u, ‖u‖ = 1',
    'proiezioni#pca',
    'varianza oja autoencoder',
    [
      'L’analisi delle componenti principali, in sigla PCA, cerca la direzione lungo la quale i dati variano di più, poi la migliore fra quelle perpendicolari alla prima, e così via. Conservando la proiezione sulle prime si riassumono molte misure con pochi numeri.',
      'Principal component analysis, or PCA, finds the direction of greatest variance, then the best among those perpendicular to the first, and so on. The projection on the first few summarises many measurements in a few numbers.',
    ],
    [
      'Quattro maree. Della varianza totale 5, la diagonale ne conserva 4,5.',
      'Four tides. Of the total variance 5, the diagonal keeps 4.5.',
    ],
  ],
  [
    'oja',
    ['Regola di Oja', 'Oja’s rule'],
    'w ← w + η y (x − y w)',
    'proiezioni#oja',
    'pca hopfield',
    [
      'Regola di apprendimento per un neurone lineare. Al prodotto dell’ingresso per la risposta si oppone un freno proporzionale al quadrato della risposta. Con dati centrati e passi opportuni il vettore dei pesi tende ad allinearsi alla prima componente principale.',
      'A learning rule for a linear neuron. A brake proportional to the square of the response opposes the product of input and response. With centred data and suitable steps the weight vector tends to align with the first principal component.',
    ],
  ],
  [
    'miscela',
    ['Miscela di gaussiane', 'Gaussian mixture'],
    '∑ πₖ fₖ(x)',
    'proiezioni#miscela proiezioni#granchi',
    'em densita kmeans posteriore',
    [
      'Somma di più campane, ciascuna con la propria quota. La regola di Bayes dice con quale probabilità un dato provenga da ognuna, e questa probabilità si chiama responsabilità.',
      'The sum of several bells, each with its own share. Bayes’s rule says with what probability a datum comes from each, and this probability is called responsibility.',
    ],
    [
      'Due campane di uguale quota, con scarto tipico di 2 gradi e centri a 2 e a 8. A 7 gradi la seconda ha responsabilità 0,953.',
      'Two bells with equal shares, standard deviation 2 degrees and centres at 2 and 8 degrees. At 7 degrees the second has responsibility 0.953.',
    ],
  ],
  [
    'em',
    ['Algoritmo EM', 'EM algorithm'],
    'E · M',
    'proiezioni#granchi',
    'miscela kmeans massima baum-welch',
    [
      'Da expectation e maximization. Per stimare una miscela si alternano due passi. Fissate le campane e le quote si calcolano le responsabilità. Fissate le responsabilità si aggiornano campane e quote. La verosimiglianza non diminuisce mai.',
      'From expectation and maximization. In fitting a mixture two steps alternate. Keeping the bells and their shares fixed, compute the responsibilities. Keeping the responsibilities fixed, update the bells and their shares. The likelihood never decreases.',
    ],
  ],
  [
    'recettivo',
    ['Campo recettivo', 'Receptive field'],
    'x ↦ w · x',
    'visione#lettura',
    'convoluzione neurone',
    [
      'Zona dell’ingresso dalla quale dipende la risposta di una cellula o di un’unità. Nelle cellule semplici descritte da Hubel e Wiesel è diviso in strisce che eccitano e strisce che inibiscono.',
      'The area of the input on which the response of a cell or a unit depends. In the simple cells described by Hubel and Wiesel it is divided into strips that excite and strips that inhibit.',
    ],
    [
      'Una striscia centrale che eccita fra due che inibiscono. Una luce diffusa non produce effetto.',
      'A central strip that excites between two that inhibit. A diffuse light produces no effect.',
    ],
  ],
  [
    'convoluzione',
    ['Convoluzione', 'Convolution'],
    'uⱼ = w₁ xⱼ + w₂ xⱼ₊₁',
    'visione#cnn',
    'recettivo parametro residua',
    [
      'Applicazione dello stesso piccolo gruppo di pesi, detto filtro, a tutte le posizioni di un segnale o di un’immagine. Ciò che si impara in un punto vale per ogni altro. Le reti che la usano si chiamano convoluzionali, in sigla CNN.',
      'The application of the same small group of weights, called a filter, to all the positions of a signal or an image. What is learnt at one point holds for every other. Networks that use it are called convolutional neural networks, or CNNs.',
    ],
  ],
  [
    'autoencoder',
    ['Autoencoder', 'Autoencoder'],
    'x → z → x̂',
    'visione#autoencoder',
    'pca vae encoder mse',
    [
      'Rete addestrata a restituire il proprio ingresso attraverso una strettoia di pochi numeri. Ciò che attraversa la strettoia è un riassunto dell’ingresso.',
      'A network trained to return its own input through a bottleneck of a few numbers. What crosses the bottleneck is a summary of the input.',
    ],
    [
      'Cinque letture, un solo numero z nel mezzo e cinque letture ricostruite.',
      'Five readings, a single number z in the middle and five readings rebuilt.',
    ],
  ],
  [
    'gan',
    ['Reti generative avversarie', 'Generative adversarial networks'],
    'D* = p/(p + q)',
    'sintesi#gan',
    'vae diffusione posteriore',
    [
      'In sigla GAN. Due reti addestrate l’una contro l’altra. Il generatore propone esempi falsi e il discriminatore cerca di riconoscerli. Il giudizio del secondo guida la correzione del primo.',
      'GAN for short. Two networks trained against each other. The generator offers forgeries and the discriminator tries to spot them. The generator learns from the discriminator’s verdict.',
    ],
    [
      'G propone schede. Il giudizio di D gli indica come correggersi.',
      'G proposes cards. The verdict of D tells it how to correct itself.',
    ],
  ],
  [
    'vae',
    ['Autoencoder variazionale', 'Variational autoencoder'],
    'z = μ + σ ε',
    'sintesi#vae sintesi#prezzo',
    'autoencoder energia-libera kl diffusione',
    [
      'In sigla VAE. Nell’esempio l’autoencoder assegna a ogni ingresso una campana di codici e paga la distanza di ciascuna da una distribuzione di riferimento. Per generare si estrae un codice da questa e lo si fa leggere al decoder.',
      'VAE for short. In the example the autoencoder gives each input a bell of codes and pays for the distance of each bell from a reference distribution. To generate, the decoder reads a code drawn from that distribution.',
    ],
    ['Il codice si estrae dalla campana attorno a μ.', 'The code is drawn from the bell around μ.'],
  ],
  [
    'diffusione',
    ['Modello di diffusione', 'Diffusion model'],
    'xₜ = √ᾱ x₀ + √(1 − ᾱ) ε',
    'sintesi#diffusione',
    'vae gan densita',
    [
      'Modello che impara a togliere il rumore aggiunto a poco a poco ai dati. Partendo da puro rumore e ripetendo la correzione si ottengono esempi nuovi.',
      'A model that learns to remove the noise added little by little to the data. Starting from pure noise and repeating the correction one obtains new examples.',
    ],
  ],
  [
    'rinforzo',
    ['Apprendimento per rinforzo', 'Reinforcement learning'],
    's → a → r',
    'azioni#merito',
    'policy qlearning ritorno supervisionato',
    [
      'Apprendimento guidato da un premio, spesso raro e in ritardo. Nessuno indica l’azione giusta, e chi impara deve stabilire a quali scelte attribuire il risultato.',
      'Learning guided by a reward, often rare and late. No one points out the right action, and the learner must establish to which choices the result is due.',
    ],
    [
      'L’agente agisce e l’ambiente risponde con un nuovo stato e un premio.',
      'The agent acts and the environment answers with a new state and a reward.',
    ],
  ],
  [
    'qlearning',
    ['Q-learning', 'Q-learning'],
    'r + γ max Q(s′, a′)',
    'azioni#qlearning',
    'ritorno policy critico rinforzo',
    [
      'Metodo che stima per ogni scelta il guadagno atteso, supponendo di proseguire nel modo migliore. Dopo ogni passo la stima si avvicina al premio ricevuto più il valore scontato dello stato raggiunto.',
      'A method that estimates for each choice the expected gain, supposing that one goes on in the best way. After each step the estimate moves towards the reward received plus the discounted value of the state reached.',
    ],
    [
      'Due pacchi subito, oppure uno e poi tre. La seconda rotta conviene quando γ supera un terzo.',
      'Two parcels at once, or one and then three. The second route pays when γ exceeds a third.',
    ],
  ],
  [
    'ritorno',
    ['Ritorno e fattore di sconto', 'Return and discount factor'],
    '∑ γᵏ rₖ',
    'azioni#qlearning azioni#corridoio',
    'qlearning policy rinforzo',
    [
      'Somma dei premi futuri, ciascuno moltiplicato per una potenza del fattore γ. Con γ piccolo contano soprattutto i premi vicini, con γ prossimo a uno anche quelli lontani.',
      'The sum of the future rewards, each multiplied by a power of the factor γ. When γ is small, rewards close at hand carry most of the weight. When γ is close to one, distant rewards matter too.',
    ],
    [
      'Valore presente di un premio unitario che arriva dopo k passi.',
      'Present value of a unit reward that arrives after k steps.',
    ],
  ],
  [
    'policy',
    ['Politica e suo gradiente', 'Policy and its gradient'],
    'π(a ∣ s)',
    'azioni#policy',
    'critico qlearning rinforzo rlhf',
    [
      'Per ogni stato la politica assegna una probabilità a ogni azione possibile. Il metodo del gradiente corregge i parametri della politica per aumentare il ritorno atteso, favorendo le scelte che hanno reso più del previsto.',
      'In each state the policy assigns a probability to each available action. The policy gradient method adjusts the parameters to increase the expected return, favouring choices that yielded more than expected.',
    ],
    [
      'Una manopola θ divide la scelta fra due rotte.',
      'A knob θ divides the choice between two routes.',
    ],
  ],
  [
    'critico',
    ['Attore e critico', 'Actor and critic'],
    'δ = r + γ V(s′) − V(s)',
    'azioni#critico',
    'policy qlearning sorpresa',
    [
      'L’attore sceglie, il critico stima il valore degli stati. L’errore di previsione δ corregge entrambi, e assomiglia alla risposta di alcune cellule dopaminergiche.',
      'The actor chooses and the critic estimates the value of each state. The prediction error δ corrects both, and resembles the response of some dopamine cells.',
    ],
  ],
  [
    'esplorazione',
    ['Esplorazione e sfruttamento', 'Exploration and exploitation'],
    'ε, √(ln k / (2n))',
    'azioni#esplorare',
    'policy energia-attesa rinforzo',
    [
      'Scegliere sempre ciò che pare migliore può impedire di scoprire un’alternativa. Si può esplorare sorteggiando l’azione con probabilità ε, oppure dando un credito alle azioni poco provate.',
      'Always choosing what seems best may keep us from discovering an alternative. We can explore by choosing at random with probability ε, or by giving extra credit to actions seldom tried.',
    ],
    [
      'Quota di scelte migliori alla fine delle prove simulate, secondo la frequenza dei sorteggi.',
      'Share of best choices at the end of the simulated trials, by frequency of the random draws.',
    ],
  ],
  [
    'merito',
    ['Merito e selezione', 'Fitness and selection'],
    'F',
    'selezione#nastri selezione#conto',
    'incrocio mutazione rinforzo',
    [
      'Il merito è il punteggio di un individuo in una popolazione. La selezione ne conserva i migliori e li copia, senza sapere quali parti ne siano responsabili.',
      'Fitness is the score of an individual in a population. Selection keeps the best and copies them, without knowing which parts are responsible.',
    ],
    [
      'Quattro nastri di dieci posizioni. I due con più posizioni giuste passano alla generazione seguente.',
      'Four tapes of ten positions. The two with more correct positions pass to the next generation.',
    ],
  ],
  [
    'incrocio',
    ['Incrocio', 'Crossover'],
    '½, ½',
    'selezione#incrocio',
    'merito mutazione',
    [
      'Formazione di un individuo nuovo con parti prese da due genitori. Nei nastri a meriti additivi, se a ogni posizione decide una moneta equa, il merito atteso del figlio è la media dei meriti dei genitori.',
      'The making of a new individual from parts taken from two parents. When the contributions of the positions on a tape add up and a fair coin decides at each one, the child’s expected fitness is the mean of the parents’ fitnesses.',
    ],
  ],
  [
    'mutazione',
    ['Mutazione', 'Mutation'],
    'm',
    'selezione#popolazione selezione#limite',
    'merito incrocio',
    [
      'Errore di copia che introduce varietà. Con una probabilità m per posizione, un nastro lungo G ne riceve in media mG. Oltre un certo numero la selezione non riesce più a riparare i danni.',
      'A copying error that introduces variety. With a probability m per position, a tape of length G receives on average mG of them. Beyond a certain number selection can no longer repair the damage.',
    ],
    [
      'Il nastro e la sua copia, con una posizione alterata.',
      'The tape and its copy, with one position altered.',
    ],
  ],
];
