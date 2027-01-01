# lettura

### Due specie di memoria

Per rispondere, la macchina conserva i pesi e, per ogni conversazione aperta, le chiavi e i valori delle posizioni già lette. Se i pesi sono $N$, di $b$ cifre binarie ciascuno, e ogni posizione lascia in deposito $m$ byte, per $c$ conversazioni di lunghezza $n$ occorrono

$$S = \frac{N b}{8} + c\, n\, m$$ {#memoria-totale}

byte, escluse le scale e la memoria di lavoro. Nella (@memoria-totale) ogni fattore ha una sua origine. Il numero $N$ è fissato dalla forma della rete, $m$ dal modo in cui si conservano chiavi e valori, $b$ dalla precisione con cui si scrivono i numeri.

### Quanti modelli distinti

La prima parte della (@memoria-totale) ha anche un significato statistico. Con $N$ pesi di $b$ cifre si possono scrivere al più $2^{Nb}$ modelli differenti, e l’addestramento ne sceglie uno. La teoria dell’apprendimento lega l’ampiezza di questa scelta alla fiducia che si può riporre nei risultati ottenuti sugli esempi già visti.

:::teorema{#limite-occam} Scarto fra errore osservato ed errore atteso
Sia $\mathcal{H}$ un insieme finito di regole che rispondono sì o no, e siano dati $M$ esempi estratti in modo indipendente dalla stessa distribuzione. La probabilità che per qualche regola l’errore medio sugli esempi differisca dall’errore atteso di più di $\varepsilon$ non supera $2\,|\mathcal{H}|\, e^{-2M\varepsilon^2}$.
:::

:::dimostrazione
Per una regola fissata la disuguaglianza di Hoeffding limita la probabilità di uno scarto superiore a $\varepsilon$ con $2 e^{-2M\varepsilon^2}$. L’evento che lo scarto si verifichi per almeno una regola è l’unione di $|\mathcal{H}|$ eventi, e la probabilità di un’unione non supera la somma delle probabilità ([Murphy I, § 5.4.4.1]({{fonte:murphy1}})).
:::

Usando $|\mathcal{H}| \le 2^{Nb}$ si trova che, per contenere lo scarto entro $\varepsilon$ con probabilità almeno $1 - \delta$, bastano

$$M = \frac{N b \ln 2 + \ln(2/\delta)}{2 \varepsilon^2}$$ {#esempi-necessari}

esempi, arrotondando per eccesso. Si chieda al piccolo GPT una risposta sì o no, per esempio se il verbo più probabile sia «abbaia». Con 18.560 pesi a sedici cifre, scale fissate in anticipo, $\varepsilon = 0{,}1$ e $\delta = 0{,}05$, la (@esempi-necessari) dà circa 10,3 milioni di esempi. È una condizione sufficiente che vale per tutte le regole insieme. Ridurre le cifre per peso abbassa questo limite, ma può peggiorare le risposte della singola macchina. Il costo in bit, che può crescere senza limite, non è l’errore binario del teorema.

# laboratorio

### Il numero dei pesi

:::proposizione{#conto-pesi} Pesi di un modello causale
Un modello con un lessico di $V$ voci, vettori di $d$ coordinate, $L$ blocchi e reti interne che allargano il vettore di $r$ volte ha, con attenzione ordinaria e senza tabella dei posti, trascurando le normalizzazioni e i termini costanti,

$$N = V d + L\,(4 + 2r)\, d^2$$ {#pesi-modello}

pesi, se la tabella delle parole serve anche all’uscita.
:::

:::dimostrazione
La tabella ha $V$ righe e $d$ colonne. In ogni blocco le tabelle di query, chiavi, valori e uscita dell’attenzione hanno $d^2$ elementi ciascuna, qualunque sia il [numero delle teste](../transformer/#def-teste). La rete interna ha una matrice di $d$ righe e $rd$ colonne e una con le dimensioni scambiate, per un totale di $2r d^2$ elementi.
:::

Con $r = 4$ il coefficiente della (@pesi-modello) è 12. Il secondo termine prevale sul primo quando $V < 12 L d$. Raddoppiando la larghezza e riducendo a un quarto il numero dei blocchi, i pesi dei blocchi restano altrettanti, ma quelli della tabella delle parole raddoppiano. Due terzi dei pesi di ogni blocco appartengono alla rete interna.

### Il numero delle operazioni

:::proposizione{#fattore-sei} Il fattore sei
Elaborare un token durante l’addestramento richiede circa $6N$ operazioni, se si contano soltanto i prodotti fra il vettore del token e le tabelle dei pesi.
:::

:::dimostrazione
Sia $W$ una tabella di $p$ righe e $q$ colonne. All’andata si calcola $\mathbf{y} = \mathbf{x} W$, con $pq$ moltiplicazioni e altrettante addizioni. Al ritorno è nota la derivata $\mathbf{\delta}$ della perdita rispetto a $\mathbf{y}$, e se ne ricavano la derivata rispetto a $W$, che è $\mathbf{x}^\top \mathbf{\delta}$, e quella rispetto a $\mathbf{x}$, che è $\mathbf{\delta} W^\top$. Ciascuna richiede $pq$ moltiplicazioni e $pq$ addizioni. In tutto si hanno $6pq$ operazioni per ogni tabella, e sommando sulle tabelle si ottiene $6N$.
:::

Per il modello del preventivo e cento milioni di token le operazioni sono circa 4,4 milioni di miliardi ([Kaplan e altri, 2020]({{fonte:arxiv2001_08361}})). Il conto trascura i confronti fra posizioni. Per una sequenza di $n$ token ogni blocco calcola i prodotti $Q K^\top$ e $A V$, che costano $2 n^2 d$ operazioni ciascuno. Tenendo conto del ritorno, che triplica la spesa, e dividendo per $n$, a ogni token spettano

$$12\, L\, n\, d$$ {#confronti-token}

operazioni. Confrontando la (@confronti-token) con il termine dei blocchi, $6 \cdot 12 L d^2$, si trova il pareggio a $n = 6d$, cioè 1.536 posizioni nel preventivo. Se si include la tabella delle parole il pareggio cade a $6d + V/(2L)$, cioè 1.792 posizioni. Con la maschera causale, evitando i confronti vietati, si calcola circa metà delle coppie e le due lunghezze quasi raddoppiano.

### Come ripartire la spesa

Nelle prove di Kaplan e colleghi la previsione migliorava aumentando le dimensioni del modello o la quantità di testo. Se si stima la spesa per $T$ token con $C = 6NT$, un aumento di $N$ si paga con una diminuzione di $T$. Gli stessi autori osservarono che la perdita diminuisce secondo leggi di potenza, e [Hoffmann e altri (2022)]({{fonte:arxiv2203_15556}}) la descrissero con la formula

$$\ell(N, T) = E + \frac{A}{N^{\alpha}} + \frac{B}{T^{\beta}},$$ {#legge-scala}

nella quale $E$ rappresenta l’incertezza propria del testo e gli altri due termini ciò che si perde perché il modello e il registro sono finiti.

:::proposizione{#ripartizione} Ripartizione della spesa
Se la perdita segue la (@legge-scala) con $A,B,\alpha,\beta>0$ e la spesa $C = 6NT$ è fissata, la perdita è minima quando

$$\frac{\alpha A}{N^{\alpha}} = \frac{\beta B}{T^{\beta}},$$ {#equilibrio-spesa}

e al crescere della spesa si ha $N \propto C^{\beta/(\alpha + \beta)}$ e $T \propto C^{\alpha/(\alpha + \beta)}$.
:::

:::dimostrazione
Si ponga $u = \ln N$ e $v = \ln T$, con $u + v$ costante. La perdita diventa $E + A e^{-\alpha u} + B e^{-\beta v}$, funzione convessa di $u$ quando $v$ è espresso per mezzo di $u$. Annullando la derivata si ha $-\alpha A e^{-\alpha u} + \beta B e^{-\beta v} = 0$, che è la (@equilibrio-spesa). Ne segue $T^{\beta} \propto N^{\alpha}$, e sostituendo nella spesa si ottengono i due esponenti.
:::

Se i due esponenti sono uguali, modello e registro devono crescere nella stessa proporzione, ed è la conclusione alla quale giunsero gli autori del 2022 sulla base di oltre quattrocento addestramenti. La (@legge-scala) è una descrizione di misure compiute in un certo intervallo, priva di una dimostrazione, e la proposizione ne eredita i limiti.

:::esempio{#preventivo-otto-blocchi} Il preventivo per otto blocchi
<div class="sheet"><table><thead><tr><th scope="col">Parte</th><th scope="col">Pesi</th><th scope="col">Spazio a 16 bit</th></tr></thead><tbody><tr><th scope="row">Tabella delle parole</th><td>1.048.576</td><td>2 MiB</td></tr><tr><th scope="row">Attenzione</th><td>2.097.152</td><td>4 MiB</td></tr><tr><th scope="row">Reti interne</th><td>4.194.304</td><td>8 MiB</td></tr><tr><th scope="row">Totale</th><td>7.340.032</td><td>14 MiB</td></tr></tbody></table></div>

Un MiB vale $1024 \cdot 1024$ byte. Il conto trascura le normalizzazioni e i termini costanti. Durante l’addestramento servono inoltre le uscite intermedie, le pendenze e la memoria dell’ottimizzatore.
:::

# posizione

### Che cosa si chiede al posto

Il difetto scoperto con la [frase troppo lunga](../gpt/#limiti) dipendeva da una tabella che assegna a ogni posto una riga indipendente dalle altre. Si vorrebbe che il confronto fra due parole dipendesse dalla loro distanza, e che restasse lo stesso quando l’intera frase si sposta. La richiesta si può esprimere in modo preciso. Si applichi alla query di posto $i$ e alla chiave di posto $j$ una matrice che dipende dal posto, rispettivamente $U_i$ e $U_j$, e si calcoli il prodotto scalare dei due risultati.

:::teorema{#rotazioni-necessarie} Potenze di una matrice ortogonale
Siano $U_0 = I, U_1, U_2, \ldots$ matrici quadrate di ordine $d$. Il prodotto $(U_i \mathbf{q}) \cdot (U_j \mathbf{k})$ dipende da $i$ e $j$ soltanto attraverso la differenza $j - i$, per ogni coppia di vettori $\mathbf{q}$ e $\mathbf{k}$, se e soltanto se esiste una matrice ortogonale $R$ tale che $U_i = R^i$.
:::

:::dimostrazione
Se $U_i = R^i$ con $R$ ortogonale, si ha $U_i^\top U_j = R^{-i} R^{j} = R^{j - i}$, e il prodotto vale $\mathbf{q}^\top R^{j-i} \mathbf{k}$. Viceversa, se il prodotto dipende soltanto dalla differenza per tutti i vettori, la matrice $U_i^\top U_j$ è funzione di $j - i$, e la si può indicare con $S_{j-i}$. Per $i = 0$ si trova $U_j = S_j$. Per $j = i$ si trova $U_i^\top U_i = S_0 = U_0 = I$, e quindi ogni $U_i$ è ortogonale. Allora $U_{i+1} = U_i\, U_i^\top U_{i+1} = U_i S_1$, da cui $U_i = S_1^i$. Si ponga $R = S_1$.
:::

In una base adatta, una matrice ortogonale reale agisce per rotazioni su piani indipendenti e per eventuali cambi di segno su singoli assi. Una riflessione del piano, per esempio, soddisfa il teorema e inverte l’orientamento. Su e colleghi adottano il caso in cui tutte le coordinate si possono riunire a coppie e ciascuna coppia ruota con una propria velocità.

:::proposizione{#conto-distanza} Il punteggio con le rotazioni
Siano $\theta_1, \ldots, \theta_{d/2}$ le velocità delle $d/2$ coppie. Indicando con $\rho_t$ e $\varphi_t$ il prodotto delle lunghezze e l’angolo orientato dalla componente di $\mathbf{q}$ a quella di $\mathbf{k}$ nella coppia $t$, il punteggio fra le posizioni $i$ e $j$ è

$$\sum_{t=1}^{d/2} \rho_t \cos\left(\varphi_t + (j - i)\theta_t\right).$$ {#somma-coseni}
:::

:::dimostrazione
In ogni piano il prodotto scalare di due vettori è il prodotto delle lunghezze per il coseno dell’angolo compreso. La rotazione conserva le lunghezze e aggiunge all’angolo la quantità $j\theta_t - i\theta_t$.
:::

Con una sola velocità di 30 gradi la (@somma-coseni) riprende lo stesso valore ogni dodici posti, e due distanze che differiscano di dodici sono indistinguibili. Più velocità diverse allontanano la ripetizione, come accade alle lancette di un orologio, delle quali una sola non basta a leggere l’ora. Il teorema assicura l’invarianza per spostamento e nulla promette sulle distanze mai incontrate: per esse la (@somma-coseni) assume valori ben definiti, sui quali l’addestramento non ha esercitato alcun controllo.

# cache

### Perché il deposito basta

Il procedimento si fonda sulla [causalità della pila di strati](../transformer/#protezione-vale-tutti). Aggiungendo un token in fondo restano invariati, in ogni strato, i vettori delle posizioni precedenti, e con essi le loro chiavi e i loro valori. Per la nuova posizione si calcolano query, chiave e valore. La nuova coppia si aggiunge a quelle in deposito. Il risultato coincide con quello di una lettura completa.

:::proposizione{#pareggio-cache} Memoria di una conversazione
Un modello con $L$ blocchi e vettori di $d$ coordinate, che scrive i numeri con $\beta$ byte, deposita $m = 2 L d \beta$ byte per posizione. Se i pesi, scritti con la stessa precisione, sono contati dalla (@pesi-modello) con $r = 4$, una conversazione occupa quanto i pesi alla lunghezza

$$n^{*} = \frac{V}{2L} + 6d.$$ {#lunghezza-pareggio}
:::

:::dimostrazione
Ogni blocco deposita una chiave e un valore, e le coordinate delle teste sommate sono $d$ per ciascuno dei due. Uguagliando $2 L d \beta\, n$ a $\beta (V d + 12 L d^2)$ e dividendo per $2 L d \beta$ si ha la tesi.
:::

Per il modello del preventivo la (@lunghezza-pareggio) dà $4096/16 + 6 \cdot 256 = 1792$ posizioni. È anche la lunghezza alla quale, contando tutte le coppie, i confronti costano quanto i prodotti per tutte le tabelle dei pesi.

### Il prezzo di una memoria fissa

Una rete ricorrente conserva invece uno stato di dimensione costante. Ci si può chiedere se anche l’attenzione ammetta una forma simile. La risposta è affermativa quando l’esponenziale del punteggio è sostituito dal prodotto di due funzioni positive, una della query e una della chiave ([Murphy I, § 15.6.4]({{fonte:murphy1}})).

:::proposizione{#attenzione-ricorrente} Attenzione con memoria costante
Sia $\phi$ una funzione a valori vettoriali con $M$ coordinate positive, e si pongano i pesi $a_{ij}$ proporzionali a $\phi(\mathbf{q}_i) \cdot \phi(\mathbf{k}_j)$ per $j \le i$. L’uscita alla posizione $i$ si calcola conoscendo soltanto le somme

$$G_i = \sum_{j \le i} \phi(\mathbf{k}_j)^\top \mathbf{v}_j, \quad \mathbf{g}_i = \sum_{j \le i} \phi(\mathbf{k}_j),$$ {#stato-lineare}

che si aggiornano con un’addizione a ogni nuovo token.
:::

:::dimostrazione
Il numeratore dell’uscita è $\sum_{j \le i} (\phi(\mathbf{q}_i) \cdot \phi(\mathbf{k}_j))\, \mathbf{v}_j = \phi(\mathbf{q}_i)\, G_i$, e il denominatore è $\phi(\mathbf{q}_i) \cdot \mathbf{g}_i$. Entrambi dipendono dal passato attraverso le due somme.
:::

Il numero delle coordinate dello stato (@stato-lineare) non cresce con la lunghezza del testo. Se ciascuna si scrive con un numero fisso di cifre, testi abbastanza lunghi finiranno per confondersi.

:::proposizione{#memoria-finita} Capienza di uno stato
Un procedimento che riassuma ogni testo di $n$ token in uno stato di $B$ cifre binarie può restituire esattamente il testo soltanto se $B \ge n \log_2 V$.
:::

:::dimostrazione
I testi possibili sono $V^n$ e gli stati al più $2^B$. Se $2^B < V^n$ due testi diversi hanno lo stesso stato, e nessuna regola può restituirli entrambi.
:::

Per restituire esattamente ogni testo occorre dunque una memoria che cresca almeno in proporzione a $n$. Nel preventivo basterebbero dodici cifre binarie per conservare l’indice di un token, mentre le sue chiavi e i suoi valori ne occupano 65.536. Conservando soltanto gli indici si raggiungerebbe il limite della [@memoria-finita], ma per rispondere bisognerebbe rifare i calcoli che il deposito ci risparmia.

:::esempio{#byte-posizione} I byte di una posizione
Ogni posizione lascia una chiave e un valore in ciascuna testa di ciascun blocco. Con 16 coordinate, due teste, due blocchi e due byte per numero si hanno $2 \cdot 16 \cdot 2 \cdot 2 \cdot 2 = 256$ byte. Per il modello del preventivo i byte sono $2 \cdot 256 \cdot 8 \cdot 2 = 8192$, cioè 8 KiB per posizione. Dopo 1.792 posizioni la conversazione occupa quanto i pesi.
:::

# gruppi

### Che cosa si riduce e che cosa resta

Con $H$ teste di domanda e $g$ registri, ciascuno condiviso da $H/g$ teste, il deposito si riduce nel rapporto

$$\frac{m_g}{m_H} = \frac{g}{H},$$ {#rapporto-gruppi}

e nella stessa proporzione si riducono le tabelle di chiavi e valori, che passano da $2d^2$ a $2d^2 g/H$ pesi per blocco. Con otto teste, dodici blocchi, 1.024 posizioni, 64 coordinate per testa e due byte per numero il deposito intero è di $2 \cdot 8 \cdot 12 \cdot 1024 \cdot 64 \cdot 2$ byte, cioè 24 MiB, e la (@rapporto-gruppi) dà 6 MiB per due registri e 3 per uno.

Le teste di uno stesso gruppo confrontano query diverse con le medesime chiavi, e ne traggono distribuzioni diverse. Le loro uscite sono però medie dei medesimi valori, e giacciono tutte nell’insieme convesso che questi generano. Due teste con registri separati possono cercare lo stesso foglio e leggervi cose differenti; due teste dello stesso gruppo, quando assegnano gli stessi pesi, leggono necessariamente la stessa cosa. La perdita di capacità è dunque reale, e soltanto l’addestramento può dire quanto pesi su un compito determinato. [Ainslie e altri (2023)]({{fonte:arxiv2305_13245}}) la misurarono su modelli grandi, trovando per i gruppi intermedi una qualità vicina a quella dei registri separati.

Il numero delle coppie si può ridurre anche limitando i fogli visibili. Se ogni posizione legge soltanto le $w$ più recenti il deposito smette di crescere oltre $w$ e i confronti passano da $n^2/2$ a circa $nw$, al prezzo di rendere irraggiungibile in un solo strato ciò che è più lontano ([Murphy I, § 15.6.1]({{fonte:murphy1}})). Con $L$ strati sovrapposti l’informazione può percorrere $L(w - 1)$ posti, come in una rete convoluzionale.

# esperti

### Da una miscela di previsioni a un turno di lavoro

L’idea di affidare casi diversi a modelli diversi è anteriore alle reti profonde. In una **miscela di esperti** la probabilità della risposta $y$ all’ingresso $x$ è

$$p(y ∣ x) &= \sum_{k=1}^{K} g_k(x)\, p_k(y ∣ x) \\
g(x) &= \softmax(f(x)),$$ {#mescolanza}

dove $p_k$ è la previsione dell’esperto $k$ e i pesi $g_k$, prodotti da una rete detta selettore, dipendono dall’ingresso ([Murphy I, § 13.6.2]({{fonte:murphy1}})). Il modello è indicato per i problemi in cui a uno stesso ingresso corrispondono più risposte plausibili, che un solo esperto confonderebbe in una media priva di senso. Se si calcola soltanto l’esperto con il peso maggiore si ottiene un calcolo condizionato, nel quale il lavoro dipende dall’ingresso.

Nei modelli linguistici la miscela (@mescolanza) si applica alle uscite delle reti interne, anziché alle probabilità finali. Detto $S(\mathbf{x})$ l’insieme degli $m$ esperti con il punteggio più alto, l’uscita è

$$\mathbf{y} = \sum_{k \in S(\mathbf{x})} \frac{g_k(\mathbf{x})}{\sum_{l \in S(\mathbf{x})} g_l(\mathbf{x})}\, E_k(\mathbf{x}).$$ {#esperti-scelti}

Se le parti comuni hanno $N_0$ pesi e ogni esperto ne ha $N_1$, lo spazio occupato è proporzionale a $N_0 + K N_1$ e il lavoro per token a $N_0 + m N_1$. In questo conto si trascura il lavoro del selettore e il trasferimento dei dati. A parità di $m$ si può accrescere $K$ senza accrescere il lavoro degli esperti.

### L’equilibrio dei turni

La derivata della (@esperti-scelti) rispetto ai pesi di un esperto escluso è nulla, e un esperto poco chiamato riceve poche correzioni, migliora meno e viene chiamato ancora meno. Gli squilibri tendono quindi ad accentuarsi, se l’addestramento non li contrasta. Il loro effetto sul tempo si calcola facilmente quando gli esperti lavorano in parallelo.

:::proposizione{#turni} Costo di uno squilibrio
Se $n$ token richiedono $m$ esperti ciascuno e l’esperto $k$ riceve $c_k$ chiamate, con gli esperti in parallelo e lo stesso tempo per ogni chiamata, il tempo è proporzionale a $\max_k c_k$, che non è inferiore a $nm/K$. L’uguaglianza vale soltanto se tutti ricevono lo stesso numero di chiamate.
:::

:::dimostrazione
La somma dei $c_k$ è $nm$, e il massimo di $K$ numeri non è inferiore alla loro media, con uguaglianza soltanto quando i numeri sono uguali.
:::

Nei sei token del laboratorio le chiamate sono 4, 1 e 1. Il tempo è quello di quattro chiamate, il doppio delle due che un riparto uniforme avrebbe richiesto. L’entropia della distribuzione delle chiamate, 1,252 bit contro i $\log_2 3 \approx 1{,}585$ del riparto uniforme, riassume lo squilibrio in un solo numero, e per favorire l’equilibrio la si vorrebbe grande. Si può sottrarre alla perdita un multiplo positivo dell’entropia calcolata sulle quote medie che il selettore assegna prima della scelta.

# precisione

### L’errore di arrotondamento

Si vogliano scrivere con $b \ge 2$ cifre binarie numeri compresi fra $-w$ e $w$, con $w>0$. Con una scala simmetrica si dispone degli interi da $-(2^{b-1} - 1)$ a $2^{b-1} - 1$, e la distanza fra due tacche è

$$\Delta = \frac{w}{2^{b-1} - 1}.$$ {#passo-scala}

:::proposizione{#errore-arrotondamento} Errore quadratico medio
Se nell’intervallo di ampiezza $\Delta$ intorno a una tacca i numeri da arrotondare sono distribuiti in modo uniforme, l’errore di arrotondamento ha media nulla e varianza $\Delta^2/12$.
:::

:::dimostrazione
L’errore $\epsilon$ è uniforme fra $-\Delta/2$ e $\Delta/2$. La sua media è nulla per simmetria, e la varianza è

$$\frac{1}{\Delta} \int_{-\Delta/2}^{\Delta/2} \epsilon^2\, d\epsilon = \frac{1}{\Delta} \cdot \frac{2}{3} \left(\frac{\Delta}{2}\right)^3 = \frac{\Delta^2}{12}.$$
:::

L’ipotesi di uniformità è plausibile quando le tacche sono fitte rispetto alle variazioni della densità dei numeri, condizione detta di alta risoluzione ([Polyanskiy e Wu, § 24.1.1]({{fonte:polyanskiyWu}})). Per la (@passo-scala) ogni cifra aggiunta dimezza all’incirca $\Delta$ e divide per quattro l’errore quadratico, che nella scala logaritmica degli ingegneri vale 6,02 decibel per cifra.

La previsione si può confrontare con il piccolo GPT. Gli 832 pesi della tabella di uscita hanno un valore assoluto massimo di 0,504. Il rapporto fra l’errore quadratico medio misurato, sotto radice, e il valore $\Delta/\sqrt{12}$ è 0,997 a otto cifre, 0,967 a quattro e 1,082 a due. La formula resta accurata anche dove l’ipotesi che la giustifica è ormai insostenibile, poiché a due cifre le tacche sono soltanto tre.

### Dall’errore sui pesi all’errore sui punteggi

:::proposizione{#errore-punteggio-quantizzato} Errore su un punteggio
Sia $z = \mathbf{h} \cdot \mathbf{u}$ un punteggio, e siano gli errori di arrotondamento delle coordinate di $\mathbf{u}$ indipendenti, di media nulla e varianza $\Delta^2/12$. L’errore su $z$ ha media nulla e scarto tipico $|\mathbf{h}|\, \Delta / \sqrt{12}$.
:::

:::dimostrazione
L’errore è $\sum_t h_t \epsilon_t$. Per l’indipendenza la sua varianza è $\sum_t h_t^2\, \Delta^2/12$.
:::

All’uscita della [normalizzazione](../transformer/#def-layernorm) la lunghezza di $\mathbf{h}$ è prossima a $\sqrt{32}$. A quattro cifre lo scarto tipico stimato per un punteggio è 0,118. Se il punteggio aumenta di tanto, il suo esponenziale si moltiplica per $e^{0{,}118} \approx 1{,}12$. A due cifre lo scarto sale a 0,823 e il fattore a 2,28. Per conoscere la variazione della probabilità occorre rifare anche il denominatore della softmax. Arrotondando la sola tabella di uscita, il costo delle quattro frasi di prova passa da 1,578 bit per token a 1,585 con quattro cifre e a 2,003 con due.

### Tacche disuguali

Se i numeri da scrivere sono più frequenti intorno allo zero, conviene infittire le tacche in quella regione. Indicata con $p$ la densità dei numeri, Panter e Dite mostrarono che ad alta risoluzione la densità migliore delle tacche è proporzionale a $p^{1/3}$ ([Polyanskiy e Wu, § 24.1.4]({{fonte:polyanskiyWu}})). Il vantaggio scompare se gli interi così ottenuti vengono poi compressi con un codice di lunghezza variabile, poiché in tal caso le tacche equidistanti sono ottime nel limite di alta risoluzione ([§ 24.1.5]({{fonte:polyanskiyWu}})). Nei modelli si preferisce di solito una scala uniforme per ogni gruppo di pesi, che adatta $\Delta$ al valore massimo del gruppo e conserva la semplicità del calcolo con numeri interi.

### Quando i due conti si possono sommare

I bit di memoria e quelli di previsione hanno la stessa unità e significati diversi. La loro somma acquista un senso preciso se si stabilisce quanti token il modello dovrà trattare. Trasmettere a un ricevitore i pesi e poi $T$ token compressi con il modello costa in tutto

$$N b + T\, \ell(b)$$ {#descrizione-totale}

cifre, dove $\ell(b)$ è la perdita in bit per token con pesi di $b$ cifre. Si conta il costo ideale del testo e si omette lo spazio delle scale, se è comune alle precisioni in esame. È il criterio della descrizione più breve, e la precisione migliore è quella che rende minima la (@descrizione-totale) ([MacKay, § 28.3]({{fonte:mackay}})).

:::proposizione{#precisione-ottima} Precisione ottima
Trattando $b$ come una variabile reale e supponendo che l’arrotondamento aumenti la perdita di $\kappa\, 4^{-b}$, la (@descrizione-totale) è minima per

$$b^{*} = \frac{1}{2} \log_2 \frac{2 \kappa \ln 2 \cdot T}{N}.$$ {#cifre-ottime}
:::

:::dimostrazione
La derivata di $Nb + T\kappa\, 4^{-b}$ rispetto a $b$ è $N - T \kappa \ln 4 \cdot 4^{-b}$. Annullandola si ha $4^{b} = 2\kappa \ln 2 \cdot T/N$. La derivata seconda è positiva, e il punto è di minimo.
:::

L’ipotesi è un’approssimazione per errori piccoli, quando la perdita intorno al minimo è pressoché quadratica e la varianza degli errori è proporzionale a $4^{-b}$. Per la (@cifre-ottime) se l’uso quadruplica, la precisione ottima cresce di una cifra. Fra le precisioni disponibili si confrontano quelle che racchiudono il minimo. Per la sola tabella di uscita, passando da quattro a due cifre, si risparmiano 1.664 bit e sulle quattro frasi si spendono circa 0,41767 bit in più per token. A quel prezzo il risparmio si esaurirebbe dopo circa 3.984 token.

:::esempio{#griglia-quattro-cifre} Una griglia a quattro cifre
Con quattro cifre binarie si usano i quindici interi da −7 a 7. Se il peso maggiore è 0,7, le tacche distano $0{,}7/7 = 0{,}1$, e il peso 0,23 diventa l’intero 2. Cento pesi occupano 400 bit, più i 32 della scala. Un solo peso molto grande allarga le tacche per tutti. Per questo si preferiscono molte scale, una per gruppo di pesi, e si paga lo spazio per scriverle.
:::
