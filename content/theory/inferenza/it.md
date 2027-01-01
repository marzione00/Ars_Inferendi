# lettura

### La dimostrazione di Bayes

Il tavolo permette di risolvere il problema senza calcolare integrali. Si getta la prima palla W, poi altre $n$ palle, e si conta quante si fermano prima della linea tracciata da W.

:::teorema{#tavolo-bayes} Il conteggio è uniforme
Se la linea è distribuita uniformemente, il numero delle palle che si fermano prima di essa assume i valori $0, 1, \ldots, n$ con la stessa probabilità, $1/(n + 1)$.
:::

:::dimostrazione
Le posizioni delle $n + 1$ palle, compresa W, sono estratte allo stesso modo e indipendentemente. Tutti i loro ordinamenti sono ugualmente probabili, e W ha la stessa probabilità di trovarsi in ciascuno dei posti da primo a ultimo. Il numero delle palle che la precedono è il suo posto meno uno.
:::

L’argomento contiene già la regola per prevedere il lancio successivo.

:::teorema{#regola-successione} Regola di successione
Se $k$ delle $n$ palle si sono fermate prima della linea, la probabilità che vi si fermi la successiva è

$$\frac{k + 1}{n + 2}.$$ {#successione}
:::

:::dimostrazione
Se si conoscessero le posizioni delle $n+1$ palle, gli intervalli più lunghi avrebbero maggior probabilità di accogliere la nuova venuta. Ma delle palle si conosce soltanto l’ordine. I lanci sono indipendenti e uniformi, e ciascuno degli ordini delle $n+2$ palle ha dunque la medesima probabilità. Per ogni ordine delle prime $n+1$ vi sono $n+2$ posti egualmente probabili nei quali inserire l’ultima. Di questi, $k+1$ precedono W.
:::

Con due palle prima della linea e una dopo, la (@successione) dà 3/5. La formula fu trovata da Laplace, che vi giunse integrando. La derivazione mostra quanto dipenda dal modo in cui la linea è stata tracciata. Per un relè nessuno ha gettato una palla, e l’uniformità iniziale è un’ipotesi su ciò che si ignora ([MacKay, § 3.2]({{fonte:mackay}})).

# condizione

### Probabilità condizionata

:::definizione{#def-condizionata} Probabilità condizionata
Con $A \cap R$ si indicano i casi in cui $A$ e $R$ si verificano insieme. Se $P(R) > 0$, la probabilità di $A$ sapendo che si è verificato $R$ è

$$P(A ∣ R) = \frac{P(A \cap R)}{P(R)}.$$ {#condizionata}

Due fatti sono indipendenti quando $P(A \cap R) = P(A)\, P(R)$, cioè quando la notizia dell’uno lascia invariata la probabilità dell’altro.
:::

Tenuto fermo $R$, i numeri $P(\cdot ∣ R)$ formano a loro volta una distribuzione di probabilità. Non sono negativi, e sommati su alternative che si escludono ed esauriscono i casi danno uno. Condizionare significa escludere i casi incompatibili con la notizia e ingrandire i rimanenti nella stessa proporzione, finché il totale torna uno.

:::proposizione{#scambio-condizioni} Lo scambio delle condizioni
Si ha $P(A ∣ R) = P(R ∣ A)$ se e soltanto se $P(A) = P(R)$, purché $P(A \cap R) > 0$.
:::

:::dimostrazione
Per la (@condizionata) i due numeri hanno lo stesso numeratore, $P(A \cap R) > 0$, e i denominatori $P(R)$ e $P(A)$.
:::

Nel registro del banco le due frazioni sono 8/80 e 8/14. La prima dice quanto spesso l’apparecchio sbagli all’asciutto, la seconda quanto spesso uno scatto sia dovuto a un errore. Confonderle equivale a supporre che gli scatti siano tanti quante le prove asciutte. L’inganno è frequente nei processi e nelle diagnosi, dove la prima frazione è nota dal laboratorio e la seconda è quella che interessa.

# regola

### La regola di Bayes

:::teorema{#molte-ipotesi-divisore} Molte ipotesi e un solo divisore
Siano $h$ le ipotesi di un elenco finito, che si escludono ed esauriscono le possibilità, e $y$ un dato con $P(y) > 0$. Allora

$$P(h ∣ y) = \frac{P(h)\, P(y ∣ h)}{\sum_g P(g)\, P(y ∣ g)}.$$ {#bayes}
:::

:::dimostrazione
Per la definizione di probabilità condizionata $P(h)\, P(y ∣ h)$ e $P(y)\, P(h ∣ y)$ sono entrambi la probabilità che $h$ e $y$ si verifichino insieme. Dividendo per $P(y)$ si isola $P(h ∣ y)$. Per trovare il divisore basta sommare le probabilità congiunte $P(g)\,P(y ∣ g)$ su tutte le ipotesi $g$, che si escludono ed esauriscono i casi.
:::

Il calcolo si esegue preparando un peso $w(h) = P(h)\, P(y ∣ h)$ per ogni ipotesi e dividendo per la loro somma. I fattori comuni a tutti i pesi si possono trascurare. Se la somma è nulla il modello ha dichiarato impossibile ciò che è accaduto, e occorre riesaminare il modello o la trascrizione della misura.

:::proposizione{#aggiornamenti-successivi} Aggiornamenti successivi
Ricevuti due dati $y_1$ e $y_2$ di probabilità congiunta positiva, si ottiene la stessa distribuzione finale usandoli insieme, oppure usando il primo e poi, con le nuove probabilità iniziali, il secondo con la verosimiglianza $P(y_2 ∣ h, y_1)$. L’ordine è indifferente. Un’ipotesi con probabilità iniziale nulla la conserva qualunque cosa accada.
:::

:::dimostrazione
In entrambi i casi il peso di $h$ è proporzionale a $P(h)\, P(y_1 ∣ h)\, P(y_2 ∣ h, y_1)$, che è la probabilità di $h$, $y_1$ e $y_2$ insieme e non dipende dall’ordine. Un prodotto con un fattore nullo è nullo.
:::

Conviene dunque andar cauti nell’escludere un’ipotesi. Uno zero iniziale è un divieto che nessuna prova potrà revocare, mentre una probabilità piccola è un giudizio che le prove possono rovesciare.

# laboratorio

### Il peso del clima

Per due ipotesi conviene scrivere la regola con i rapporti. Dividendo membro a membro la (@bayes) per $A$ e per $B$,

$$\frac{P(A ∣ y)}{P(B ∣ y)} = \frac{P(A)}{P(B)} \cdot \frac{P(y ∣ A)}{P(y ∣ B)}.$$ {#rapporti-bayes}

Il primo fattore dipende dal luogo, il secondo dallo strumento. Lo stesso relè, con lo stesso scatto, sostiene conclusioni opposte in due città con climi diversi, e chi trasporta una conclusione da un luogo all’altro deve ricalcolare il primo fattore.

:::esempio{#proporzione-pareggio} La proporzione del pareggio
Indichiamo con $a$ la quota di prove asciutte. A parità di peso dopo lo scatto $a \cdot \frac{1}{10} = (1 - a) \cdot \frac{3}{10}$, da cui $a = 3/4$. Su duecento prove, centocinquanta asciutte e cinquanta di pioggia, ciascun gruppo darebbe in media quindici scatti.
:::

:::proposizione{#frequenza-rara} Un fenomeno raro
Un fenomeno si presenta con frequenza $0 < f < 1$. Uno strumento lo segnala con probabilità $s > 0$ quando è presente e con probabilità $e$ quando è assente. Una segnalazione è più spesso fondata che falsa se e soltanto se $f/(1-f) > e/s$.
:::

:::dimostrazione
Le segnalazioni fondate hanno frequenza $fs$, le false $(1-f)e$. Dividendo i due membri della disuguaglianza $fs > (1-f)e$ per $(1-f)s$ si ottiene la condizione enunciata.
:::

Sul banco di Vesper-3, con $s = 0{,}3$ ed $e = 0{,}1$, il pareggio si avrebbe bagnando il relè una volta su quattro. Il tecnico lo bagnava una volta su cinque. A Helion-9 la quota degli scatti fondati scende al 2,94%.

# bit

### Le prove si sommano

:::definizione{#def-peso} Peso di una prova
Il peso del dato $y$ a favore di $B$ contro $A$ è $W(y) = \log_2 \left(P(y ∣ B)/P(y ∣ A)\right)$, espresso in bit.
:::

Si scambino $A$ e $B$ nella (@rapporti-bayes) e si prenda il logaritmo. Il vantaggio finale di $B$, in bit, è quello iniziale più il peso della prova. Se i dati sono indipendenti sotto ciascuna ipotesi i pesi si sommano. La misura fu introdotta da Turing a Bletchley Park ([MacKay, §§ 18.3–18.4]({{fonte:mackay}})).

:::teorema{#prova-attesa} Quanto ci si aspetta da una prova
Se l’ipotesi vera è $B$, il peso medio di una prova a suo favore è la divergenza fra le due distribuzioni dei dati, $D(P_B \,\|\, P_A)$, che non è mai negativa. La probabilità che i dati favoriscano l’ipotesi falsa di un fattore almeno $c > 1$ non supera $1/c$.
:::

:::dimostrazione
La media di $W(y)$ sotto $B$ è $\sum_y P(y ∣ B) \log_2 \left(P(y ∣ B)/P(y ∣ A)\right)$, che è la divergenza. Per la seconda parte, la media sotto $B$ del fattore $P(y ∣ A)/P(y ∣ B)$ è la somma di $P(y ∣ A)$ sui dati possibili sotto $B$, che non supera uno. Una grandezza non negativa di media al più uno raggiunge o supera $c$ con probabilità al più $1/c$.
:::

Il limite può essere largo. Con la pioggia un silenzio del relè favorisce l’asciutto di un fattore $9/7$, uno scatto favorisce la pioggia. In una sola prova la probabilità di favorire l’asciutto di un fattore dieci è dunque zero, benché il limite conceda un decimo.

:::esempio{#stessa-misura-bletchley} La stessa misura a Bletchley Park
Turing e i suoi colleghi sommavano i pesi su una scala in base dieci, la cui unità era il deciban. Uno scatto del relè vale $10 \log_{10} 3 \approx 4{,}77$ deciban, cioè $\log_2 3 \approx 1{,}585$ bit. Il silenzio, che divide 9/10 per 7/10, pesa 0,363 bit a favore dell’asciutto, poco più di un deciban. Le disposizioni possibili di Enigma erano circa ottomila miliardi. Per individuarne una partendo da probabilità uguali occorrevano 129 deciban, quasi 43 bit.
:::

:::proposizione{#guadagno-medio-risparmio} Il guadagno medio come risparmio di descrizione
L’informazione mutua fra lo stato $X$ e la lettura $Y$ è la media, sulle letture, della divergenza fra la distribuzione finale e quella iniziale dello stato,

$$I(X; Y) = \sum_y P(y)\, G(y), \quad G(y) = \sum_x P(x ∣ y) \log_2 \frac{P(x ∣ y)}{P(x)}.$$ {#guadagno-lettura}
:::

:::dimostrazione
Moltiplicando per $P(y)$ e sommando si trova $\sum_{x,y} P(x, y) \log_2 \left(P(x ∣ y)/P(x)\right)$, cioè $H(X) - H(X ∣ Y)$.
:::

La (@guadagno-lettura) ha un significato in termini di codici. Se chi scrive e chi legge conoscono entrambi $y$, chi debba descrivere $x$ può continuare a pagare $-\log_2 P(x)$ bit oppure adottare il costo aggiornato. $G(y)$ è il risparmio medio, valutato sui casi che hanno dato quella lettura, e non è mai negativo. Per lo scatto vale 0,1938 bit, per il silenzio 0,0066, e con i pesi 0,14 e 0,86 si ritrovano 0,0328 bit. La differenza fra l’entropia iniziale e quella dopo lo scatto confronta invece due popolazioni diverse, e può essere negativa.

# equilibrio

### Bayes e Gibbs

:::proposizione{#forma-gibbs-pesi} La forma di Gibbs dei pesi aggiornati
Se prima della misura gli stati hanno la distribuzione canonica $P(x) \propto e^{-\beta E(x)}$ con $\beta > 0$, dopo una lettura $y$ di probabilità positiva gli stati compatibili con essa hanno la distribuzione canonica di energia $E'(x) = E(x) - \frac{1}{\beta} \ln P(y ∣ x)$.
:::

:::dimostrazione
Per la regola di Bayes $P(x ∣ y) \propto e^{-\beta E(x)}\, P(y ∣ x) = e^{-\beta E(x) + \ln P(y ∣ x)}$.
:::

Il termine aggiunto dipende dall’indicazione ricevuta. Rappresenta ciò che si è appreso sullo stato passato, e non un’azione dello strumento sul magnete, la cui descrizione richiederebbe un altro modello. L’analogia si può spingere fino a una proprietà di minimo, che nella fisica caratterizza l’equilibrio.

:::teorema{#energia-libera-bayes} L’aggiornamento come minimo
Sia $P(y)>0$. Per ogni distribuzione $q$ sugli stati si ponga, usando i logaritmi naturali e misurando quindi in nat,

$$F(q) = \sum_x q(x) \ln \frac{q(x)}{P(x)\, P(y ∣ x)}.$$ {#energia-libera-variazionale}

Allora $F(q) \ge -\ln P(y)$, con uguaglianza se e soltanto se $q(x) = P(x ∣ y)$.
:::

:::dimostrazione
Poiché $P(x)\, P(y ∣ x) = P(y)\, P(x ∣ y)$, si ha

$$F(q) = -\ln P(y) + \sum_x q(x) \ln \frac{q(x)}{P(x ∣ y)}.$$

L’ultimo termine è una divergenza, non negativa e nulla soltanto fra distribuzioni uguali. Se $q$ dà peso positivo a uno stato escluso dalla lettura, $F(q)$ vale $+\infty$.
:::

La (@energia-libera-variazionale) si chiama energia libera variazionale. Il teorema trasforma l’inferenza in un problema di minimo, e quando la somma nella (@bayes) è troppo lunga per essere eseguita si può cercare il minimo fra distribuzioni di forma semplice ([MacKay, § 33.1]({{fonte:mackay}})). Il valore raggiunto sarà un limite superiore per $-\ln P(y)$. È lo strumento sul quale si regge l’[ultimo capitolo](../curiosita/#umido).

# silenzi

### La probabilità di ciò che è stato riferito

La verosimiglianza da usare è la probabilità dell’intera notizia ricevuta, nella forma in cui è stata raccolta. Per un apparecchio che si arresta al primo scatto, il giorno $t$, la notizia è composta di $t - 1$ silenzi e di uno scatto.

:::proposizione{#verosimiglianza-primo-scatto} Il primo scatto
Sia piovuto soltanto il giorno $D$, e lo strumento scatti con probabilità $s$ sotto la pioggia ed $e$ all’asciutto, indipendentemente nei vari giorni. La probabilità che il primo scatto avvenga il giorno $t$ è

$$(1 - e)^{t-2} (1 - s)\, e, \quad (1 - e)^{t-1} s, \quad (1 - e)^{t-1} e$$ {#tre-casi}

secondo che $D$ sia minore di $t$, uguale a $t$ o maggiore.
:::

:::dimostrazione
Si moltiplicano le probabilità degli esiti dei primi $t$ giorni. Nel primo caso uno dei silenzi è avvenuto sotto la pioggia e lo scatto è un falso allarme. Nel secondo tutti i silenzi sono all’asciutto. Nel terzo il giorno di pioggia segue l’arresto e non lascia traccia.
:::

Si confrontino il giorno sei e il ventitré. Per il primo bisogna spiegare un silenzio sotto la pioggia, per il secondo lo stesso silenzio all’asciutto. Tutto il resto del registro ha lo stesso peso nei due casi. Di qui il rapporto $7/9$, che si legge anche nella (@tre-casi). Al giorno 12 spetta da solo il 10,15%, ai primi dodici insieme il 39,10%.

:::teorema{#regola-arresto} La regola con cui ci si ferma
Se la decisione di interrompere le prove dipende soltanto dagli esiti già osservati, la verosimiglianza del registro completo è la stessa che si avrebbe se il numero delle prove fosse stato fissato in anticipo, a meno di un fattore comune a tutte le ipotesi.
:::

:::dimostrazione
La probabilità del registro è il prodotto delle probabilità degli esiti, date l’ipotesi e gli esiti precedenti, e delle probabilità di proseguire o di fermarsi. Queste ultime, per ipotesi, dipendono dagli esiti e non dall’ipotesi, e nella regola di Bayes si elidono.
:::

:::esempio{#conto-trascura-silenzi} Il conto che trascura i silenzi
Un apparecchio riarmato ogni mattina, del quale si fosse deciso in anticipo di conservare la sola lettura del 12, risultata poi positiva, darebbe peso tre al giorno 12 e uno a ciascuno degli altri ventinove giorni. La quota favorevole all’apertura salirebbe a $(11 + 3)/(29 + 3)$, cioè al 43,75%. È il conto giusto per un altro esperimento.
:::

Il teorema precedente non autorizza a ignorare come i dati siano stati scelti. Se qualcuno riferisce soltanto le letture che gli convengono, la probabilità di ricevere quella notizia dipende dalle altre letture, e la selezione deve entrare nella verosimiglianza.

# grafo

### Indipendenza condizionata

:::definizione{#def-indipendenza} Indipendenza condizionata
Due grandezze $X$ e $S$ sono indipendenti data $O$ quando $P(s ∣ o, x) = P(s ∣ o)$ per tutti i valori possibili, cioè quando la notizia di $X$ non aggiunge nulla su $S$ per chi conosca $O$.
:::

Un grafo orientato aciclico, con una distribuzione condizionata per nodo, esprime un insieme di affermazioni di questo genere. I nodi dai quali una freccia giunge direttamente a un nodo sono i suoi genitori. La legge congiunta è il prodotto delle probabilità di ciascun valore dati i valori dei genitori. Per il tempo, l’ombrello e il segnale $P(x, o, s) = P(x)\, P(o ∣ x)\, P(s ∣ o)$. Il risparmio è già visibile con tre grandezze a due valori, per le quali la tabella completa avrebbe sette numeri liberi e i tre fattori ne hanno appena $1+2+2=5$.

:::teorema{#messaggio-percorre-albero} Il messaggio che percorre un albero
Si consideri un albero di variabili discrete nel quale, dato il valore di un nodo, i rami che ne partono siano indipendenti. Per osservazioni di probabilità positiva, si moltiplica la probabilità iniziale di ciascun valore della radice per la verosimiglianza dell’eventuale osservazione alla radice e per i messaggi dei rami e si divide ciascun prodotto per la loro somma. Il messaggio dal figlio $o$ alla radice $x$ è

$$m(x) = \sum_o P(o ∣ x)\, g(o),$$ {#messaggio}

dove $g(o)$ moltiplica i messaggi dei figli di $o$ per la verosimiglianza della sola osservazione locale, che vale uno se manca.
:::

:::dimostrazione
Dato $x$, per ipotesi la verosimiglianza delle osservazioni è il prodotto della verosimiglianza locale e di quelle dei rami. Per il ramo che comincia in $o$ si somma sui valori di $o$ e si ripete il ragionamento fino alle foglie. La regola di Bayes fornisce infine la normalizzazione alla radice.
:::

È l’algoritmo somma-prodotto ([MacKay, §§ 16.2 e 26.2]({{fonte:mackay}})). Ogni somma riguarda una sola variabile, mentre l’elenco completo crescerebbe esponenzialmente con il numero dei nodi. Per la passerella la (@messaggio) dà $0{,}8 \cdot 0{,}9 + 0{,}2 \cdot 0{,}1 = 0{,}74$ con la pioggia e $0{,}1 \cdot 0{,}9 + 0{,}9 \cdot 0{,}1 = 0{,}18$ all’asciutto. Se, trascurando il verso delle frecce, si incontra un ciclo, un messaggio può tornare da un altro ramo. L’indipendenza dei rami e l’esattezza del conto non sono più garantite.

Una copia fedele $C$ di una fotografia $F$ dipende soltanto da $F$. Il fattore $P(C ∣ D,F)$ non contiene la data $D$ e i pesi restano invariati. Una seconda fotografia dello stesso passante potrebbe invece dirci qualcosa che nella prima era rimasto in ombra.

# inchiesta

### Dalla probabilità alla decisione

:::teorema{#costo-atteso-decisione} Il costo atteso di una decisione
Sia $p$ la probabilità che abbia già piovuto, $c > 0$ il costo di aprire troppo presto e $d > 0$ quello di attendere inutilmente. Il costo medio è minimo aprendo quando $p > c/(c + d)$ e attendendo negli altri casi.
:::

:::dimostrazione
Aprire costa in media $c (1 - p)$, attendere $d p$. La prima quantità è minore quando $p (c + d) > c$.
:::

Con le due testimonianze la probabilità che abbia già piovuto è del 53,71%. A parità di costi si supera la soglia di un mezzo e il custode apre. Se il danno al bacino è doppio di quello alle serre, la soglia sale a due terzi e il custode aspetta. Si può essere d’accordo su ogni probabilità e decidere in modo diverso.

:::teorema{#informazione-gratuita} Un’osservazione gratuita non danneggia
Se prima di decidere si può osservare senza spesa un’altra grandezza $Y$, il minimo costo medio non aumenta.
:::

:::dimostrazione
Per ogni valore $y$ si può scegliere la decisione migliore. Il costo medio è $\sum_y P(y) \min_a \mathbb{E}[c(a) ∣ y]$, e il minimo di ciascun addendo non supera il valore che si ottiene con una decisione $a$ uguale per tutti gli $y$. Mediando si ritrova il costo della decisione presa senza osservare.
:::

Il vantaggio è nullo quando nessun esito farebbe cambiare decisione. Un’osservazione ricca di informazione, nel senso dei bit, può dunque non valere nulla per chi deve decidere, e una modesta può valere molto.

# limiti

### Una taratura incerta

:::teorema{#rapporto-due-aree} La densità della taratura
Se la probabilità $p$ di uno scatto è inizialmente uniforme, dopo $k$ scatti in $n$ prove indipendenti a $p$ fissato la sua densità è

$$f(p ∣ k, n) = \frac{(n + 1)!}{k!\,(n - k)!}\, p^k (1 - p)^{n - k}.$$ {#densita-taratura}

La sua media è $(k + 1)/(n + 2)$ e la sua varianza $m (1 - m)/(n + 3)$, dove $m$ è la media.
:::

:::dimostrazione
Dato $p$, la probabilità di un registro con $k$ scatti in un ordine assegnato è $p^k (1 - p)^{n - k}$. Per il [@tavolo-bayes] il suo integrale, moltiplicato per il numero $\binom{n}{k}$ degli ordini, vale $1/(n + 1)$, e ciò fissa la costante. La media è la probabilità dello scatto seguente, cioè la (@successione). La media di $p^2$ è la probabilità di due altri scatti, $\frac{k + 1}{n + 2} \cdot \frac{k + 2}{n + 3}$, e sottraendo il quadrato della media si trova la varianza.
:::

Per i tre lanci della seconda palla la densità è $12\, p^2 (1 - p)$. La densità conserva ciò che la frequenza fa perdere, cioè l’esperienza sulla quale essa riposa. Con sei scatti su venti la media è 7/22, circa 0,318, con uno scarto tipo di 0,097. Con seimila su ventimila la media è 0,300 e lo scarto 0,0032.

Il 7/22 si legge anche sul banco. Alle venti prove se ne sono aggiunte, nel conto, due immaginarie, uno scatto e un silenzio. Su ventimila prove le due tacche iniziali si scorgono appena.

:::proposizione{#parametri-comuni} Un parametro comune a più prove
Se la taratura è incerta, gli esiti di prove successive non sono indipendenti. La probabilità di due scatti è la media di $p^2$, che supera il quadrato della media di $p$ di una quantità uguale alla varianza di $p$.
:::

:::dimostrazione
Dato $p$ la probabilità di due scatti è $p^2$. Mediando sulla distribuzione di $p$ si ottiene $\mathbb{E}[p^2] = (\mathbb{E}[p])^2 + \Var p$.
:::

Sostituendo in ogni fattore la media di $p$ si perde questo legame. Si assegna troppo poco peso a due scatti di seguito e troppo a uno scatto seguito da un silenzio. In entrambi i conti lo scarto è la varianza di $p$.

# fisher-rao

### Riconoscere due leggi

:::proposizione{#errore-riconoscimento} L’errore del riconoscimento
Se due leggi $P$ e $Q$ sono scelte con una moneta equa, la regola che indica quella sotto la quale l’osservazione è più probabile sbaglia con probabilità

$$\frac{1}{2} \sum_k \min(P(k), Q(k)),$$ {#altezze-comuni}

e nessun’altra regola sbaglia meno.
:::

:::dimostrazione
Per ogni osservazione $k$ si deve scegliere una delle due leggi, e la probabilità congiunta dell’osservazione e dell’errore è la metà della probabilità assegnata a $k$ dalla legge scartata. Scegliendo la maggiore si scarta la minore.
:::

:::esempio{#conto-registro-senza} Il conto per un registro senza scatti
Alla prima taratura il silenzio ha probabilità 0,99, alla seconda 0,94. Per cento silenzi consecutivi si ha $0{,}99^{100} \approx 0{,}3660$ e $0{,}94^{100} \approx 0{,}0021$, e il registro dei cento silenzi depone a favore dell’1%. Sommando la (@altezze-comuni) su tutti i conteggi si trova il 6,80% per il primo relè e il 30,78% per il secondo, con tarature al 45% e al 50%.
:::

### L’informazione di Fisher

:::definizione{#def-fisher} Informazione di Fisher
Per una famiglia di leggi $P_\theta$ su uno stesso insieme finito di esiti, con probabilità positive e due volte derivabili con continuità rispetto a $\theta$, l’informazione di Fisher è la media del quadrato della derivata del logaritmo,

$$J(\theta) = \mathbb{E}\left[\left(\frac{\partial}{\partial \theta} \ln P_\theta(X)\right)^2\right].$$ {#fisher}
:::

Sia $p$ la probabilità che il relè scatti, con $0 < p < 1$. La derivata vale $1/p$ allo scatto e $-1/(1 - p)$ al silenzio. Si ha dunque $J(p) = 1/p + 1/(1 - p) = 1/(p(1 - p))$. In $n$ prove indipendenti l’informazione di Fisher è $n J(p)$. Le derivate si sommano e, nel quadrato della somma, i prodotti fra termini diversi hanno media nulla. La (@fisher) misura quanto la legge risenta di una piccola variazione del parametro. Per le stime senza errore sistematico ne segue un limite alla precisione.

:::teorema{#limite-cramer-rao} Limite di Cramér e Rao
Se una stima $T(X)$ ha media $\theta$ per ogni valore di $\theta$, dove $J(\theta)>0$ la sua varianza non è minore di $1/J(\theta)$.
:::

:::dimostrazione
Sia $V$ la derivata del logaritmo della probabilità. Derivando rispetto a $\theta$ le uguaglianze $\sum_x P_\theta(x) = 1$ e $\sum_x P_\theta(x)\, T(x) = \theta$ si ottiene $\mathbb{E}[V] = 0$ e $\mathbb{E}[V T] = 1$. La covarianza fra $V$ e $T$ è dunque uno. Il suo quadrato non supera il prodotto delle varianze, $J(\theta)\, \Var T$.
:::

Per il relè la frequenza degli scatti in $n$ prove ha varianza $p(1 - p)/n$, uguale al limite. Nessuna stima senza errore sistematico può fare meglio.

### Una distanza fra leggi

:::teorema{#incidono-tacche} Come si incidono le tacche
Si assegni a uno spostamento $d\theta$ la lunghezza $\sqrt{J(\theta)}\, |d\theta|$. La lunghezza di un percorso non dipende dal parametro scelto per descrivere le leggi. Per il relè la distanza fra due tarature è

$$d(p, q) = 2\, |\arcsin \sqrt{q} - \arcsin \sqrt{p}|,$$ {#distanza-rele}

cioè la lunghezza di un arco di circonferenza di raggio due.
:::

:::dimostrazione
Se $\theta$ è funzione di un altro parametro $\eta$, la derivata rispetto a $\eta$ è quella rispetto a $\theta$ moltiplicata per $d\theta/d\eta$, e $\sqrt{J}$ si moltiplica per il valore assoluto dello stesso fattore. Il prodotto $\sqrt{J}\, |d\theta|$ resta uguale. Per il relè $1/\sqrt{p(1 - p)}$ è la derivata di $2 \arcsin \sqrt{p}$. Il punto di coordinate $2\sqrt{1 - p}$ e $2\sqrt{p}$ si trova a distanza due dall’origine, con un angolo il cui seno è $\sqrt{p}$.
:::

La probabilità del 25% corrisponde a un angolo di 30 gradi, quella del 50% a 45, e fra le due la distanza è $\pi/6 \approx 0{,}524$. La (@distanza-rele) dà 0,295 fra l’1% e il 6% e 0,100 fra il 45% e il 50%.

:::teorema{#informazione-fisher-costo} Dall’informazione di Fisher al costo in bit
Per due leggi vicine della stessa famiglia

$$D(P_\theta \,\|\, P_{\theta + h}) = \frac{J(\theta)\, h^2}{2 \ln 2} + \text{termini trascurabili rispetto a}\; h^2.$$ {#divergenza-locale}
:::

:::dimostrazione
Si sviluppi $\ln P_{\theta+h}(x)$ in potenze di $h$. La media del termine di primo grado è nulla. Il termine di secondo grado contiene la derivata seconda del logaritmo, la cui media è $-J(\theta)$, come si vede derivando $\mathbb{E}[V] = 0$. La divergenza è la media di $\ln P_\theta - \ln P_{\theta+h}$, divisa per $\ln 2$.
:::

La divergenza è dunque, localmente, il quadrato della distanza diviso per $2 \ln 2$ ([Polyanskiy e Wu, § 2.6.2]({{fonte:polyanskiyWu}})). I due conti coincidono fino al secondo ordine. Dal 45% al 50% la divergenza vale 0,00723 bit. La (@divergenza-locale), con la graduazione del punto di partenza, dà 0,00729. Misurando invece l’arco sul quadrante e dividendo il suo quadrato per $2 \ln 2$ si trova 0,00724. Dall’1% al 6% la graduazione cambia troppo in fretta perché si possa conservare quella iniziale. La divergenza vale 0,0482 bit, la formula locale dà 0,1822 e l’arco 0,0626. Invertendo il cammino l’arco rimane lo stesso, la divergenza cambia.

# wald

:::teorema{#smettere-provare} La prova sequenziale di Wald
Le prove siano indipendenti e tutte alla stessa taratura, una fra due leggi distinte che assegnano probabilità positive agli stessi esiti di un insieme finito. Si sommino i pesi degli esiti finché il totale non raggiunga o superi $b$ bit a favore di una delle due tarature, con soglia positiva. Scelta questa taratura, la probabilità di sbagliare non supera $2^{-b}$. Se $S$ è il peso finale, col segno riferito alla taratura vera, e il numero $N$ delle prove ha media finita,

$$\mathbb{E}[S] = \mathbb{E}[N]\; D(P \,\|\, Q),$$ {#identita-wald}

dove $P$ è la legge vera e $Q$ l’altra.
:::

:::dimostrazione
Sbagliare significa fermarsi con un registro che favorisce la taratura falsa di un fattore almeno $2^b$, e il [@prova-attesa], applicato al registro intero, dà una probabilità di al più $2^{-b}$. La durata ha media finita. Una serie abbastanza lunga di uno stesso esito di peso non nullo forza l’uscita da qualunque punto fra le soglie. In blocchi indipendenti di quella lunghezza la serie ha ogni volta la stessa probabilità positiva di presentarsi. Per l’uguaglianza, $S$ è la somma dei pesi delle prove eseguite. La prova $i$ si esegue soltanto se gli esiti precedenti non hanno già deciso, e la decisione di eseguirla è indipendente dal suo esito. Il suo contributo medio è perciò $D(P \,\|\, Q)$ moltiplicato per la probabilità di eseguirla, e la somma di queste probabilità è $\mathbb{E}[N]$.
:::

È il metodo esposto da Abraham Wald nel 1945 ([Polyanskiy e Wu, § 16.3]({{fonte:polyanskiyWu}})). Con $b = \log_2 19 \approx 4{,}25$ l’errore è inferiore al 5,3%. Col primo relè uno scatto sposta il conto di 2,585 bit verso il 6%, un silenzio di 0,075 verso l’1%, e se il relè tace sempre la prova si chiude al cinquantasettesimo silenzio. Scegliendo a sorte fra le due tarature con una moneta equa, servono in media 69 prove per il primo relè e 539 per il secondo, con il 3,9% e il 4,8% di errori, mentre con un numero stabilito in anticipo ne occorrerebbero 144 e 1.106 per non sbagliare più spesso. La (@identita-wald) spiega la sproporzione con le due divergenze. Per la vite all’1% si ha $83{,}2 \cdot 0{,}0482 \approx 4{,}01$, per quella al 45% $539{,}6 \cdot 0{,}00723 \approx 3{,}90$, valori inferiori a 4,25 perché qualche registro si chiude a favore della taratura sbagliata.
