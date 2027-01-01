# lettura

### Perché due unità bastano

La soluzione con i pesi 4, 2 e 1 non dipende dalla lunghezza di sei cifre. Conviene dimostrarlo in generale, perché l’argomento mostra che cosa un’unità intermedia aggiunga a una somma con soglia.

:::proposizione{#simmetria-due-unita} Riconoscere la simmetria
Una striscia $x_1, \ldots, x_{2m}$ di zeri e uni sia letta da due unità che calcolano $s$ e $-s$, con

$$s = \sum_{k=1}^{m} 2^{m-k}\, (x_k - x_{2m+1-k}),$$ {#somma-specchio}

e si accendono oltre la soglia 1/2. La striscia è simmetrica se e soltanto se nessuna delle due è accesa.
:::

:::dimostrazione
Se la striscia è simmetrica tutti gli addendi sono nulli. In caso contrario sia $k$ il primo posto in cui le cifre speculari differiscono. Il suo addendo vale in modulo $2^{m-k}$, mentre i seguenti non superano insieme $2^{m-k-1} + \ldots + 1 = 2^{m-k} - 1$. La (@somma-specchio) vale perciò in modulo almeno uno, e una delle due unità supera la soglia.
:::

Una sola somma con soglia non può riuscirvi, nemmeno con due cifre. Si dovrebbe rispondere allo stesso modo a 00 e 11, e in modo opposto a 01 e 10, e ciò è [impossibile per qualunque scelta dei pesi](../strati/#dimostrazione-tutte-rette). Le due unità trasformano la striscia in due nuove cifre, $s$ grande e $-s$ grande, sulle quali una somma con soglia è sufficiente. Lo stadio intermedio ricodifica gli ingressi finché il problema diventa separabile, e i suoi pesi devono essere cercati, poiché nessun esempio dice che cosa esso debba rispondere ([Floreano e Mattiussi, § 3.8]({{fonte:floreano}})).

# avanti

### La forma generale

:::definizione{#def-rete-strati} Rete a strati
Una rete con uno strato nascosto trasforma l’ingresso $\mathbf{x}$ in

$$\mathbf{h} = \varphi(\mathbf{x} W + \mathbf{b}), \quad \mathbf{z} = \mathbf{h} V + \mathbf{c},$$ {#rete-due-strati}

dove $\varphi$ agisce su ciascuna componente. Le matrici $W$, $V$ sono i pesi, i vettori $\mathbf{b}$, $\mathbf{c}$ i termini costanti. Le componenti di $\mathbf{h}$ si dicono unità nascoste.
:::

È la forma del [§ 44.1 di MacKay]({{fonte:mackay}}), che la descrive come una funzione non lineare degli ingressi, regolata dai pesi. L’apparecchio del faro ne è il caso più piccolo, con un ingresso, un’unità nascosta e i termini costanti nulli. La funzione $\varphi$ è la sigmoide, della quale si useranno due proprietà.

:::proposizione{#sigmoide-due} Due proprietà della sigmoide
Per $\sigma(a) = 1/(1 + e^{-a})$ si ha

$$\sigma(-a) = 1 - \sigma(a), \quad \sigma'(a) = \sigma(a)\,(1 - \sigma(a)).$$ {#sigmoide-formule}
:::

:::dimostrazione
Moltiplicando numeratore e denominatore di $1/(1 + e^{a})$ per $e^{-a}$ si ottiene $e^{-a}/(1 + e^{-a}) = 1 - \sigma(a)$. Derivando, $\sigma'(a) = e^{-a}/(1 + e^{-a})^2$, che è il prodotto dei due fattori appena trovati.
:::

La derivata si calcola dunque dal valore già prodotto, senza valutare altri esponenziali. È massima, 1/4, quando l’unità è incerta, e tende a zero quando la risposta si avvicina a uno dei due estremi. A parità di segnale in arrivo, una sigmoide prossima a uno dei due estremi ne lascia passare ben poco.

# errore

### Il calcolo a ritroso

Una rete, per quanto grande, si riduce a una successione di operazioni elementari. Siano $u_1, \ldots, u_n$ le quantità che si calcolano una dopo l’altra, dagli ingressi e dai pesi fino alla perdita $L = u_n$. Ciascuna dipende direttamente da alcune delle precedenti, e si scriverà $i \to j$ quando $u_i$ compare nell’operazione che produce $u_j$.

:::teorema{#calcolo-ritroso} Propagazione all’indietro
Le derivate $\bar{u}_i = \partial L/\partial u_i$ si ottengono tutte, in ordine inverso, ponendo $\bar{u}_n = 1$ e

$$\bar{u}_i = \sum_{j\,:\, i \to j} \bar{u}_j\, \frac{\partial u_j}{\partial u_i}.$$ {#ritorno-somma}

Il procedimento esegue una moltiplicazione e una somma per ciascun legame $i \to j$.
:::

:::dimostrazione
Si modifichi $u_i$ lasciando invariate le quantità che la precedono. La perdita ne risente soltanto attraverso le $u_j$ che la adoperano direttamente, e queste vengono calcolate dopo. Considerando $L$ come funzione delle $u_j$ con $i \to j$, la regola della catena in più variabili è la (@ritorno-somma). Quando si giunge a $i$ tutte le $\bar{u}_j$ necessarie sono già note, perché $j > i$, e ogni legame viene percorso una volta.
:::

Il calcolo in avanti percorre gli stessi legami. Il costo del ritorno è quindi paragonabile a quello di una sola valutazione della perdita, e non aumenta con il numero dei pesi se non per quanto aumenta la rete stessa. Occorre però conservare i valori intermedi, dai quali dipendono le derivate locali. La somma nella (@ritorno-somma) spiega che cosa avviene quando un’unità ne alimenta parecchie, oppure quando uno stesso peso è [adoperato più volte](../memoria/#peso-usato-molte): i segnali di ritorno si sommano.

Applicato alla (@rete-due-strati), il teorema dà regole che si leggono strato per strato. Sia $\mathbf{\delta}$ la derivata della perdita rispetto alla somma pesata di uno strato, $\mathbf{a} = \mathbf{x} W + \mathbf{b}$. Allora

$$\frac{\partial L}{\partial W_{ij}} = x_i\, \delta_j, \quad \frac{\partial L}{\partial b_j} = \delta_j, \quad \frac{\partial L}{\partial x_i} = \sum_j W_{ij}\, \delta_j.$$ {#regole-strato}

La derivata della perdita rispetto a un peso è il prodotto di ciò che esso ha ricevuto in avanti e del segnale che gli torna indietro. Se $\mathbf{h} = \varphi(\mathbf{a})$, il segnale si moltiplica inoltre, componente per componente, per $\varphi'(a_j)$. Con queste tre regole Floreano e Mattiussi enunciano l’intero algoritmo (§ 3.8.1), e [Murphy I (§ 13.3.3)]({{fonte:murphy1}}) ne ricava le versioni per gli strati più comuni.

:::esempio{#conto-ritroso} Il conto della mattina velata
La derivata della perdita rispetto al secondo prodotto è lo scarto fra annuncio ed esito diviso per $\ln 2$,

$$\delta = \frac{q - 1}{\ln 2} \approx -0{,}961.$$

Le (@regole-strato) danno per il secondo peso $\delta h \approx -0{,}6629$. Per giungere al primo si attraversano il secondo peso, la sigmoide intermedia e la lettura, $\delta v h (1 - h) x \approx 0{,}1644$. Il segnale $\delta$ serve a entrambi e si calcola una volta sola.
:::

### In avanti o all’indietro

Il medesimo prodotto di derivate si può eseguire in due versi. Sia una funzione composta $f = f_K \circ \ldots \circ f_1$ con $n$ ingressi e $m$ uscite, e siano $J_1, \ldots, J_K$ le matrici delle derivate dei singoli stadi. La derivata complessiva è il prodotto $J_K \cdots J_1$, e il risultato non dipende da come si raggruppano i fattori, purché se ne rispetti l’ordine. Ne dipende il costo ([Murphy I, § 13.3.1]({{fonte:murphy1}})).

:::proposizione{#due-versi} Costo nei due versi
Procedendo dagli ingressi verso le uscite si eseguono $n$ volte i prodotti di una matrice per un vettore lungo la catena. Procedendo dalle uscite verso gli ingressi si eseguono $m$ volte.
:::

:::dimostrazione
Nel primo verso si calcola $J_1 \mathbf{e}_j$ per ciascuno degli $n$ vettori che valgono uno su un ingresso e zero sugli altri, e si moltiplica il risultato successivamente per $J_2, \ldots, J_K$. Se ne ottiene la colonna $j$. Nel secondo si parte dalle $m$ righe analoghe a sinistra di $J_K$, e si ottiene ogni volta una riga.
:::

Per una perdita $m = 1$, mentre $n$ è il numero dei pesi. In luogo di $n$ percorsi in avanti ne basta uno a ritroso. Quando le uscite sono molte e gli ingressi pochi conviene il verso opposto.

:::esempio{#due-letture-peso} Due letture per ogni peso
La derivata si può anche misurare. Con $v$ uguale a $-0{,}99$ e a $-1{,}01$ la perdita è 1,575291 e 1,588549 bit. Dividendo la differenza per 0,02 si ottiene la stima $-0{,}6629$. La rete delle strisce simmetriche ha diciassette pesi, contando i termini costanti, e richiederebbe trentaquattro letture per ogni striscia. A ritroso bastano un calcolo in avanti e uno all’indietro.
:::

# laboratorio

### Che cosa promette una pendenza

Il gradiente descrive la perdita nelle immediate vicinanze del punto in cui è stato calcolato. Se si spostano tutti i pesi di $-\eta$ volte la rispettiva pendenza, la variazione prevista al primo ordine è

$$\Delta L \approx -\eta \left(\frac{\partial L}{\partial w}\right)^2 - \eta \left(\frac{\partial L}{\partial v}\right)^2.$$ {#previsione-lineare}

Per la mattina velata, con $\eta = 0{,}8$, la (@previsione-lineare) promette di passare da 1,582 a 1,209 bit. La perdita misurata dopo la correzione è 1,244. Lo scarto si deve ai termini di ordine superiore, a cominciare dai quadrati degli spostamenti e dal loro prodotto. Con un tasso dieci volte minore la previsione sarebbe molto più vicina, e il cammino più lungo. Le condizioni sotto le quali ogni passo riduce davvero la perdita sono discusse nel [quinto capitolo](../apprendimento/#discesa-garantita).

La pendenza del primo peso contiene il fattore $v$. Finché $v$ è negativo il primo peso diminuisce, e quando $v$ cambia segno la stessa formula lo fa crescere. In una rete il verso della correzione di un peso dipende da tutti quelli che lo seguono, e questa dipendenza reciproca distingue l’addestramento di più stadi da quello di uno solo.

# buio

### A che cosa serve il termine costante

:::proposizione{#senza-costante} Annunci da una sola parte
Se $h > 0$ per ogni ingresso, l’annuncio $q = \sigma(v h)$ è maggiore di 1/2 per tutti gli ingressi quando $v > 0$, minore per tutti quando $v < 0$.
:::

:::dimostrazione
La sigmoide supera 1/2 soltanto per argomenti positivi, e $v h$ ha il segno di $v$.
:::

La sigmoide non può produrre un valore intermedio nullo o negativo, e la proposizione si applica a qualsiasi posizione delle due manopole. Con il termine costante e con $v \ne 0$ la soglia si sposta in $h = -c/v$, che può cadere fra i valori assunti da $h$ nelle due condizioni.

### Reti diverse e annunci uguali

:::proposizione{#due-apparecchi-indistinguibili} Apparecchi indistinguibili
Per ogni ingresso $x$

$$v\, \sigma(w x) + c = -v\, \sigma(-w x) + (c + v).$$ {#rovesciamento}

Una rete con $m$ unità nascoste di questo tipo ha perciò almeno $2^m\, m!$ regolazioni diverse che danno gli stessi annunci, purché gli scambi e i rovesciamenti diano regolazioni distinte.
:::

:::dimostrazione
La (@rovesciamento) si ottiene sostituendo $\sigma(wx) = 1 - \sigma(-wx)$, che è la prima delle (@sigmoide-formule). Il rovesciamento si può eseguire o no per ciascuna delle $m$ unità, in $2^m$ modi. Inoltre le unità si possono disporre in $m!$ ordini, scambiando insieme i pesi che entrano e quelli che escono.
:::

L’apparecchio della lampada, con pesi $-4{,}40$ e $-13{,}74$ e termine costante 2,79, equivale a quello con pesi 4,40 e 13,74 e termine costante $-10{,}95$, il cui stadio di mezzo risponde al chiaro. I dati non permettono di preferire l’uno all’altro, e il significato attribuito a un’unità va letto insieme ai pesi che la seguono. Per la rete delle strisce simmetriche, con due unità distinte anche a meno del segno, le regolazioni equivalenti sono almeno otto.

L’equivalenza ha una conseguenza sulla forma della perdita. Se questa fosse una funzione convessa dei pesi, il punto a metà strada fra due regolazioni ugualmente buone sarebbe almeno altrettanto buono. Con i pesi appena scritti, dando la stessa importanza alla mattina con luce 0,8 e alla notte con luce 0,1, il costo medio è di 0,115 bit per entrambe le regolazioni. A metà strada i due pesi sono nulli e il termine costante vale $-4{,}08$. Qualunque sia la luce l’annuncio è $\sigma(-4{,}08)$, e il costo medio sale a 2,967 bit. La perdita della lampada non è dunque convessa.

# gemelli

### L’uguaglianza si conserva

:::teorema{#unita-gemelle} Unità gemelle
Due unità dello stesso strato abbiano la medesima funzione, lo stesso termine costante e gli stessi pesi in ingresso e in uscita. Se sono trattate nello stesso modo a ogni calcolo, la discesa del gradiente le mantiene uguali a ogni passo.
:::

:::dimostrazione
Le due unità ricevono gli stessi ingressi e calcolano la stessa somma $a$ e lo stesso valore $h$. Per la (@ritorno-somma) il segnale di ritorno di un’unità è la somma dei segnali dello strato seguente moltiplicati per i suoi pesi in uscita, che sono uguali per ipotesi. Dalle (@regole-strato) segue che le derivate rispetto ai pesi in ingresso coincidono, e così quelle rispetto ai pesi in uscita, che contengono lo stesso $h$. I pesi restano uguali dopo il passo, e il ragionamento si ripete.
:::

Alle condizioni appena dette, se tutte le unità di ciascuno strato nascosto partono uguali, fanno per sempre il lavoro di una sola. Se tutti i pesi sono nulli, per la terza delle (@regole-strato) al primo passo nessun segnale raggiunge gli strati intermedi. L’estrazione casuale rompe la parità. Resta da stabilirne la grandezza.

:::proposizione{#scala-iniziale} La grandezza iniziale
Sia $a = \sum_{j=1}^{n} w_j x_j$ con pesi indipendenti, di media nulla e varianza $s^2$, indipendenti dagli ingressi. Allora $a$ ha media nulla e $\mathbb{E}[a^2] = s^2 \sum_j \mathbb{E}[x_j^2]$. Se gli ingressi hanno quadrato medio $g^2$, il quadrato medio si conserva quando $s^2 = 1/n$.
:::

:::dimostrazione
Sviluppando il quadrato, i termini con pesi diversi hanno media nulla. Rimane $\sum_j \mathbb{E}[w_j^2]\, \mathbb{E}[x_j^2] = n s^2 g^2$.
:::

Una varianza maggiore amplifica il quadrato medio della somma, una minore lo attenua. Anche la funzione applicata alla somma modifica la scala. Lo stesso calcolo per il segnale di ritorno richiede $s^2 = 1/n'$, dove $n'$ è il numero delle unità dello strato seguente, e nella pratica si adotta un valore intermedio ([Murphy I, § 13.4.5]({{fonte:murphy1}})).

# ritmo

### Comporre estraendo

:::definizione{#def-catena-uno} Catena di Markov
Una successione di simboli è una catena di Markov del primo ordine se la probabilità di ciascuno, dati tutti i precedenti, dipende soltanto dall’ultimo. Le probabilità di passaggio $A_{ij} = P(x_{t+1} = j ∣ x_t = i)$ formano una tabella le cui righe hanno somma uno.
:::

I due taccuini di Nereide-7 sono le due righe della tabella ([Murphy II, § 2.6]({{fonte:murphy2}})). La ruota ne ricava un simbolo dividendo il giro in parti lunghe quanto le probabilità. Un numero uniforme fra zero e uno cade nella parte di lunghezza $p_j$ con probabilità $p_j$, e la striscia composta ha quindi le probabilità richieste.

Conviene domandarsi con quale probabilità si trovi uno zero in un posto molto lontano dall’inizio e quanto conti la scelta del primo simbolo.

:::teorema{#frequenze-lunghe} Frequenze a lungo andare
Sia $a$ la probabilità di passare da 0 a 1 e $b$ quella di passare da 1 a 0, con $0 < a + b < 2$. La probabilità $\pi_t$ che il simbolo di posto $t$ sia 0 soddisfa

$$\pi_t - \pi^{*} = (1 - a - b)^t\, (\pi_0 - \pi^{*}), \quad \pi^{*} = \frac{b}{a + b}.$$ {#rilassamento}
:::

:::dimostrazione
Il simbolo seguente è 0 se il presente è 0 e non cambia, oppure è 1 e cambia, dunque $\pi_{t+1} = (1 - a)\pi_t + b(1 - \pi_t) = b + (1 - a - b)\pi_t$. Il valore $\pi^{*}$ soddisfa $\pi^{*} = b + (1 - a - b)\pi^{*}$. Sottraendo le due uguaglianze lo scarto si moltiplica a ogni passo per $1 - a - b$, che in modulo è minore di uno.
:::

Per Nereide-7 si ha $a = 7/8$ e $b = 6/7$, da cui $\pi^{*} \approx 0{,}495$. Il fattore è $-0{,}732$, e il segno negativo esprime l’alternanza: dopo uno zero la probabilità di un altro zero è minore del valore finale, dopo due passi maggiore, e le oscillazioni si smorzano. Le ipotesi escludono due casi. Se $a = b = 0$ la catena conserva per sempre il primo simbolo. Se $a = b = 1$ alterna senza fine, e la probabilità al posto $t$ continua a dipendere dalla partenza. Per una catena finita, la raggiungibilità reciproca di tutti gli stati e l’assenza di una periodicità nei ritorni bastano a garantire la convergenza alla stessa legge da ogni stato iniziale ([Murphy II, § 2.6.4]({{fonte:murphy2}})).

### Quanto caso occorre

Nel [gioco delle domande](../informazione/#domande-decisione) la risposta era già nel cassetto e bisognava scoprirla. Qui il cassetto è vuoto. A ogni lancio di una moneta equa si prende un ramo dell’albero, finché alla foglia si trova il simbolo da scrivere. Vogliamo che ciascun simbolo esca con la probabilità assegnata. Quanti lanci ci costerà in media?

:::proposizione{#lanci-minimi} Lanci necessari
Un procedimento che ricava un simbolo $X$ da lanci di una moneta equa, fermandosi quando i lanci già visti lo determinano, ne impiega in media almeno $H(X)$.
:::

:::dimostrazione
Le successioni di lanci su cui il procedimento si ferma sono le foglie di un albero binario, e quella che richiede $\ell$ lanci ha probabilità $2^{-\ell}$. L’entropia della foglia raggiunta è $\sum 2^{-\ell}\, \ell$, cioè il numero medio dei lanci. Il simbolo è funzione della foglia, e la sua entropia non può essere maggiore.
:::

:::esempio{#compressore-letto-contrario} Il compressore letto al contrario
Il [codice dell’intervallo](../compressione/#intervallo) trasforma una striscia in cifre quasi equiprobabili. Il suo decodificatore, alimentato con lanci di moneta, restituisce strisce con le probabilità previste dai taccuini, e impiega quasi il minor numero possibile di lanci ([MacKay, § 6.3]({{fonte:mackay}})). Le entropie delle due righe sono 0,544 e 0,592 bit, la loro media con i pesi della (@rilassamento) è 0,568, e per mille cifre occorrono in media circa 568 lanci, più un piccolo supplemento. La ruota ne richiede molti di più, perché ogni numero estratto porta più cifre di quante la scelta ne adoperi. MacKay esamina un caso estremo, mille estrazioni fra due esiti di probabilità 0,99 e 0,01: 32.000 bit con numeri di trentadue cifre binarie, circa 81 con il decodificatore.
:::

# contesto

### Dalla regola della catena ai modelli

La [regola della catena](../informazione/#regola-catena) permette di descrivere ogni distribuzione prevedendo un simbolo alla volta, e non contiene alcuna ipotesi. L’ipotesi entra quando si stabilisce che cosa la previsione possa leggere. Un modello di Markov di ordine $k$ si limita agli ultimi $k$ simboli ([Murphy II, § 2.6.1.3]({{fonte:murphy2}})). Il costo della rinuncia si misura in bit.

:::teorema{#prezzo-memoria-corta} Il prezzo di una memoria corta
Sia $C$ la sequenza degli ultimi $k$ simboli e $R$ quella dei precedenti. Il minimo costo medio di un modello che legga soltanto $C$ supera quello di un modello che legga tutto di

$$H(X ∣ C) - H(X ∣ C, R) = I(X; R ∣ C) \ge 0.$$ {#prezzo-ordine}
:::

:::dimostrazione
Per un contesto fissato $c$ il costo medio di una previsione $q$ è l’entropia di $P(\cdot ∣ c)$ più una divergenza non negativa, nulla quando $q$ coincide con $P(\cdot ∣ c)$. Il minimo medio è dunque $H(X ∣ C)$, e con il contesto completo $H(X ∣ C, R)$. La differenza è per definizione l’informazione mutua condizionata, che non è negativa.
:::

Sulle venti cifre delle due strisce, dopo 0 si osservano quattro zeri e sei uni, dopo 1 cinque e cinque. Con due cifre di memoria i conteggi di zeri e uni sono (4, 1) dopo 00, (5, 1) dopo 01, (0, 5) dopo 10 e (0, 4) dopo 11. Pesando l’entropia di ogni riga con la sua frequenza si passa da 0,985 a 0,375 bit. La differenza, 0,610 bit, è quanto la penultima cifra dice sulla seguente quando l’ultima è già nota. Il numero dei taccuini è però $2^k$, e raddoppia a ogni cifra. Una rete a strati che legga $k$ cifre con due unità nascoste ha $2k + 5$ pesi, 25 per $k = 10$, contro 1.024 taccuini. La sua previsione è una funzione regolare delle cifre, e contesti mai visti ricevono una risposta ricavata da quelli simili. Al costo della (@prezzo-ordine) si aggiunge allora quello delle tabelle che la rete non sa rappresentare.

### Più di due simboli

:::proposizione{#piu-due-simboli} Il segnale d’errore di una softmax
Sia $q_i = e^{z_i}/\sum_j e^{z_j}$ e la perdita $L = -\log_2 q_c$, dove $c$ è il simbolo osservato. Allora

$$\frac{\partial L}{\partial z_i} = \frac{q_i - y_i}{\ln 2},$$ {#errore-softmax}

dove $y_c = 1$ e le altre $y_i$ sono nulle.
:::

:::dimostrazione
Si ha $L \ln 2 = \ln \sum_j e^{z_j} - z_c$. La derivata del primo termine rispetto a $z_i$ è $e^{z_i}/\sum_j e^{z_j} = q_i$, quella del secondo è $-y_i$.
:::

La forma è la stessa del caso a due simboli, [Murphy I (§ 13.3.3.1)]({{fonte:murphy1}}) la ricava nel medesimo modo, e i segnali di tutti i simboli hanno somma zero. La (@errore-softmax) è il punto da cui parte il ritorno in ogni rete che preveda simboli, comprese quelle dei capitoli seguenti. Nella derivata rispetto al punteggio la softmax non introduce altri fattori. Se il simbolo osservato era dato per quasi impossibile, il modulo di questa derivata si avvicina al massimo, $1/\ln 2$.
