# lettura

### L’entropia di Clausius

La grandezza di Clausius nasce dal confronto fra il calore scambiato e la temperatura alla quale lo scambio avviene.

:::definizione{#def-clausius} Entropia termodinamica
La variazione di entropia fra due stati di equilibrio è la somma dei contributi

$$dS = \frac{\delta Q}{T}$$ {#clausius}

lungo un cammino reversibile che li unisca, dove $\delta Q$ è il calore assorbito e $T$ la temperatura assoluta.
:::

Che la somma non dipenda dal cammino scelto è un risultato della termodinamica, e permette di attribuire un valore dell’entropia a ciascuno stato. Il cammino serve soltanto al calcolo. La trasformazione avvenuta davvero può essere irreversibile.

:::proposizione{#bilancio-piccolo-scambio} Il bilancio di un piccolo scambio di calore
Se una quantità di calore $Q$ passa fra due corpi mantenuti rispettivamente alle temperature $T_1$ e $T_2$, dal primo al secondo, l’entropia complessiva varia di

$$\Delta S = Q \left(\frac{1}{T_2} - \frac{1}{T_1}\right),$$ {#scambio-calore}

ed è positiva se e soltanto se $T_1 > T_2$.
:::

:::dimostrazione
Per i due recipienti d’acqua il conto vale con buona approssimazione in un intervallo tanto breve che le temperature varino appena. Per la (@clausius) l’entropia del primo varia di $-Q/T_1$ e quella del secondo di $Q/T_2$.
:::

Se 12 joule passano da 400 a 300 kelvin, il corpo caldo perde 0,03 joule per kelvin e il freddo ne acquista 0,04. La differenza è 0,01. Il verso delle trasformazioni spontanee, che il bilancio dell’energia non distingue, è quello in cui l’entropia di un sistema isolato cresce.

:::proposizione{#rendimento-carnot} Quanto lavoro si può ricavare
Una macchina che assorba il calore $Q$ da un corpo mantenuto a temperatura $T_1$, ceda calore a un secondo mantenuto a $T_2 < T_1$ e torni periodicamente allo stesso stato, compie a ogni ciclo un lavoro $W \le Q (1 - T_2/T_1)$.
:::

:::dimostrazione
Il calore ceduto è $Q - W$, per la conservazione dell’energia. La macchina torna al proprio stato e la sua entropia non varia. Quella dei due corpi varia di $(Q - W)/T_2 - Q/T_1$, che non può essere negativa. Se ne ricava la tesi.
:::

Fra 400 e 300 kelvin al più un quarto del calore può diventare lavoro. I dodici joule passati direttamente da un corpo all’altro avrebbero potuto fornirne tre di lavoro, e dopo il passaggio questa possibilità è perduta. Il lavoro mancato è $T_2 \Delta S = 300 \cdot 0{,}01$, proporzionale all’aumento di entropia. La definizione tiene dunque il conto delle occasioni perdute, e non dice quale proprietà della materia essa misuri. Per saperlo occorre contare.

# mneme

### Sorgenti

:::definizione{#def-sorgente} Sorgente
Una sorgente discreta è una successione di grandezze casuali $X_1, X_2, \ldots$ con valori in un repertorio finito, insieme alla legge che assegna a ogni sequenza $x_1, \ldots, x_n$ la sua probabilità. È senza memoria quando le grandezze sono indipendenti e hanno la stessa distribuzione $P$, e in tal caso

$$P(x_1, \ldots, x_n) = P(x_1)\, P(x_2) \cdots P(x_n).$$ {#senza-memoria}
:::

La sorgente descrive la legge secondo la quale si formano i messaggi. Il significato delle voci non vi compare, e lo stesso modello descrive un bollettino, il lancio di una moneta truccata e l’orientamento di un magnete. Le probabilità della (@senza-memoria) riguardano ciò che la stazione può trasmettere. Appena il bollettino è letto l’incertezza sul suo contenuto cessa, e la misura che cerchiamo si riferisce al momento precedente ([MacKay, § 2.1]({{fonte:mackay}})).

# bit

### Quante domande

Una successione di $n$ risposte, ciascuna con due valori, può distinguere al più $2^n$ casi. Per individuarne uno fra $M$ occorrono dunque, nel caso peggiore, almeno $\log_2 M$ risposte, e se $M$ è una potenza di due bastano. Negli altri casi interessa la media.

:::teorema{#numero-cassetti-sia} Un numero di cassetti che non sia una potenza di due
Sia $M = 2^k + m$ con $0 \le m < 2^k$. Se gli $M$ casi sono ugualmente probabili, il minimo numero medio di risposte che li individua è

$$k + \frac{2m}{M}.$$ {#media-domande}
:::

:::dimostrazione
Un procedimento senza domande inutili si rappresenta con un albero nel quale ogni domanda ha due rami e ogni caso è una foglia. Si supponga che due foglie si trovino a profondità $a$ e $b$, con $b \ge a + 2$, dove $b$ è la massima. La foglia più profonda ha una sorella. Togliendole entrambe si forma una foglia a profondità $b - 1$, e dividendo in due la foglia a profondità $a$ si ripristina il numero dei casi. Il totale delle profondità varia di $a + 2 - (b + 1) < 0$, e l’albero non era il migliore. Nel migliore, detta $d$ la profondità minima, le foglie stanno tutte a profondità $d$ o $d+1$. I $2^d$ nodi del meno profondo dei due livelli sono tutti presenti e almeno uno è una foglia. Dunque $2^d \le M < 2^{d+1}$ e $d=k$. Dei $2^k$ nodi a profondità $k$ se ne dividono $m$, che danno $2m$ foglie, e gli altri $2^k - m$ sono foglie. In tutto sono $M$, e la media delle profondità è la (@media-domande).
:::

Per sei cassetti $k = 2$ e $m = 2$, e la media è $16/6 \approx 2{,}667$ risposte, contro $\log_2 6 \approx 2{,}585$. L’eccedenza dipende dall’impossibilità di dividere sei cassetti in parti uguali a ogni passo. Se si cercano insieme più chiavi, collocate indipendentemente e a caso in schedari diversi, le combinazioni sono $6^n$ e il numero medio di risposte per chiave si avvicina a $\log_2 6$, perché l’eccedenza complessiva resta minore di uno.

# sorpresa

### Il logaritmo della probabilità

:::definizione{#def-sorpresa} Sorpresa
La sorpresa di un esito $x$ di probabilità $P(x) > 0$ è $I(x) = -\log_2 P(x)$, espressa in bit.
:::

Non è mai negativa, è nulla soltanto per un esito certo e cresce al diminuire della probabilità.

:::proposizione{#addizione-sorprese} L’addizione delle sorprese
Per due esiti $A$ e $B$ con $P(A \cap B)>0$ si ha $I(A \cap B) = I(A) + I(B ∣ A)$, dove $I(B ∣ A) = -\log_2 P(B ∣ A)$. Se sono indipendenti, $I(A \cap B) = I(A) + I(B)$.
:::

:::dimostrazione
Si prenda il logaritmo di $P(A \cap B) = P(A)\, P(B ∣ A)$. Per esiti indipendenti $P(B ∣ A) = P(B)$.
:::

La notizia che piove sia a Nereide-7 sia a Helion-9 ha probabilità 1/200 e sorpresa $1 + 6{,}644 = 7{,}644$ bit, purché le piogge nelle due città siano indipendenti. Una perturbazione comune imporrebbe di usare la probabilità condizionata.

L’additività, che qui è una conseguenza, basta a determinare la formula.

:::teorema{#unicita-misura-puntuale} Unicità della misura puntuale
Sia $f(p)$ continua per $0 < p \le 1$, con $f(pq) = f(p) + f(q)$ e $f(1/2) = 1$. Allora $f(p) = -\log_2 p$.
:::

:::dimostrazione
Si ponga $g(t) = f(2^{-t})$ per $t \ge 0$. Allora $g(s + t) = g(s) + g(t)$ e $g(1) = 1$. Sommando $m$ volte si trova $g(m) = m$, e poiché $n\, g(m/n) = g(m)$ si ha $g(m/n) = m/n$. Per continuità $g(t) = t$ per ogni $t \ge 0$. Basta porre $t = -\log_2 p$.
:::

Chi voglia una misura che dipenda soltanto dalla probabilità, che si sommi per notizie indipendenti e che non faccia salti, non ha dunque alcuna scelta oltre a quella dell’unità. Il nome di informazione si presta però a un equivoco. Il risultato del lancio di una moneta equa vale un bit intero. Se la moneta è indipendente dal tempo, quel bit non aiuterà il pescatore di Nereide-7 a decidere se ritirare le reti ([MacKay, § 4.1]({{fonte:mackay}})).

# entropia

### Definizione e proprietà

:::definizione{#def-entropia} Entropia di Shannon
L’entropia di una grandezza $X$ con distribuzione $P$ è la sorpresa media,

$$H(X) = -\sum_x P(x) \log_2 P(x).$$ {#shannon}

I termini con $P(x) = 0$ si contano come nulli.
:::

La convenzione è l’unica continua. Posto $p = 2^{-t}$ si ha $-p \log_2 p = t\, 2^{-t}$, che tende a zero quando $t$ cresce. Un esito quasi impossibile sorprende molto, ma così di rado da non contribuire alla media. Diverso è il caso di un modello che dichiari impossibile ciò che può accadere, perché allora la probabilità che pesa e quella che sorprende non coincidono e il costo medio è infinito.

:::teorema{#entropia-massima} I valori estremi
Per una grandezza con $M$ valori possibili $0 \le H(X) \le \log_2 M$. Il minimo si ha soltanto quando un valore è certo, il massimo soltanto quando tutti sono ugualmente probabili.
:::

:::dimostrazione
Ogni termine della (@shannon) è non negativo, e si annulla soltanto se $P(x)$ vale zero o uno. Per il massimo si usi $\ln u \le u - 1$, con uguaglianza soltanto per $u = 1$. Sommando sui valori con $P(x) > 0$,

$$H(X) - \log_2 M = \frac{1}{\ln 2} \sum_x P(x) \ln \frac{1}{M P(x)} \le \frac{1}{\ln 2} \sum_x \left(\frac{1}{M} - P(x)\right) \le 0.$$

L’uguaglianza richiede $P(x) = 1/M$ per ogni valore.
:::

:::esempio{#sorgente-binaria-eventi} La sorgente binaria
Se gli esiti sono due, con probabilità $p$ e $1 - p$, l’entropia è $H_2(p) = -p \log_2 p - (1 - p) \log_2 (1 - p)$. Per Nereide-7 vale un bit, per Vesper-3 0,811, per Helion-9 0,0808.
:::

:::proposizione{#massimo-entropia-binaria} La forma dell’entropia binaria
Per $0 < p < 1$ si ha $H_2'(p) = \log_2 \left((1 - p)/p\right)$ e $H_2''(p) = -1/(p (1 - p) \ln 2)$. La funzione cresce fino a $p = 1/2$, dove vale uno, poi decresce, ed è ovunque concava.
:::

:::dimostrazione
Si derivi $\log_2 p = \ln p/\ln 2$. La derivata prima è positiva per $p < 1/2$ e negativa per $p > 1/2$, la seconda è sempre negativa.
:::

La concavità ha un significato. Se il clima fosse incerto fra due valori $p$ e $q$ con uguale probabilità, il bollettino avrebbe entropia $H_2 \left((p + q)/2\right)$, mai inferiore alla media di $H_2(p)$ e $H_2(q)$. Ignorare quale dei due climi sia quello vero non può diminuire l’incertezza. Vicino a zero la curva sale assai ripida, ed è questa la ragione per cui un evento raro, che occupa un centesimo dei giorni, richiede ancora 0,08 bit.

# microstati

### Una scelta in due passi

Sia $K$ la lettura di uno strumento che dipende soltanto dallo stato $M$ del sistema. Conoscere $M$ significa conoscere $K$ e poi quale, fra gli stati compatibili con quella lettura, sia quello vero.

:::teorema{#singoli-dispacci-regola} Dai singoli dispacci alla regola di raggruppamento
Se $K$ è funzione di $M$,

$$H(M) = H(K) + \sum_k P(K = k)\, H(M ∣ K = k).$$ {#raggruppamento}
:::

:::dimostrazione
Per ogni stato $m$ con lettura $k$ si ha $P(m) = P(k)\, P(m ∣ k)$, e dunque $I(m) = I(k) + I(m ∣ k)$. Si medi su tutti gli stati. Il primo termine dà $H(K)$, il secondo, raccolto secondo la lettura, la somma.
:::

La (@raggruppamento) si può applicare più volte, e l’entropia non dipende dall’ordine in cui una scelta viene divisa in passi ([MacKay, § 2.5]({{fonte:mackay}})). Per i quattro magneti le letture hanno probabilità 1/16, 4/16, 6/16, 4/16 e 1/16. La lettura porta in media 2,031 bit, e ne restano $\frac{8}{16} \log_2 4 + \frac{6}{16} \log_2 6 \approx 1{,}969$. La somma è quattro, qualunque strumento si adoperi. Uno strumento diverso ripartirebbe diversamente il totale.

Shannon mostrò che questa proprietà, insieme a due altre assai naturali, determina la formula.

:::teorema{#misura-shannon} Unicità dell’entropia
Si cerchi una misura $H(p_1, \ldots, p_m)$ dell’incertezza di una scelta che sia continua nelle probabilità, che per $n$ casi ugualmente probabili cresca con $n$, che soddisfi la regola di raggruppamento e che valga uno per due casi ugualmente probabili. La sola possibile è $-\sum_i p_i \log_2 p_i$.
:::

:::dimostrazione
Sia $A(n)$ la misura per $n$ casi ugualmente probabili. Scegliere fra $nm$ casi equivale a scegliere fra $n$ gruppi e poi fra $m$ casi, e $A(nm) = A(n) + A(m)$. Dato un intero positivo $k$ sia $2^r \le n^k < 2^{r+1}$. Poiché $A$ cresce, $r \le k A(n) < r + 1$, e la stessa cosa vale per $k\log_2 n$. Le due quantità differiscono dunque per meno di $1/k$, con $k$ arbitrario, e $A(n) = \log_2 n$. Siano ora $p_i = n_i/N$ frazioni. Scegliere fra $N$ casi ugualmente probabili equivale a scegliere un gruppo con probabilità $p_i$ e poi uno dei suoi $n_i$ casi. Quindi $\log_2 N = H(p) + \sum_i p_i \log_2 n_i$, da cui $H(p) = -\sum_i p_i \log_2 (n_i/N)$. La continuità estende il risultato a tutte le probabilità.
:::

Altri elenchi di condizioni portano alla stessa formula ([Polyanskiy e Wu, § 1.2]({{fonte:polyanskiyWu}})). Più degli assiomi conta però che l’entropia risolva problemi posti senza nominarla, come quello delle [pagine necessarie a un diario](#compressione).

# equilibrio

### Boltzmann, Gibbs e Shannon

:::definizione{#def-gibbs} Entropia statistica
L’entropia di Boltzmann di un macrostato con $\Omega$ microstati è $S_B = k_B \ln \Omega$. L’entropia di Gibbs di una distribuzione $p$ sui microstati è $S_G = -k_B \sum_i p_i \ln p_i$.
:::

Se i microstati compatibili sono ugualmente probabili le due coincidono. Il confronto con la (@shannon) dà $S_G = k_B \ln 2 \cdot H$, purché le due formule riguardino la stessa distribuzione sugli stessi microstati. Un bit corrisponde a circa $9{,}57 \cdot 10^{-24}$ joule per kelvin.

:::proposizione{#conteggio-banco-n} Il conteggio per un banco di N magneti
I microstati con $k$ frecce in alto sono $\Omega(k) = \frac{N!}{k!\,(N - k)!}$, e se tutte le $2^N$ fotografie sono ugualmente probabili la lettura $k$ ha probabilità $\Omega(k)/2^N$.
:::

:::dimostrazione
I $k$ posti si scelgono, nell’ordine, in $N (N - 1) \cdots (N - k + 1) = N!/(N - k)!$ modi. La stessa scelta è stata contata $k!$ volte.
:::

:::teorema{#letture-stabili} La stabilità della lettura
Per ogni $\varepsilon > 0$ la probabilità che la frazione delle frecce in alto differisca da un mezzo per almeno $\varepsilon$ non supera $1/(4 N \varepsilon^2)$.
:::

:::dimostrazione
Una freccia, contata uno o zero, ha varianza 1/4. La frazione $F$ di $N$ frecce indipendenti ha media un mezzo e varianza $1/(4N)$. Poiché $(F - 1/2)^2 \ge \varepsilon^2$ in tutti i casi contati, la varianza è almeno $\varepsilon^2$ moltiplicato per la loro probabilità.
:::

Con $\varepsilon = 0{,}1$ e cento magneti il limite è il 25%. Il conto esatto dà il 5,7%, perché uno scarto di almeno dieci comprende anche le letture 40 e 60. Escludendo i due estremi resterebbe il 3,5%. Pur così larga, la disuguaglianza mostra che per mantenere la stessa garanzia si può ridurre la tolleranza in proporzione a $1/\sqrt{N}$. Con $10^{22}$ magneti uno scarto visibile è inverosimile.

### La distribuzione canonica

Un magnete a contatto con un bagno termico non ha energia fissata. Se ne conosce, attraverso la temperatura, il valore medio.

:::teorema{#distribuzione-canonica-principio} La distribuzione canonica e il principio di Jaynes
Fra le distribuzioni sui microstati con energie $E_i$ e media assegnata $U$, strettamente compresa fra la minima e la massima energia, quella di massima entropia è

$$p_i = \frac{e^{-\beta E_i}}{Z}, \quad Z = \sum_j e^{-\beta E_j},$$ {#canonica}

con $\beta$ scelto in modo che la media sia $U$. La sua entropia, in unità naturali, è $S = \beta U + \ln Z$.
:::

:::dimostrazione
Dalla (@canonica) $-\ln p_i = \beta E_i + \ln Z$, e mediando si ha $S$. Sia $q$ un’altra distribuzione con la stessa media. Allora $-\sum_i q_i \ln p_i = \beta U + \ln Z = S$, e

$$S - \left(-\sum_i q_i \ln q_i\right) = \sum_i q_i \ln \frac{q_i}{p_i} \ge 0.$$

L’ultima quantità è una divergenza, non negativa per la [disuguaglianza di Gibbs](#disuguaglianza-gibbs-limite) e nulla soltanto se $q = p$. Derivando la media rispetto a $\beta$ si trova l’opposto della varianza di $E$. La media decresce dunque con continuità e, per $\beta$ che va da $-\infty$ a $+\infty$, passa nel limite dall’energia massima alla minima. A un estremo si ripartisce il peso in parti uguali fra i soli stati di quell’energia.
:::

Jaynes propose nel 1957 di leggere il risultato come una regola d’inferenza, che impone di non supporre nulla oltre a ciò che è noto. La somma $Z$ si chiama funzione di partizione. Per i due livelli di energia zero ed $\varepsilon$ con $\beta \varepsilon = \ln 3$ si ha $Z = 4/3$, e la freccia si trova in alto con probabilità 1/4. La stessa forma ricomparirà nella [softmax](../transformer/#variazionale), che trasforma i punteggi di una rete in probabilità.

Il parametro $\beta$ era finora un numero introdotto per soddisfare un vincolo. Due corpi a contatto ne rivelano il significato.

:::teorema{#temperatura-entropia} La temperatura
Se l’energia media di un sistema canonico varia di $dU$, a livelli fissati, l’entropia varia di $dS = \beta\, dU$. Per due corpi che possano soltanto scambiarsi energia l’entropia complessiva è massima quando i due valori di $\beta$ sono uguali, e cresce se una quantità infinitesima di energia passa dal corpo con $\beta$ minore a quello con $\beta$ maggiore.
:::

:::dimostrazione
Si differenzi $S = \beta U + \ln Z$. La derivata di $\ln Z$ rispetto a $\beta$ è $-U$, e $dS = \beta\, dU + U\, d\beta - U\, d\beta$. Se il primo corpo cede l’energia infinitesima $\delta$ al secondo, l’entropia totale varia di $(\beta_2 - \beta_1)\, \delta$. È positiva se $\beta_2 > \beta_1$. Poiché $\beta$ diminuisce quando l’energia media cresce, continuando lo scambio i due valori si avvicinano, e l’entropia è massima quando coincidono.
:::

Confrontando $dS = \beta\, dU$ con la (@clausius), e riportando l’entropia in unità fisiche, si trova $\beta = 1/(k_B T)$. La (@scambio-calore) e il teorema dicono la stessa cosa. Il calore passa dal caldo al freddo perché in quel verso cresce il numero delle disposizioni compatibili con ciò che si osserva ([Polyanskiy e Wu, esercizio III.16]({{fonte:polyanskiyWu}})). Rimane fuori dal teorema il modo in cui il massimo viene raggiunto, che richiede una descrizione del moto.

# laboratorio

### Una media fra molte storie

La media osservata in un diario di $n$ giorni è $\frac{1}{n} \sum_t I(X_t)$, e l’entropia ne è il valore atteso. Che la prima si avvicini alla seconda è un teorema.

:::teorema{#fluttuazioni-media-osservata} Le fluttuazioni della media osservata
Per una sorgente senza memoria sia $v$ la varianza della sorpresa di un simbolo. La probabilità che la media osservata differisca da $H(X)$ per almeno $\varepsilon$ non supera $v/(n \varepsilon^2)$.
:::

:::dimostrazione
Le sorprese dei singoli giorni sono indipendenti, con media $H(X)$ e varianza $v$. La loro media ha varianza $v/n$, e si ragiona come per il [@letture-stabili].
:::

Se piove con probabilità $0<p<1$, la sorpresa della pioggia meno quella del sole vale $\log_2 \left((1 - p)/p\right)$, e la varianza è $v = p (1 - p) \log_2^2 \left((1 - p)/p\right)$. A Nereide-7 è zero, perché i due esiti costano lo stesso. A Helion-9 è 0,435, e dopo cento giorni lo scarto tipico della media è 0,066 bit, quasi quanto l’entropia che si vorrebbe misurare. Dopo cento anni è 0,0035.

Con probabilità uno la media di un diario indefinitamente lungo tende a $H(X)$. Il risultato, più forte del precedente, è la legge forte dei grandi numeri. Nessuno dei due promette che lo scarto diminuisca a ogni passo, o che un periodo di piogge venga compensato da uno di sole. Le piogge in eccesso restano nel conto, e perdono importanza perché il divisore cresce.

# compressione

### I diari tipici

:::definizione{#def-tipica} Successione tipica
Una successione di $n$ simboli è tipica, con tolleranza $\varepsilon$, quando la sua sorpresa per simbolo differisce da $H(X)$ per meno di $\varepsilon$.
:::

:::teorema{#diari-tipici} Le successioni tipiche
Per una sorgente senza memoria le successioni tipiche hanno complessivamente probabilità almeno $1 - v/(n \varepsilon^2)$, e il loro numero non supera $2^{n (H + \varepsilon)}$. Un insieme di successioni con $2^{n (H - 2\varepsilon)}$ elementi ha probabilità che tende a zero.
:::

:::dimostrazione
La sorpresa di una successione è la somma delle sorprese dei simboli, e la prima affermazione è il [@fluttuazioni-media-osservata]. Ogni successione tipica ha probabilità almeno $2^{-n (H + \varepsilon)}$. La somma delle loro probabilità non supera uno, e ciò ne limita il numero. Dell’ultimo insieme si considerino a parte le successioni non tipiche, la cui probabilità tende a zero. Le tipiche hanno ciascuna probabilità al più $2^{-n (H - \varepsilon)}$, e tutte insieme al più $2^{-n \varepsilon}$.
:::

Fra i $2^n$ diari binari quasi tutta la probabilità si concentra, al crescere della durata, in un insieme tipico. La stima $2^{nH}$ ne indica la scala esponenziale ([MacKay, §§ 4.4–4.5]({{fonte:mackay}})). Nei diari tipici la sorpresa per giorno è vicina all’entropia entro la tolleranza scelta. Le probabilità dei singoli diari possono differire di molti ordini di grandezza. Nei mille giorni di Helion-9, con $\varepsilon = 0{,}04$, sono tipici i diari che contengono da quattro a sedici piogge. Raccolgono il 96,4% della probabilità e sono circa $2^{115}$ su $2^{1000}$. Il diario interamente sereno, che è il più probabile di tutti con $0{,}99^{1000}$, circa una probabilità su ventitremila, non è tipico. La sua sorpresa è di 14,5 bit, contro gli 80,8 di un diario con dieci piogge, ma i diari con dieci piogge sono circa $2^{77{,}8}$.

### Il limite della lunghezza media

Per passare dal diario al nastro ci occorrerà un risultato sui codici a prefisso. Lo adoperiamo qui per fare il conto. Nel terzo capitolo, disponendo le parole dei mesi sull’albero dei codici, ne daremo la dimostrazione.

:::teorema{#limite-lunghezza-media} Un limite per la lunghezza media
Se $L_n$ è la minima lunghezza media di un codice binario a prefisso per blocchi di $n$ simboli di una sorgente senza memoria,

$$H(X) \le \frac{L_n}{n} < H(X) + \frac{1}{n}.$$ {#limite-codice}
:::

:::dimostrazione
Un blocco ha entropia $n H(X)$, somma di quelle dei simboli. Il [teorema sulla lunghezza media](../compressione/#lunghezza-energia), applicato ai blocchi, dà $n H(X) \le L_n < n H(X) + 1$.
:::

Le successioni tipiche spiegano perché il limite si possa raggiungere. Per i nostri diari binari si scriva uno zero seguito dal numero del diario in $\lceil n(H+\varepsilon)\rceil$ cifre se il diario è tipico, un uno seguito dalle $n$ cifre originali negli altri casi. Chi riceve sa dalla prima cifra quante ancora ne debba leggere. Se $a_n$ è la probabilità di un diario atipico, il costo medio per giorno non supera $H+\varepsilon+2/n+a_n$. Gli ultimi due termini tendono a zero e $\varepsilon$ si può scegliere piccolo quanto si vuole. La (@limite-codice) è più precisa e vale anche per blocchi brevi. Per un mese di Helion-9 l’entropia è 2,424 bit, mentre la regola dello zero in apertura ne spende in media 8,809.

# canale

### L’informazione mutua

:::definizione{#def-mutua} Entropia condizionata e informazione mutua
L’entropia di $X$ dato $Y$ è la media $H(X ∣ Y) = \sum_y P(y)\, H(X ∣ Y = y)$. L’informazione mutua è la riduzione media dell’incertezza, $I(X; Y) = H(X) - H(X ∣ Y)$.
:::

:::teorema{#informazione-mutua-capacita} Proprietà dell’informazione mutua
Si ha

$$I(X; Y) = \sum_{P(x,y)>0} P(x, y) \log_2 \frac{P(x, y)}{P(x)\, P(y)} \ge 0,$$ {#mutua}

con uguaglianza soltanto se $X$ e $Y$ sono indipendenti. In particolare $I(X; Y) = I(Y; X)$ e $H(X ∣ Y) \le H(X)$.
:::

:::dimostrazione
La differenza fra le due entropie è la media di $\log_2 \left(P(x ∣ y)/P(x)\right)$, e $P(x ∣ y) = P(x, y)/P(y)$. L’espressione ottenuta è simmetrica nelle due grandezze. È la divergenza fra la distribuzione congiunta e il prodotto delle due marginali, non negativa per la [disuguaglianza di Gibbs](#disuguaglianza-gibbs-limite) e nulla soltanto se le due coincidono.
:::

La disuguaglianza riguarda la media. Una lettura particolare può accrescere l’incertezza, come si vedrà nel [prossimo capitolo](../inferenza/#bit). Scambiando fra loro il registro di partenza e quello di arrivo si ottiene ancora la stessa (@mutua). Dal loro accordo non si saprebbe dunque dire a quale capo del filo fosse seduta la telegrafista.

Il massimo di $I(X; Y)$ al variare delle frequenze d’ingresso è la [capacità](../comunicazione/#def-capacita) del canale. Per una linea che inverta il 10% delle cifre è $1 - H_2(0{,}1) \approx 0{,}531$ bit per uso, e si raggiunge con ingressi equiprobabili come quelli di Nereide-7. Con le frequenze di Helion-9 il ricevitore legge «pioggia» con probabilità $0{,}01\cdot0{,}9 + 0{,}99\cdot0{,}1 = 0{,}108$. La stessa linea trasporta appena $H_2(0{,}108) - H_2(0{,}1) \approx 0{,}025$ bit.

# modelli

### Entropia incrociata e divergenza

:::definizione{#costo-risparmiare} Il costo che si può risparmiare
Se gli esiti hanno distribuzione $P$ e il modello dichiara $Q$, il costo medio è l’entropia incrociata $H(P, Q) = -\sum_x P(x) \log_2 Q(x)$. La divergenza di Kullback e Leibler, indicata anche con $\KL(P \,\|\, Q)$, è la sua eccedenza sull’entropia,

$$D(P \,\|\, Q) = H(P, Q) - H(P) = \sum_x P(x) \log_2 \frac{P(x)}{Q(x)}.$$ {#divergenza}
:::

:::teorema{#disuguaglianza-gibbs-limite} Disuguaglianza di Gibbs
Per due distribuzioni qualsiasi $D(P \,\|\, Q) \ge 0$, con uguaglianza soltanto se $P = Q$.
:::

:::dimostrazione
Se $Q(x) = 0$ per un esito con $P(x) > 0$ la divergenza è infinita. Altrimenti, dalla disuguaglianza $\ln u \le u - 1$ con $u = Q(x)/P(x)$, sommando sugli esiti con $P(x) > 0$,

$$-\ln 2 \cdot D(P \,\|\, Q) = \sum_x P(x) \ln \frac{Q(x)}{P(x)} \le \sum_x Q(x) - 1 \le 0.$$

L’uguaglianza richiede $u = 1$ per tutti questi esiti.
:::

Ne segue che la previsione sincera è anche la più conveniente. Chi ritenga che la distribuzione sia $P$, e debba pagare la sorpresa degli esiti, rende minimo il costo che si attende dichiarando esattamente $P$. Un punteggio che contasse soltanto quante volte l’esito più probabile si avvera non avrebbe questa proprietà, e premierebbe allo stesso modo Kade e chiunque prevedesse sole con il 51%.

La divergenza non è una distanza, perché la (@divergenza) può cambiare scambiando le distribuzioni. Usare il modello di Nereide-7 a Helion-9 costa in media 0,919 bit al giorno in più del modello giusto. Facendo il viaggio inverso il soprapprezzo sale a 2,329 bit. L’errore più grave è attribuire una probabilità troppo piccola a ciò che accade spesso. In un singolo giorno la differenza dei costi può avere segno opposto, come nel primo giorno di Kade, e il teorema riguarda la media.

# macchina

### Imparare minimizzando il costo

Supponiamo che la macchina tratti i giorni come indipendenti e assegni a tutti la stessa probabilità di pioggia. Un registro di $n>0$ giorni con $k$ piogge non contiene la probabilità vera. Offre una frequenza $r = k/n$, e su questa la macchina regola la propria previsione $q$.

:::teorema{#criterio-apprendimento} Il criterio di apprendimento
Il costo medio del registro è

$$L(q) = -r \log_2 q - (1 - r) \log_2 (1 - q) = H_2(r) + D(r \,\|\, q),$$ {#costo-registro}

dove la divergenza è quella fra le sorgenti binarie di probabilità $r$ e $q$. La scelta $q = r$ annulla la divergenza e rende massima la probabilità del registro.
:::

:::dimostrazione
Si raccolgano le $k$ giornate di pioggia e le $n - k$ di sole. Aggiungendo e sottraendo $H_2(r)$ si trova la seconda forma, minima per la disuguaglianza di Gibbs quando $q = r$. Il modello assegna al registro la probabilità $q^k (1 - q)^{n - k} = 2^{-n L(q)}$, che è massima quando $L$ è minimo.
:::

:::proposizione{#peso-derivata-distribuzione} Un peso, una derivata e una distribuzione a due livelli
Se la previsione dipende da un peso $w$ attraverso $q = 1/(1 + e^{-w})$, allora $w = \ln \left(q/(1 - q)\right)$ e

$$\frac{dL}{dw} = \frac{q - r}{\ln 2}.$$ {#derivata-peso}
:::

:::dimostrazione
Si ha $\frac{dL}{dq} = \frac{q - r}{q (1 - q) \ln 2}$ e $\frac{dq}{dw} = q (1 - q)$. Il loro prodotto è la (@derivata-peso).
:::

Nella distribuzione canonica di un sistema a due livelli $q$ è la probabilità del livello superiore, con $w = -\beta \varepsilon$. La correzione è proporzionale all’errore della previsione. Per $r = 1/4$ e $w = 0$ la derivata vale 0,361, e un passo unitario porta il peso a −0,361 e la previsione dal 50% al 41,08%. Se il registro contiene soltanto sole la previsione si avvicina a zero senza raggiungerlo con un peso finito.

Chi rende minimo il costo sul registro può allontanarsi dal minimo del costo atteso per il futuro. Quest’ultimo è $H_2(p) + D(p \,\|\, q)$, con la probabilità vera $p$ al posto di $r$. Nei dieci giorni di Helion-9 con una pioggia, a partire dalla previsione esatta dell’1%, il primo passo porta $q$ all’1,14%. Il costo sul registro scende da 0,677 a 0,661 bit, quello atteso sui giorni a venire sale da 0,08079 a 0,08092. Proseguendo fino al minimo del registro, $q = 0{,}1$, il costo atteso salirebbe a 0,184 bit. Quanto ci si possa fidare di un registro breve è l’argomento del [capitolo sull’apprendimento](../apprendimento/#lettura).

# parole

### Scomporre una sequenza

:::teorema{#regola-catena} La regola della catena
Per ogni distribuzione $Q$ su sequenze, per ogni sequenza i cui prefissi hanno probabilità positiva,

$$Q(x_1, \ldots, x_n) = \prod_{t=1}^{n} Q(x_t ∣ x_1, \ldots, x_{t-1}),$$ {#catena}

e il costo di una sequenza è la somma dei costi dei suoi simboli, ciascuno valutato conoscendo i precedenti. Per le entropie, $H(X_1, \ldots, X_n) = \sum_t H(X_t ∣ X_1, \ldots, X_{t-1})$.
:::

:::dimostrazione
Per due simboli la (@catena) è la definizione di probabilità condizionata, e si procede aggiungendone uno alla volta. Il logaritmo trasforma il prodotto in somma. Mediando i costi quando $Q$ è la distribuzione vera si ottengono le entropie.
:::

La regola vale comunque dipendano fra loro i simboli. Per prevedere un testo basta prevederne, di volta in volta, il simbolo seguente. Se la sorgente è stazionaria, ossia se spostando il calendario non cambia la legge di un tratto di diario, i termini della somma non crescono. Infatti, a parità di giorni noti, spostare il tratto di un giorno lascia invariato il costo medio e [conoscere un giorno in più non lo aumenta](#informazione-mutua-capacita). Si scelga con una moneta equa il tempo del primo giorno. Se poi sole e pioggia si alternano, il primo bollettino costa un bit e gli altri nulla. Se si rilancia la moneta ogni mattina, ciascun bollettino costa un bit. Preso da solo, un giorno qualunque dà la stessa distribuzione nei due diari.

:::definizione{#def-perplessita} Perplessità
Se un modello ha costo medio $b$ bit per simbolo su un testo, la sua perplessità è $2^b$, il numero di alternative ugualmente probabili che darebbero lo stesso costo.
:::

Il piccolo GPT assegna ad «abbaia» il 97,08%. Se la parola compare, la sorpresa è di 0,04 bit. Per giudicare la taratura della previsione occorrono molte occasioni. Su testi nuovi si segnino i punti in cui il modello assegna a una parola circa il 97%. In quale frazione di quei punti compare davvero la parola indicata? Con una buona taratura ci si attende circa il 97%.

# nastro

### Quanta informazione serve per decidere

Supponiamo ancora che le giornate siano indipendenti, con la medesima probabilità di pioggia, e che nel mese abbia piovuto una volta sola. Le trenta date sono allora equiprobabili. Le cinque cifre del nastro individuano la data, che ha entropia $\log_2 30 \approx 4{,}907$ bit. Al Consiglio occorreva soltanto sapere se la pioggia fosse caduta entro il giorno dodici. Questa risposta è una funzione $A$ della data, con probabilità $12/30$ di un sì, e la sua entropia è $H_2(0{,}4) \approx 0{,}971$ bit.

:::teorema{#domande-decisione} Domande e decisioni
Un procedimento ponga una domanda alla volta, con due risposte possibili, scegliendo ogni domanda in base alle risposte precedenti, finché la grandezza $A$ non sia determinata. Il numero medio delle domande è almeno $H(A)$.
:::

:::dimostrazione
Le successioni di risposte con cui il procedimento può terminare formano un codice a prefisso, perché dopo una di esse non si pone altra domanda. Per lo stesso [limite sulla lunghezza media](../compressione/#lunghezza-energia) anticipato per il diario, la loro lunghezza media è almeno l’entropia della successione finale $Z$. Poiché $A$ è funzione di $Z$, la (@raggruppamento) dà $H(Z) \ge H(A)$.
:::

Leggendo il nastro da sinistra la risposta è decisa dopo una cifra se questa è uno, dopo due se le prime sono 00, dopo tre se si comincia con 01. I tre gruppi comprendono rispettivamente 14, 8 e 8 date. In media si leggono $(14 + 2 \cdot 8 + 3 \cdot 8)/30 = 1{,}8$ cifre, quasi il doppio del limite, e il segretario si trovò nel caso più lungo. Con le prime tre aveva acquistato $\log_2 (30/4) \approx 2{,}907$ bit sulla data, più di quanti ne occorressero, e gliene mancavano ancora due per conoscerla.

Se a Vesper-3 avessero conosciuto in anticipo la domanda del Consiglio, avrebbero potuto rispondervi con una cifra sola. Volendo conservare anche la data, avrebbero però incontrato una difficoltà. Dopo un «no» restavano diciotto date possibili e le altre quattro cifre del nastro ne distinguevano appena sedici.
