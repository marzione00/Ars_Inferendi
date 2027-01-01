# lettura

### La riduzione di un testo

L’esperimento del 1951 serviva a Shannon per stimare l’entropia della lingua inglese, della quale nessuno possedeva una tavola di probabilità sufficiente. Chi parla una lingua ne conosce la statistica senza saperla enunciare, e il numero dei tentativi necessari a indovinare la lettera successiva ne dà una misura indiretta. Il procedimento si può descrivere in generale, sostituendo al lettore una regola qualsiasi purché sempre uguale a sé stessa.

Sia $\mathcal{X}$ un insieme finito di $V$ simboli. Si dica **predittore** una funzione che a ogni testo già letto associa un ordinamento dei $V$ simboli, dal più al meno atteso. Dato un testo $w_1, \ldots, w_n$, si indichi con $r_i$ il posto occupato da $w_i$ nell’ordinamento che il predittore associa a $w_1, \ldots, w_{i-1}$. La sequenza $r_1, \ldots, r_n$ è il testo ridotto.

:::proposizione{#riduzione} Riduzione di Shannon
Il testo ridotto determina il testo. Se il testo è estratto da una distribuzione $P$, e se $\bar{R}$ è una variabile che assume il valore $r$ con la frequenza media $\bar{q}(r) = \frac{1}{n} \sum_i P(r_i = r)$, si ha

$$H(w_1, \ldots, w_n) \le n\, H(\bar{R}).$$ {#limite-ranghi}
:::

:::dimostrazione
Con lo stesso predittore, il destinatario ricostruisce il testo dai ranghi come nel [gioco delle lettere](../compressione/#testo-ridotto). Abbiamo già dimostrato che l’entropia del testo non supera la somma delle entropie dei ranghi. Resta da sostituire i molti conteggi, uno per posizione, con un conteggio comune. Per la concavità dell’entropia, la media delle entropie dei singoli $r_i$ non supera l’entropia della distribuzione media $\bar{q}$. Moltiplicando per il numero di posizioni si ottiene la tesi.
:::

Nella (@limite-ranghi) entrano le probabilità dei ranghi, che possiamo stimare contando i tentativi. [MacKay (§ 6.1)]({{fonte:mackay}}) riporta i risultati per una frase inglese di 36 caratteri, scelti fra ventisei lettere e lo spazio. Il lettore ne indovinò 24 al primo tentativo e 6 al secondo. Per gli altri 6 gli occorsero da tre a diciassette tentativi. Le frequenze osservate danno un’entropia di 1,682 bit, contro i 4,755 di ventisette simboli equiprobabili. Il primo numero descrive la prova. Una sola frase non garantisce un limite superiore per l’intera lingua.

La dimostrazione impiega una sola ipotesi, l’identità dei due predittori, che è più impegnativa di quanto appaia. In una macchina che calcola con numeri arrotondati l’ordine delle operazioni può modificare l’ultima cifra di un punteggio, e uno scambio fra due voci quasi equiprobabili altera la ricostruzione da quel punto fino al termine del messaggio. I due apparecchi devono perciò condividere, oltre ai pesi, anche l’esatta successione dei calcoli.

# laboratorio

### Che cosa va perduto nel lessico

La trasformazione del testo in indici è una funzione $\tau$ definita sulle sequenze di parole, con valori nelle sequenze di numeri fra zero e $V - 1$. Sulle sequenze di parole del lessico già ridotte in minuscolo essa è invertibile. Tutte le altre sono portate nell’indice 1, e la funzione cessa di essere iniettiva: «il lupo del vicino» e «il topo del vicino» hanno la medesima immagine.

Se $x$ è un testo e $t = \tau(x)$, la regola della catena dà

$$-\log_2 P(x) = -\log_2 P(t) - \log_2 P(x ∣ t).$$ {#costo-lessico}

Il modello si occupa del primo addendo e ignora il secondo, che è nullo quando gli indici determinano il testo con certezza. Due modelli con lessici differenti attribuiscono quindi costi a oggetti differenti, e quello che confina più parole nell’indice comune può ottenere un costo apparentemente minore. Il confronto è lecito a parità di lessico, oppure dopo avere aggiunto a ciascuno il secondo termine della (@costo-lessico). I [caratteri di piombo](../testo/#token) del capitolo sul testo eliminano la difficoltà, poiché ogni parola si può comporre con pezzi noti.

### Il costo minimo del registro

Il registro contiene quattro soggetti e nove complementi, e il verbo è fissato dal soggetto. Le frasi possibili sono $4 \cdot 9 = 36$, e la macchina ne ha lette ventotto. Conviene stabilire quale costo si possa sperare di raggiungere.

:::proposizione{#costo-uniforme} Costo minimo di un insieme di frasi
Sia $S$ un insieme di $M$ frasi e sia $Q$ una distribuzione di probabilità sulle frasi con $Q(S)>0$. Se una frase è estratta da $S$ con probabilità uniforme, il costo medio soddisfa

$$-\frac{1}{M} \sum_{x \in S} &\log_2 Q(x) = \log_2 M \\
&- \log_2 Q(S) + \KL(U \,\|\, Q_S),$$ {#scomposizione-costo}

dove $Q(S)$ è la probabilità complessiva che $Q$ assegna a $S$, $Q_S$ la distribuzione $Q$ condizionata a $S$ e $U$ quella uniforme. Nessun modello può quindi scendere sotto $\log_2 M$ bit per frase.
:::

:::dimostrazione
Per ogni $x$ in $S$ si ha $Q(x) = Q(S)\, Q_S(x)$. La media di $-\log_2 Q_S(x)$ rispetto alla distribuzione uniforme è l’entropia di questa, cioè $\log_2 M$, aumentata della divergenza fra $U$ e $Q_S$. Gli ultimi due addendi della (@scomposizione-costo) sono non negativi, il primo dei due perché $Q(S)$ non supera uno.
:::

Per le trentasei frasi il limite è $\log_2 36 \approx 5{,}170$ bit, due per il soggetto e 3,170 per il complemento, mentre il verbo e il punto sono gratuiti per chi conosca la regola. Il nostro modello spende in media 6,181 bit. L’eccesso di 1,011 bit si divide secondo la (@scomposizione-costo): la macchina assegna alle trentasei frasi una probabilità complessiva di 0,850, e disperde il resto su frasi estranee al registro, con un costo di 0,234 bit; i rimanenti 0,777 dipendono dalla disuguaglianza con cui la probabilità è ripartita fra le frasi corrette.

Un modello che riproducesse le frequenze delle ventotto frasi lette spenderebbe su di esse soltanto $\log_2 28 \approx 4{,}807$ bit, e assegnerebbe probabilità nulla e costo infinito alle otto rimanenti. La distanza fra questo caso e il limite di 5,170 bit misura ciò che si intende con generalizzazione in un esempio tanto piccolo.

# bersaglio

### La perdita come verosimiglianza

Si indichino con $\theta$ i pesi e con $Q_\theta(w ∣ c)$ la probabilità che il modello assegna alla parola $w$ dopo il contesto $c$, cioè dopo tutte le parole precedenti della frase. Siano $N(c, w)$ il numero delle volte in cui, nel registro, $w$ segue $c$, e $N$ il numero complessivo delle posizioni.

:::definizione{#def-perdita} Perdita di un modello linguistico
La perdita è il costo medio per posizione,

$$L(\theta) = -\frac{1}{N} \sum_{c, w} N(c, w) \log_2 Q_\theta(w ∣ c).$$ {#perdita-gpt}
:::

La probabilità che il modello assegna all’intero registro è il prodotto delle probabilità delle singole parole, e il suo logaritmo cambiato di segno e diviso per $N$ è la (@perdita-gpt). Rendere minima la perdita equivale a scegliere i pesi che rendono massima la probabilità dei dati, secondo il principio di [massima verosimiglianza](../inferenza/#limiti). La quantità $2^{L}$ si chiama perplessità, ed è il numero di voci equiprobabili che darebbero lo stesso costo ([Murphy I, § 6.1.5]({{fonte:murphy1}})). La somma contiene una posizione per ogni parola del testo, e nessuna risposta deve essere aggiunta a mano: è questo il significato di apprendimento auto-supervisionato.

La massima verosimiglianza sceglie, fra i modelli disponibili, quello che rende minima la divergenza dalle frequenze osservate, se il minimo esiste ([Murphy I, § 6.2.5]({{fonte:murphy1}})). In un modello linguistico ogni contesto contribuisce in proporzione alla sua frequenza.

:::proposizione{#minimo-perdita} Minimo della perdita
Posto $N(c) = \sum_w N(c, w)$ e $\hat{P}(w ∣ c) = N(c, w)/N(c)$, si ha

$$L(\theta) &= \sum_c \frac{N(c)}{N} H(\hat{P}(\cdot ∣ c)) \\
&+ \sum_c \frac{N(c)}{N} \KL(\hat{P}(\cdot ∣ c) \,\|\, Q_\theta(\cdot ∣ c))$$ {#scomposizione-perdita}

Il primo termine è un limite inferiore. Si raggiunge se e soltanto se $Q_\theta(w ∣ c) = \hat{P}(w ∣ c)$ per ogni parola e ogni contesto osservato.
:::

:::dimostrazione
Si raccolgano nella (@perdita-gpt) i termini con lo stesso contesto. Per ciascuno la somma su $w$ è l’entropia incrociata fra $\hat{P}(\cdot ∣ c)$ e $Q_\theta(\cdot ∣ c)$, che si scompone in [entropia e divergenza](../informazione/#costo-risparmiare). L’entropia non dipende dai pesi, e la divergenza si annulla soltanto quando le due distribuzioni coincidono.
:::

Se si può compilare una riga indipendente per ogni contesto, basta il [registro dei conteggi](../testo/#laboratorio) per raggiungere il limite della (@scomposizione-perdita). Nel piccolo GPT gli stessi pesi servono a più righe. Inoltre, con punteggi finiti, la softmax assegna una probabilità positiva anche alle parole mai osservate in quel contesto. La divergenza media può quindi tendere a zero senza annullarsi per alcuna scelta finita dei pesi. Per sapere come si comporta la rete con frasi nuove occorre provarla su frasi escluse dall’addestramento.

Va notato infine che nella (@perdita-gpt) ogni contesto è formato da parole del registro, secondo il procedimento detto *teacher forcing*, nel quale il maestro impone alla macchina il passato corretto. Quando la macchina scrive, il contesto è formato dalle parole che essa stessa ha scelto, e un errore iniziale può condurla in situazioni che nessuna correzione ha mai riguardato ([Murphy I, § 15.2.4]({{fonte:murphy1}})).

:::esempio{#costo-frase} Il costo di una frase
La probabilità di una frase è il prodotto delle probabilità delle sue parole, ciascuna data quelle che la precedono, e il costo è la somma dei costi. Il punto finale si conta, l’inizio no. Per confrontare due macchine si divide il totale per il numero delle parole, a parità di lessico.
:::

# calcolo

### Dal vettore finale alle probabilità

Le operazioni che portano al vettore finale sono quelle del [capitolo precedente](../transformer/#blocco). Sia $\mathbf{h}$ il vettore riga di $D$ coordinate che esce dall’ultima normalizzazione, e sia $U$ la matrice dei pesi di uscita, con $D$ righe e una colonna $\mathbf{u}_w$ per ogni voce. I punteggi e le probabilità sono

$$z_w = \mathbf{h} \cdot \mathbf{u}_w, \quad q_w = \frac{e^{z_w}}{\sum_{v} e^{z_v}}.$$ {#uscita}

Aggiungendo una stessa costante a tutti i punteggi le probabilità restano invariate, poiché il fattore comune si semplifica. Un punteggio isolato è quindi privo di significato, e soltanto le differenze ne hanno uno:

$$\ln \frac{q_a}{q_b} = z_a - z_b = \mathbf{h} \cdot (\mathbf{u}_a - \mathbf{u}_b).$$ {#quota-uscita}

La (@quota-uscita) è una funzione lineare di $\mathbf{h}$. L’insieme dei vettori per i quali la voce $a$ è preferita alla voce $b$ è un semispazio, e quello dei vettori per i quali $a$ è la più probabile di tutte è l’intersezione di $V - 1$ semispazi, cioè un insieme convesso. L’ultimo passaggio si limita a separare con dei piani, e tutto ciò che nella previsione vi è di complesso deve essere già avvenuto nei due blocchi, ai quali spetta il compito di portare in regioni diverse le frasi con soggetto singolare e quelle con soggetto plurale.

### Quante distribuzioni sono raggiungibili

:::proposizione{#rango-uscita} Rango dei logaritmi delle probabilità
Si considerino $C$ contesti qualsiasi e la matrice $\Lambda$ di $C$ righe e $V$ colonne che contiene i logaritmi delle probabilità (@uscita). Il suo rango non supera $D + 1$.
:::

:::dimostrazione
Per il contesto $c$ si ha $\ln q_w(c) = \mathbf{h}(c) \cdot \mathbf{u}_w - \ln Z(c)$, dove $Z(c)$ è la somma degli esponenziali. La matrice $\Lambda$ è perciò la somma del prodotto di due matrici di dimensione interna $D$, che ha rango al più $D$, e di una matrice con le colonne tutte uguali, che ha rango uno.
:::

Nel modello di questo capitolo il limite è inoperante, perché $D + 1 = 33$ supera le 26 voci del lessico. I modelli grandi hanno decine di migliaia di voci e vettori di poche migliaia di coordinate, e la [@rango-uscita] esclude allora che le distribuzioni associate a contesti diversi siano scelte liberamente. [Yang e altri (2018)]({{fonte:arxiv1711_03953}}) hanno chiamato questo vincolo la strozzatura della softmax, e hanno mostrato che attenuandolo la previsione migliora.

:::esempio{#ricostruire-punteggio-abbaia} Ricostruire il punteggio di «abbaia»
La prima coordinata finale è 1,98028, e il peso che la unisce ad «abbaia» 0,43854. Il loro prodotto, 0,86844, è il primo dei 32 addendi, la cui somma è 7,02793. L’esponenziale è circa 1.127,69, la somma degli esponenziali di tutte le voci 1.161,65. Il quoziente è 0,97077, e il costo 0,043 bit. I numeri si leggono nel [pannello](#banco) del laboratorio.
:::

:::esempio{#contare-pesi} Contare i pesi
Le tabelle delle parole, dei posti e dell’uscita hanno 26, 16 e 26 righe o colonne di 32 numeri, in tutto $32\,(26 + 16 + 26) = 2176$. Ogni blocco ha quattro tabelle quadrate per l’attenzione e due rettangolari per la rete interna, cioè $4 \cdot 32^2 + 2 \cdot 32 \cdot 64 = 8192$ numeri. Con due blocchi il totale è $2176 + 2 \cdot 8192 = 18560$.
:::

# allenamento

### L’errore sui punteggi

L’addestramento richiede la derivata della perdita rispetto a ogni peso, e il primo passo riguarda i punteggi. Il costo in unità naturali di una parola osservata $w$ è $\ell = -\ln q_w$.

:::proposizione{#errore-punteggi} Derivata del costo rispetto ai punteggi
Posto $y_v = 1$ se $v = w$ e $y_v = 0$ altrimenti, si ha

$$\frac{\partial \ell}{\partial z_v} = q_v - y_v, \quad \frac{\partial \ell}{\partial \mathbf{u}_v} = (q_v - y_v)\, \mathbf{h}.$$ {#errore}
:::

:::dimostrazione
La prima formula è quella del [segnale d’errore di una softmax](../generazione/#piu-due-simboli), in unità naturali. La seconda si ottiene dalla prima con la regola di derivazione delle funzioni composte, giacché per la (@uscita) $z_v = \mathbf{h} \cdot \mathbf{u}_v$.
:::

La (@errore) vale per il costo in nat. Per leggere le due derivate in bit si divide ciascuna per $\ln 2$. Se alla parola osservata la macchina assegnava probabilità $1/2$, la derivata rispetto al suo punteggio vale $-0{,}5$ in nat e circa $-0{,}721$ in bit.

L’errore è la differenza fra la probabilità assegnata e quella che il registro richiede. Le sue componenti hanno somma nulla, e ciò che si sottrae ai punteggi delle voci assenti viene dato a quello della voce presente. La (@errore) mostra anche perché le correzioni diminuiscano man mano che la macchina impara: quando la parola osservata ha probabilità 0,97, la componente che la riguarda vale soltanto $-0{,}03$. È la stessa formula della regressione logistica con più classi ([Murphy I, § 10.3.2]({{fonte:murphy1}})), della quale l’ultimo strato di un modello linguistico è un esempio con tante classi quante sono le voci. L’errore si propaga poi all’indietro attraverso i blocchi con il procedimento descritto nel capitolo sui [neuroni](../generazione/#errore).

### Il costo di una macchina non istruita

All’inizio i pesi sono casuali e il costo è 4,796 bit, più dei 4,700 che spenderebbe una scelta uniforme fra 26 voci. La differenza è un effetto generale.

:::proposizione{#costo-iniziale} Costo di punteggi casuali
Se i punteggi $z_1, \ldots, z_V$ sono variabili casuali con la stessa media, il costo medio di una voce qualsiasi fissata in anticipo non è inferiore a $\log_2 V$.
:::

:::dimostrazione
Sia $\mu$ la media comune. Il costo medio in unità naturali è $\mathbb{E}[\ln \sum_v e^{z_v}] - \mu$. La funzione $\ln \sum_v e^{z_v}$ è convessa, e per la disuguaglianza di Jensen la sua media non è inferiore al valore che assume quando ogni punteggio è sostituito da $\mu$, cioè a $\mu + \ln V$.
:::

Una macchina non istruita paga dunque le proprie preferenze arbitrarie, e il costo iniziale fornisce un controllo elementare dell’apparecchio. Un valore molto superiore a $\log_2 V$ può segnalare pesi iniziali troppo ampi. Un valore inferiore è possibile per caso in una singola prova. Se si ripete con regolarità, conviene controllare che la risposta non sia visibile prima del tempo.

### Quando interrompere

Ogni correzione usa otto frasi estratte a caso. Per ciascuna si calcola il costo medio per token e degli otto gradienti si fa la media. Se le frasi sono equiprobabili, il valore atteso è il gradiente della media dei ventotto costi per frase. Nella (@perdita-gpt), usata per le curve, una frase lunga pesa invece in proporzione al numero dei suoi token. Nel nostro caso il costo sulle frasi lette continua a scendere, mentre su quelle di controllo tocca il minimo di 1,258 al passo cento e poi risale. Fermarsi in quel punto è una forma di regolarizzazione ([Murphy I, § 4.5.6]({{fonte:murphy1}})).

Scegliere il passo per il quale il costo di controllo è minimo introduce un errore sistematico. Se $L_1, \ldots, L_m$ sono stime del costo di $m$ versioni del modello, ciascuna corretta in media, si ha

$$\mathbb{E}[&\min(L_1, \ldots, L_m)] \\
&\le \min(\mathbb{E}[L_1], \ldots, \mathbb{E}[L_m]),$$ {#ottimismo}

perché il minimo non supera alcuno dei suoi argomenti. La stima ottenuta scegliendo il minimo può quindi essere ottimista, e per la (@ottimismo) il giudizio finale spetta a frasi che non abbiano avuto parte né nelle correzioni né nella scelta. È la ragione per cui il registro è diviso in tre parti, e per cui il numero dei passi è stato fissato in anticipo.

# gemello

### Dal segmento alle cifre

La [divisione del segmento](../compressione/#codifica-aritmetica) ammette già previsioni che cambiano dopo ogni cifra. Il piccolo GPT le ricalcola dopo ogni parola. Il predittore stabilisce quanto spazio riservare a ogni voce, il codificatore scrive le cifre che individuano il segmento scelto ([MacKay, § 6.2]({{fonte:mackay}}), [Polyanskiy e Wu, § 13.1]({{fonte:polyanskiyWu}})). Si ordinino le $V$ voci e, letto il contesto $c$, si ponga

$$F(w ∣ c) = \sum_{v < w} Q(v ∣ c).$$ {#cumulata}

Se il segmento corrente comincia in $a$ e ha lunghezza $\lambda$, la parola $w$ lo sostituisce con quello che comincia in $a + \lambda F(w ∣ c)$ e ha lunghezza $\lambda\, Q(w ∣ c)$. Partendo da zero e uno, dopo l’ultima parola la lunghezza è il prodotto delle probabilità condizionate, cioè la probabilità $Q(x)$ dell’intero testo. Testi diversi hanno segmenti disgiunti, purché nessuno sia l’inizio di un altro, condizione che il punto finale assicura.

:::teorema{#lunghezza-aritmetica} Lunghezza del codice dell’intervallo
A ogni testo $x$ con $Q(x)>0$ si può assegnare una sequenza di

$$k(x) = \left\lceil \log_2 \frac{1}{Q(x)} \right\rceil + 1$$ {#cifre-intervallo}

cifre binarie, in modo che nessuna sequenza sia l’inizio di un’altra.
:::

:::dimostrazione
Una sequenza di $k$ cifre individua, fra zero e uno, l’insieme dei numeri il cui sviluppo binario comincia con quelle cifre, cioè un segmento di lunghezza $2^{-k}$ con il primo estremo multiplo di $2^{-k}$. Per la (@cifre-intervallo) si ha $2^{-k} \le Q(x)/2$. Sia $a$ l’inizio del segmento di $x$ e sia $m\, 2^{-k}$ il più piccolo multiplo di $2^{-k}$ non inferiore ad $a$, che dista da $a$ meno di $2^{-k}$. Allora

$$(m + 1)\, 2^{-k} < a + 2 \cdot 2^{-k} \le a + Q(x),$$

e il segmento individuato dalle $k$ cifre di $m$ è contenuto per intero in quello di $x$. I segmenti di testi diversi sono disgiunti, e tali sono quindi anche quelli delle rispettive sequenze. Se una sequenza fosse l’inizio di un’altra, il segmento della seconda sarebbe contenuto in quello della prima.
:::

La prima frase di prova costa 9,929 bit e richiede 11 cifre. Le altre tre costano 10,866, 9,318 e 7,749 bit e ne richiedono 12, 11 e 9, per un totale di 43. Se si concorda di codificare insieme le quattro frasi ripartendo a ogni punto dallo stesso modello, si arrotonda una sola volta. Per 37,862 bit bastano allora 39 cifre.

### Il confronto con il limite

Sia $P$ la distribuzione dei testi. Prendendo la media della (@cifre-intervallo) e ricordando la scomposizione dell’entropia incrociata si trova

$$H(P) + \KL(P \,\|\, Q) &\le \mathbb{E}[k(x)] \\
&< H(P) + \KL(P \,\|\, Q) + 2$$ {#limite-codice}

È il risultato che MacKay propone come esercizio 6.1. Nessun codice privo di ambiguità scende in media sotto $H(P)$. L’eccesso si compone di un prezzo per l’imperfezione del modello e di meno di due cifre per l’arrotondamento, che si pagano una sola volta per l’intero messaggio. Il codice di Huffman, che assegna un numero intero di cifre a ogni simbolo, può perderne quasi una per parola.

Vale anche il viceversa. Un codice le cui sequenze abbiano lunghezze $k(x)$ e nessuna sia l’inizio di un’altra soddisfa la [disuguaglianza di Kraft](../compressione/#spazio-occupato-parola), $\sum_x 2^{-k(x)} \le 1$, e definisce perciò un modello che assegna al testo $x$ una probabilità proporzionale a $2^{-k(x)}$. Comprimere e prevedere sono in questo senso il medesimo problema, e per la (@limite-codice) la perdita determina la lunghezza media del messaggio a meno di due cifre. Se anche il modello deve essere trasmesso, alla lunghezza del messaggio si aggiunge quella dei pesi, e la scelta fra due modelli diventa il confronto fra due lunghezze complessive ([MacKay, § 28.3]({{fonte:mackay}})).

:::esempio{#prezzo-macchina} Il prezzo della macchina
Il gemello va spedito anch’esso. A 16 cifre per peso le tabelle ne occuperebbero 296.960. I pesi del libro sono scritti a 32 cifre e ne occupano 593.920. Le ventotto frasi di addestramento hanno 163 token, punti compresi, e a cinque cifre per token ne occuperebbero 815. Sulle quattro frasi di prova si risparmiano $120-43=77$ cifre ogni 24 token. A quel ritmo il costo dei pesi si recupererebbe dopo circa 185.100 token. È il criterio della [descrizione più breve](../compressione/#def-mdl). Per un registro di poche frasi conviene spedire il registro.
:::

# scelta

### Estrarre una parola

Le voci con le loro probabilità dividono il segmento fra zero e uno in $V$ tratti consecutivi. Un numero $u$ estratto con probabilità uniforme cade nel tratto di $w$ con probabilità uguale alla sua lunghezza, $q_w$, e l’estrazione riproduce così la distribuzione del modello. La stessa costruzione, percorsa a ritroso, è quella della (@cumulata): chi decodifica un messaggio e chi genera un testo compiono la medesima operazione, con cifre che nel primo caso provengono dalla linea e nel secondo dal caso.

Scegliere a ogni passo la voce più probabile è un procedimento diverso dal cercare la frase più probabile. Si supponga che la prima parola possa essere A, con probabilità 0,6, oppure B, con probabilità 0,4; che dopo A vi siano due seguiti equiprobabili e dopo B uno solo. La scelta passo per passo comincia con A e giunge a una frase di probabilità 0,3, mentre la frase che comincia con B ne ha 0,4.

### Temperatura e filtri

:::definizione{#temperatura-filtri} Temperatura, top-k e top-p
Dati i punteggi $z_w$ e un numero $T > 0$, la distribuzione a temperatura $T$ è

$$q_w^{(T)} = \frac{e^{z_w / T}}{\sum_v e^{z_v / T}}.$$ {#con-temperatura}

Il filtro top-k conserva le $k$ voci più probabili, il filtro top-p il più piccolo insieme di voci, prese in ordine di probabilità, la cui somma raggiunga $p$. In entrambi i casi le probabilità rimaste si dividono per la loro somma.
:::

Quando $T$ tende a zero, la (@con-temperatura) ripartisce la probabilità in parti uguali fra le voci di punteggio massimo. Quando $T$ cresce senza limite, tutte le voci diventano equiprobabili.

:::proposizione{#entropia-temperatura} L’entropia cresce con la temperatura
Sia $H(T)$ l’entropia in unità naturali di $q^{(T)}$. Indicata con $\Var_T(z)$ la varianza dei punteggi rispetto alla medesima distribuzione, si ha

$$\frac{dH}{dT} = \frac{\Var_T(z)}{T^3} \ge 0.$$ {#pendenza-entropia}
:::

:::dimostrazione
Si ponga $\beta = 1/T$ e $Z(\beta) = \sum_v e^{\beta z_v}$. Dalla definizione di entropia si ricava $H = \ln Z - \beta\, \mathbb{E}[z]$. La derivata di $\ln Z$ rispetto a $\beta$ è $\mathbb{E}[z]$, e quella di $\mathbb{E}[z]$ è la varianza, perciò $dH/d\beta = -\beta \Var_T(z)$. Moltiplicando per $d\beta/dT = -1/T^2$ si ottiene la tesi.
:::

Nell’insieme canonico, a livelli energetici fissi, la capacità termica è $C = \Var(E)/(k_B T^2)$ ([MacKay, p. 401]({{fonte:mackay}}), formula $31.11$). La derivata dell’entropia fisica rispetto alla temperatura è $C/T$. La (@pendenza-entropia) riproduce questa relazione, con i punteggi cambiati di segno al posto delle energie, e giustifica il nome del parametro. Dopo «il cane» l’entropia della parola seguente è 2,942 bit; con $T = 0{,}5$ scende a 2,211 e con $T = 2$ sale a 3,902. Se le trentasei frasi fossero equiprobabili varrebbe 2,725.

I due filtri sono il condizionamento a un insieme $S$ di voci. Fra tutte le distribuzioni concentrate su $S$ quella che si ottiene dividendo per la somma è la più vicina al modello, nel senso preciso che segue.

:::proposizione{#filtro-divergenza} Il prezzo di un filtro
Per ogni distribuzione $r$ nulla fuori da $S$ si ha $\KL(r \,\|\, q) \ge -\log_2 q(S)$, con uguaglianza soltanto per $r = q_S$, dove $q_S(w) = q_w / q(S)$.
:::

:::dimostrazione
Per $w$ in $S$ si ha $q_w = q(S)\, q_S(w)$, e quindi $\KL(r \,\|\, q) = \KL(r \,\|\, q_S) - \log_2 q(S)$. Il primo termine è non negativo e si annulla soltanto per $r = q_S$.
:::

Dopo «il cane» il filtro top-p con $p = 0{,}9$ conserva sei voci, di probabilità complessiva 0,918, e si allontana dal modello di 0,124 bit. Con tre sole voci la distanza sale a 0,761. Il top-p fu proposto da [Holtzman e altri (2020)]({{fonte:arxiv1904_09751}}), i quali osservarono che i testi composti scegliendo sempre le voci più probabili risultano ripetitivi, e che il numero delle voci ragionevoli varia molto da un contesto all’altro. Chi comprime deve invece usare le probabilità intatte, giacché una voce esclusa che si presentasse avrebbe costo infinito.

# limiti

### Due spiegazioni per gli stessi dati

La perdita (@perdita-gpt) dipende dal modello soltanto attraverso le probabilità che esso assegna nei contesti presenti nel registro. Ne deriva un limite di principio.

:::proposizione{#indistinguibili} Regole indistinguibili
Se due modelli assegnano le stesse probabilità in tutti i contesti che hanno probabilità positiva sotto una distribuzione $P$, il loro costo coincide su ogni campione estratto da $P$, qualunque ne sia l’ampiezza, e qualunque sia la differenza nei contesti rimanenti.
:::

:::dimostrazione
Con probabilità uno un campione estratto da $P$ contiene soltanto contesti di probabilità positiva, nei quali i due modelli coincidono. I due costi sono quindi somme di addendi uguali.
:::

Nelle ventotto frasi il verbo segue il soggetto, con o senza un complemento, e cade sempre entro la sesta posizione. Si prendano due regole uguali in tutto, salvo che la seconda impone un punto alla settima posizione, qualunque cosa preceda. Se la prima vi mette un punto dopo il verbo, le due regole concordano su tutte le frasi del registro. Per la [@indistinguibili] nessuna misura del costo su quelle frasi poteva separarle.

La prova dell’officina ha una natura diversa. Assegnare all’ultima parola della frase lunga la riga di un altro posto, lasciando inalterato il resto, produce un ingresso che nessuna frase reale possiede e nel quale le due regole danno risposte opposte. È un intervento, e distingue le spiegazioni proprio perché rompe la dipendenza fra lunghezza e contenuto che il registro conteneva.

### Quanto valgono quattro successi

:::proposizione{#successi} Limite sul tasso di errore
Una regola sbagli ciascuna prova con probabilità $\varepsilon$, indipendentemente dalle altre. Se la probabilità di osservare $n$ successi su $n$ non è inferiore a $\alpha$, si ha

$$\varepsilon \le 1 - \alpha^{1/n} \le \frac{\ln(1/\alpha)}{n}.$$ {#limite-errore}
:::

:::dimostrazione
La probabilità di $n$ successi è $(1 - \varepsilon)^n$, e la prima disuguaglianza si ottiene estraendo la radice. Per la seconda si scriva $\alpha^{1/n} = e^{-\ln(1/\alpha)/n}$ e si usi $e^{-t} \ge 1 - t$.
:::

Se le prove fossero indipendenti e tutte con lo stesso rischio di errore, con quattro successi su quattro e $\alpha = 0{,}05$ la (@limite-errore) consente un tasso di errore fino al 52,7%. Cento successi consecutivi lo porterebbero sotto il 3%. Chi preferisca una sola cifra può partire da una distribuzione uniforme su $\varepsilon$ e aggiornarla con la regola di Bayes: dopo $n$ successi la probabilità di sbagliare la prova seguente è $1/(n + 2)$, secondo la regola di Laplace ([MacKay, § 3.2]({{fonte:mackay}}); [Murphy I, § 4.6.2.9]({{fonte:murphy1}})), e con quattro successi vale un sesto. Le quattro frasi del registro sono state scelte di proposito, e i numeri illustrano il conto sotto le ipotesi dell’enunciato. La quinta frase, con due complementi, esce perfino dall’insieme da cui si sono scelte le altre. Un esame ampio restringe l’incertezza del campione, e lascia intera quella che riguarda le situazioni che l’esame non contiene.
