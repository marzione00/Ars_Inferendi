// Voci dei capitoli su alberi, reti, testo e memoria, nello stesso formato di voci-informazione.mjs.
export const structures = [
  [
    'supervisionato',
    ['Apprendimento supervisionato e non supervisionato', 'Supervised and unsupervised learning'],
    '(x, y) · x',
    'strutture#domanda strutture#gruppi',
    'albero kmeans rinforzo',
    [
      'Nel primo caso ogni esempio porta con sé la risposta giusta, e il modello impara a prevederla. Nel secondo le risposte mancano, e si cerca una struttura nei dati stessi.',
      'In the first case each example carries the right answer with it, and the model learns to predict it. In the second the answers are missing, and a structure is sought in the data themselves.',
    ],
    [
      'Le stesse schede con e senza il nome della stazione.',
      'The same cards with and without the name of the station.',
    ],
  ],
  [
    'guadagno',
    ['Guadagno di informazione', 'Information gain'],
    'G = H(Y) − H(Y ∣ R)',
    'strutture#guadagno',
    'albero mutua entropia-condizionata guadagno-kalman',
    [
      'Riduzione media dell’entropia delle classi dopo la risposta a una domanda. Un albero che usa questo criterio sceglie a ogni nodo la domanda che dà il maggior guadagno.',
      'The mean reduction of the entropy of the classes after the answer to a question. A tree that uses this criterion chooses the question with the greatest gain at each node.',
    ],
    [
      'Otto schede fra due stazioni, un bit di dubbio. La domanda «sei tacche o più?» ne toglie 0,549.',
      'Eight cards between two stations, one bit of doubt. The question “six notches or more?” removes 0.549.',
    ],
  ],
  [
    'albero',
    ['Albero di decisione', 'Decision tree'],
    'x ≥ b',
    'strutture#laboratorio strutture#ramo',
    'guadagno foresta boosting overfitting',
    [
      'Successione di domande su una misura alla volta. La prima si chiama radice, i gruppi finali foglie. Ogni foglia risponde con le frequenze delle schede che vi sono cadute.',
      'A sequence of questions about one measurement at a time. The first is called the root, the final groups leaves. Each leaf answers with the frequencies of the cards that fell into it.',
    ],
    [
      'Sotto le sei tacche tre schede di Helion-9. Dalle sei in su una di Helion-9 e quattro di Nereide-7.',
      'Below six notches three cards from Helion-9. From six upwards one from Helion-9 and four from Nereide-7.',
    ],
  ],
  [
    'kmeans',
    ['K-means', 'K-means'],
    'min ∑ ‖x − c‖²',
    'strutture#centri strutture#arresto strutture#quanti',
    'mse miscela em supervisionato',
    [
      'Procedimento che divide i dati in k gruppi, ripetendo due operazioni. Ogni dato va al centro più vicino, poi ogni centro si porta nella media dei propri dati. Il punto d’arresto può dipendere dai centri di partenza.',
      'A procedure that divides the data into k groups by repeating two operations. Each datum goes to the nearest centre, then each centre moves to the mean of its own data. Where it stops may depend on the initial centres.',
    ],
  ],
];
export const nets = [
  [
    'neurone',
    ['Neurone artificiale', 'Artificial neuron'],
    'σ(w · x + b)',
    'generazione#avanti strati#lettura',
    'percettrone sigmoide relu nascosto',
    [
      'Unità che somma gli ingressi, ciascuno moltiplicato per un peso, aggiunge un termine costante e passa il risultato per una funzione non lineare. Il nome ricorda l’origine dell’idea, e la somiglianza con la cellula si ferma presto.',
      'A unit that adds its inputs, each multiplied by a weight, adds a constant term and passes the result through a non-linear function. The name recalls the origin of the idea, and the likeness to the cell soon ends.',
    ],
    ['Tre ingressi, tre pesi e un’uscita.', 'Three inputs, three weights and one output.'],
  ],
  [
    'nascosto',
    ['Strato nascosto e rappresentazione', 'Hidden layer and representation'],
    'h',
    'strati#strati generazione#lettura strati#xor',
    'neurone relu xor autoencoder embedding',
    [
      'Strato intermedio fra gli ingressi e le uscite. Di regola gli esempi non ne prescrivono i valori. I numeri che vi si formano sono la rappresentazione dell’ingresso, cioè la forma in cui la rete lo ha riscritto per rispondere.',
      'A layer between the inputs and the outputs. The examples generally leave its values unspecified. The numbers that form there are the representation of the input, that is, the form in which the network has rewritten it in order to answer.',
    ],
    [
      'Due ingressi, due domande intermedie, una risposta.',
      'Two inputs, two intermediate questions, one answer.',
    ],
  ],
  [
    'backprop',
    ['Propagazione all’indietro', 'Backpropagation'],
    'dL/dw = dL/dh · dh/dw',
    'generazione#errore generazione#laboratorio memoria#ritorno',
    'derivata grad jacobiana svanito',
    [
      'Calcolo ordinato delle derivate della perdita rispetto a tutti i pesi. Si parte dall’uscita e a ogni passaggio si moltiplica per la derivata locale. Dove si riuniscono più vie se ne sommano i contributi.',
      'An ordered calculation of the derivatives of the loss with respect to all the weights. It starts from the output and multiplies by the local derivative at each step. Where several paths meet, their contributions are added.',
    ],
  ],
  [
    'campionamento',
    ['Campionamento', 'Sampling'],
    'x ∼ Q',
    'generazione#ritmo gpt#scelta',
    'autoregressiva temperatura nucleo particelle',
    [
      'Scelta di un esito a sorte, con le probabilità stabilite da un modello. A ogni esito si assegna un tratto di lunghezza pari alla sua probabilità. Un numero estratto uniformemente fra zero e uno sceglie il tratto.',
      'The choice of an outcome at random, with the probabilities set by a model. Each outcome is given a segment equal in length to its probability. A number drawn uniformly between zero and one selects the segment.',
    ],
    [
      'Lo zero occupa un ottavo del segmento. La ruota indica 0,42, e si scrive uno.',
      'Zero takes up an eighth of the segment. The wheel shows 0.42, and one is written.',
    ],
  ],
  [
    'autoregressiva',
    ['Generazione autoregressiva', 'Autoregressive generation'],
    '∏ P(xₜ ∣ x₁ … xₜ₋₁)',
    'generazione#ritmo gpt#bersaglio',
    'campionamento markov gpt ngramma autocorrelazione',
    [
      'Generazione nella quale ogni elemento prodotto rientra fra gli ingressi del passo seguente. Un errore resta scritto e può influire su ciò che viene dopo.',
      'Generation in which each element produced goes back among the inputs of the next step. An error stays on record and may affect what follows.',
    ],
  ],
];
export const language = [
  [
    'ngramma',
    ['N-gramma', 'N-gram'],
    'P(w ∣ u, v)',
    'testo#laboratorio',
    'markov smoothing token autoregressiva',
    [
      'Gruppo di n parole consecutive. Un modello a n-grammi conta quante volte una parola abbia seguito le n − 1 precedenti, e ignora tutto ciò che sta prima.',
      'A group of n consecutive words. An n-gram model counts how many times a word has followed the n − 1 before it, and ignores all that lies further back.',
    ],
    [
      'Un trigramma vede «del vicino» e ha perduto il soggetto.',
      'A trigram sees “del vicino” and has lost the subject.',
    ],
  ],
  [
    'smoothing',
    ['Smoothing dei conteggi', 'Smoothing of counts'],
    '(c + α)/(N + α V)',
    'testo#ignoto testo#riserva',
    'ngramma good-turing perplessita prior',
    [
      'Correzione dei conteggi che riserva una parte di probabilità agli esiti mai osservati. Aggiungere una tacca a ogni voce equivale alla regola di Laplace.',
      'A correction of the counts that keeps part of the probability for outcomes never observed. Adding one tally to each entry is Laplace’s rule.',
    ],
  ],
  [
    'good-turing',
    ['Stima di Good e Turing', 'Good–Turing estimate'],
    'n₁/N',
    'testo#lettura testo#riserva',
    'smoothing ngramma',
    [
      'Stima della probabilità complessiva di ciò che non si è ancora incontrato. Si divide il numero delle specie comparse una sola volta per il numero totale delle osservazioni.',
      'An estimate of the overall probability of what has not yet been met. Divide the number of species seen just once by the total number of observations.',
    ],
    [
      'Venti parole nei quattro dispacci. I quattro verbi vi compaiono una volta sola.',
      'Twenty words in the four dispatches. The four verbs appear there only once.',
    ],
  ],
  [
    'token',
    ['Token', 'Token'],
    'tᵢ ∈ {1 … V}',
    'testo#token',
    'bpe onehot embedding',
    [
      'Unità in cui un testo viene diviso prima di essere consegnato al modello. Può essere una parola, una sua parte o un segno. L’insieme dei token ammessi si chiama vocabolario.',
      'The unit into which a text is divided before it is handed to the model. It can be a word, a part of one or a mark. The set of allowed tokens is called the vocabulary.',
    ],
    [
      'Le parole «cane» e «cani» composte con tre caratteri di piombo diversi, «can», «e» e «i».',
      'The words “cane” and “cani” set with three distinct sorts of type, “can”, “e” and “i”.',
    ],
  ],
  [
    'bpe',
    ['BPE', 'BPE'],
    'c a → ca',
    'testo#token',
    'token ngramma onehot',
    [
      'Da byte pair encoding. Procedimento che costruisce il vocabolario fondendo ogni volta una delle coppie di segni vicini più frequenti. Una parola comune può finire in un solo token, mentre una rara resta spesso divisa.',
      'From byte pair encoding. A procedure that builds the vocabulary by merging one of the most frequent pairs of adjacent signs at each step. A common word may become a single token, while a rare one often stays divided.',
    ],
  ],
  [
    'onehot',
    ['Vettore one-hot', 'One-hot vector'],
    '(0, …, 1, …, 0)',
    'testo#tabella',
    'vettore embedding token',
    [
      'Lista di zeri con un solo uno, nel posto che spetta alla parola. Moltiplicata per una tabella ne estrae la riga corrispondente.',
      'A list of zeros with a single one, in the place that belongs to the word. Multiplied by a table it extracts the corresponding row.',
    ],
    [
      'L’uno al secondo posto sceglie la seconda riga.',
      'The one in second place selects the second row.',
    ],
  ],
  [
    'vettore',
    ['Vettore', 'Vector'],
    'x ∈ ℝᵈ',
    'testo#tabella mathematica#vettori',
    'embedding jacobiana onehot attenzione',
    [
      'Lista ordinata di numeri. Si può sommare a un’altra di uguale lunghezza e moltiplicare per un numero, e si rappresenta con una freccia. Il prodotto scalare dipende dalle lunghezze delle due frecce e dall’angolo che formano.',
      'An ordered list of numbers. It can be added to another of equal length and multiplied by a number, and it is drawn as an arrow. The dot product depends on the lengths of the two arrows and the angle between them.',
    ],
    [
      'Tre passi lungo un asse e due lungo l’altro.',
      'Three steps along one axis and two along the other.',
    ],
  ],
  [
    'perplessita',
    ['Perplessità', 'Perplexity'],
    '2ᴸ',
    'testo#costo',
    'incrociata sorpresa gpt',
    [
      'Due elevato al costo medio in bit per token. Indica quante alternative equiprobabili darebbero lo stesso costo.',
      'Two raised to the mean cost in bits per token. It tells how many equally likely alternatives would give the same cost.',
    ],
    [
      'Due bit per token equivalgono a quattro alternative di uguale probabilità.',
      'Two bits per token are equivalent to four alternatives of equal probability.',
    ],
  ],
];
export const layers = [
  [
    'percettrone',
    ['Percettrone', 'Perceptron'],
    'w · x ≷ 0',
    'strati#lettura',
    'neurone xor svm',
    [
      'Macchina di Frank Rosenblatt che riconosceva figure regolando i propri pesi dopo ogni errore. Ripassando tutte le schede trova in un numero finito di correzioni una retta che separi nettamente le due classi, se ne esiste una.',
      'Frank Rosenblatt’s machine, which recognised figures by adjusting its own weights after each error. If a line strictly separates the cards of the two classes, repeated passes over the cards find one in a finite number of corrections.',
    ],
    [
      'Fotocellule, manopole mosse da motori e una lampada per la risposta.',
      'Photocells, knobs turned by motors and a lamp for the answer.',
    ],
  ],
  [
    'xor',
    ['XOR', 'XOR'],
    'x ⊕ y',
    'strati#xor strati#strati',
    'percettrone nascosto relu controllo',
    [
      'Operazione su due bit che vale uno se sono diversi, zero se sono uguali. Nessuna retta separa gli uni dagli zeri, e un solo neurone a soglia non può calcolarla. Con uno strato nascosto diventa possibile.',
      'An operation on two bits that gives one when they differ and zero when they agree. No line separates the ones from the zeros, so a single threshold neuron cannot compute it. With a hidden layer it becomes possible.',
    ],
    [
      'Le due caselle alte stanno su una diagonale, le basse sull’altra.',
      'The two high squares lie on one diagonal, the low ones on the other.',
    ],
  ],
  [
    'relu',
    ['ReLU', 'ReLU'],
    'max(0, z)',
    'strati#strati',
    'nascosto neurone sigmoide',
    [
      'Da rectified linear unit. Funzione che lascia passare i numeri positivi e annulla i negativi. La derivata vale zero a sinistra dell’origine e uno a destra. Nel punto di piega non esiste e per il calcolo si sceglie di solito zero.',
      'From rectified linear unit. A function that lets positive numbers through and sets negative ones to zero. Its derivative is zero to the left of the origin and one to the right. At the bend the derivative does not exist. In calculations it is customary to use zero there.',
    ],
    [
      'Piatta a sinistra dello zero, di pendenza uno a destra.',
      'Flat to the left of zero, with slope one to the right.',
    ],
  ],
  [
    'logit',
    ['Logit', 'Logit'],
    'zᵢ',
    'strati#softmax',
    'softmax sigmoide temperatura',
    [
      'Punteggio reale che precede la trasformazione in probabilità. Nella softmax contano le differenze fra i punteggi, e aggiungere a tutti la stessa quantità non cambia le probabilità.',
      'A real score that comes before the transformation into a probability. In the softmax only the differences between scores matter. Adding the same amount to all of them leaves the probabilities unchanged.',
    ],
    [
      'Quattro punteggi, due sopra lo zero e due sotto.',
      'Four scores, two above zero and two below.',
    ],
  ],
  [
    'softmax',
    ['Softmax', 'Softmax'],
    'exp(zᵢ) / ∑ exp(zⱼ)',
    'strati#softmax transformer#riga',
    'logit sigmoide temperatura attenzione',
    [
      'Funzione che converte una lista di punteggi in probabilità positive di somma uno. Con due soli punteggi si riduce alla sigmoide della loro differenza.',
      'A function that converts a list of scores into positive probabilities summing to one. With only two scores it reduces to the sigmoid of their difference.',
    ],
  ],
  [
    'sgd',
    ['Discesa stocastica e batch', 'Stochastic descent and batch'],
    'w − η ∇Lᵦ',
    'strati#ottimizzatore gpt#allenamento',
    'grad tasso adam',
    [
      'Discesa del gradiente nella quale ogni correzione usa soltanto alcuni esempi, il batch. Se i gruppi di pari grandezza sono tutti equiprobabili, la media dei loro gradienti dà quello dell’intero insieme. Il risparmio di calcolo permette molte più correzioni.',
      'Gradient descent in which each correction uses only a few examples, the batch. If all batches of a given size are equally likely, the mean of their gradients equals the gradient over all the examples. The saving in computation allows many more corrections.',
    ],
    [
      'Quattro dispacci e uno solo estratto per la correzione.',
      'Four dispatches and a single one drawn for the correction.',
    ],
  ],
  [
    'adam',
    ['Adam', 'Adam'],
    '−η m̂ / (√ŝ + ε)',
    'strati#ottimizzatore gpt#allenamento',
    'sgd tasso grad esponenziale',
    [
      'Metodo che tiene per ogni peso due medie esponenziali, della pendenza e del suo quadrato. Corretto l’avvio da zero, divide la prima per la radice della seconda, aumentata di un piccolo ε per evitare di dividere per zero.',
      'A method that keeps two exponential averages for each weight, one of the slope and one of its square. After correcting for the start at zero it divides the first by the square root of the second plus a small ε to avoid division by zero.',
    ],
    [
      'Due gradienti di grandezza assai diversa e i passi che ne ricavano i due metodi.',
      'Two gradients of very different size and the steps that the two methods draw from them.',
    ],
  ],
  [
    'embedding',
    ['Embedding', 'Embedding'],
    'E ∈ ℝⱽˣᵈ',
    'strati#vettori gpt#calcolo',
    'vettore onehot token nascosto',
    [
      'Vettore appreso che rappresenta un token. Parole usate in contesti simili possono ricevere vettori vicini, senza che alcuno abbia indicato la somiglianza.',
      'A learned vector that represents a token. Words used in similar contexts may receive vectors close to one another, although no one has pointed out the likeness.',
    ],
    [
      'Tre parole su una mappa disegnata per esempio. «Cane» e «cucciolo» hanno ricevuto vettori vicini.',
      'Three words on a map drawn as an example. “Cane” and “cucciolo” have received vectors close together.',
    ],
  ],
  [
    'jacobiana',
    ['Matrice jacobiana', 'Jacobian matrix'],
    '∂yᵢ/∂xⱼ',
    'mathematica#gradiente visione#resnet',
    'derivata backprop vettore',
    [
      'Tabella delle derivate di ogni uscita rispetto a ogni ingresso. La jacobiana di due passaggi successivi è il prodotto delle due tabelle, quella del secondo passaggio a sinistra.',
      'The table of the derivatives of each output with respect to each input. The Jacobian of two successive steps is the product of the two tables, with that of the second step on the left.',
    ],
    [
      'Le uscite x + 2y e x + y hanno per jacobiana questa tabella.',
      'The outputs x + 2y and x + y have this table as their Jacobian.',
    ],
  ],
];
export const memories = [
  [
    'hopfield',
    ['Rete di Hopfield', 'Hopfield network'],
    'xᵢ ← sgn ∑ wᵢⱼ xⱼ',
    'memoria#lettura memoria#ricordi',
    'oja stato energia-libera',
    [
      'Rete nella quale ogni unità è collegata a tutte le altre con pesi simmetrici. Quando un ricordo è uno stato stabile, alla rete può bastare un frammento per ritrovarlo.',
      'A network in which each unit is connected to all the others with symmetric weights. When a memory is a stable state, a fragment may be enough for the network to recover it.',
    ],
  ],
  [
    'rnn',
    ['Rete ricorrente', 'Recurrent network'],
    'hₜ = f(hₜ₋₁, xₜ)',
    'memoria#laboratorio',
    'stato svanito lstm gru',
    [
      'In sigla RNN. Rete che legge una sequenza un elemento alla volta e aggiorna ogni volta il medesimo appunto. I pesi sono gli stessi a tutti i passi.',
      'RNN for short. A network that reads a sequence one element at a time and updates the same note each time. The weights are the same at every step.',
    ],
    [
      'Quattro letture e l’appunto che passa dall’una all’altra.',
      'Four readings and the note that passes from one to the next.',
    ],
  ],
  [
    'stato',
    ['Stato nascosto', 'Hidden state'],
    'hₜ',
    'memoria#laboratorio catena#lettura',
    'rnn lstm markov nascosto hmm',
    [
      'In una rete ricorrente è la lista di numeri che riassume tutto ciò che essa ha letto. La sua lunghezza è fissa, qualunque sia quella del testo. In un modello di Markov nascosto la stessa espressione indica lo stato vero della catena, che nessuno osserva.',
      'In a recurrent network it is the list of numbers that sums up all that the network has read. Its length is fixed, whatever the length of the text. In a hidden Markov model the same expression denotes the true state of the chain, which nobody observes.',
    ],
    [
      'Un appunto riscritto cinque volte senza nuove letture. Ne resta meno di un quarto.',
      'A note rewritten five times with no new readings. Less than a quarter of it is left.',
    ],
  ],
  [
    'svanito',
    ['Gradiente che svanisce o esplode', 'Vanishing or exploding gradient'],
    '∏ fₜ',
    'memoria#ritorno visione#resnet',
    'backprop rnn lstm residua',
    [
      'Effetto delle molte moltiplicazioni che il segnale d’errore subisce risalendo una rete profonda o una lunga sequenza. Con un fattore costante di modulo minore di uno il segnale si estingue, con uno di modulo maggiore di uno cresce senza limite.',
      'The effect of the many multiplications that the error signal undergoes on its way back through a deep network or a long sequence. With a constant factor of magnitude less than one the signal dies out. With one of magnitude greater than one it grows without bound.',
    ],
  ],
  [
    'lstm',
    ['LSTM', 'LSTM'],
    'cₜ = fₜ cₜ₋₁ + iₜ gₜ',
    'memoria#lstm',
    'gru svanito stato rnn',
    [
      'Da long short-term memory. Cella ricorrente che conserva una memoria separata dall’uscita. Tre porte stabiliscono quanto dimenticare, quanto scrivere e quanto mostrare.',
      'From long short-term memory. A recurrent cell that keeps a memory separate from the output. Three gates decide how much to forget, how much to write and how much to show.',
    ],
    [
      'La memoria attraversa la cella sotto le tre porte.',
      'The memory crosses the cell beneath the three gates.',
    ],
  ],
  [
    'gru',
    ['GRU', 'GRU'],
    'hₜ = zₜ hₜ₋₁ + (1 − zₜ) gₜ',
    'memoria#gru',
    'lstm rnn stato',
    [
      'Da gated recurrent unit. Cella ricorrente con due porte e un solo stato. La porta di aggiornamento divide il nuovo appunto fra il vecchio contenuto e quello proposto.',
      'From gated recurrent unit. A recurrent cell with two gates and a single state. The update gate divides the new note between the old content and the one proposed.',
    ],
    [
      'Un solo stato e due porte, r per la rilettura e z per l’aggiornamento.',
      'A single state and two gates, r for the reset and z for the update.',
    ],
  ],
  [
    'encoder',
    ['Encoder e decoder', 'Encoder and decoder'],
    'x → h → y',
    'memoria#riassunto transformer#famiglie',
    'attenzione autoencoder transformer',
    [
      'La prima parte trasforma l’ingresso in una rappresentazione, la seconda ne ricava l’uscita, nella traduzione una parola alla volta. Se fra le due passa un solo vettore, una frase lunga vi entra a fatica.',
      'The first part turns the input into a representation, the second derives the output from it, one word at a time in translation. If a single vector passes between the two, a long sentence hardly fits into it.',
    ],
    [
      'Tutto ciò che il decoder riceve passa per h.',
      'All that the decoder receives passes through h.',
    ],
  ],
];
