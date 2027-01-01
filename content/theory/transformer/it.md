# lettura

### Il cammino dell’informazione

Nel [traduttore di Bahdanau e dei suoi colleghi](../memoria/#attenzione) la seconda rete poteva consultare tutti gli stati della prima. L’articolo del 2017 conserva la consultazione e sopprime la ricorrenza. Per valutare che cosa si guadagni occorre confrontare il cammino dell’informazione nelle due architetture.

Si consideri una sequenza di $n$ token e si rappresenti quello di posto $i$ con un vettore riga $\mathbf{x}_i$ di $D$ coordinate. Una rete ricorrente calcola gli stati $\mathbf{h}_i = f(\mathbf{h}_{i-1}, \mathbf{x}_i)$ uno dopo l’altro. Il contributo dello stato $j$ allo stato $i$ attraversa $i - j$ applicazioni della medesima funzione, e per la regola della catena la derivata corrispondente è un prodotto di altrettante matrici, con gli indici maggiori a sinistra:

$$\frac{\partial \mathbf{h}_i}{\partial \mathbf{h}_j} = \prod_{l=j+1}^{i} \frac{\partial \mathbf{h}_l}{\partial \mathbf{h}_{l-1}}.$$ {#catena}

Come si è visto nel [capitolo precedente](../memoria/#attenuazione-esplosione-limite), allungando il prodotto (@catena) il segnale di ritorno può attenuarsi fino a scomparire o crescere senza limite. Quando una posizione è autorizzata a leggerne un’altra, l’attenzione le collega invece in un passo solo, qualunque sia la distanza fra le due parole.

### Il costo del collegamento diretto

Il prezzo del cammino più breve si misura contando le coppie. Se ogni posizione consulta sé stessa e le precedenti, alla posizione $i$ spettano $i$ confronti, e in totale se ne eseguono

$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}.$$ {#coppie}

Per i quattro scrivani la somma vale dieci e per mille parole 500.500. Ogni confronto è un prodotto scalare fra vettori di $d$ coordinate, e il lavoro dei confronti cresce perciò come $n^2 d$. Una rete ricorrente moltiplica a ogni passo uno stato di $d$ coordinate per una matrice di ordine $d$, e il suo lavoro cresce come $n d^2$. Una rete convoluzionale, che combina $k$ posizioni contigue per volta, ne richiede una quantità proporzionale a $k n d^2$, e deve sovrapporre strati finché due parole lontane cadano nella stessa finestra ([Murphy I, § 15.5.5]({{fonte:murphy1}}), che riprende la tabella 1 di [Vaswani e altri]({{fonte:arxiv1706_03762}})). A parità di larghezza il rapporto fra il lavoro dei confronti e quello della rete ricorrente cresce dunque come $n/d$. Quando $n$ è dell’ordine di $d$ i due termini sono confrontabili. Per stabilire il pareggio occorrerebbe tener conto anche delle costanti e delle proiezioni che preparano il confronto.

La differenza più rilevante in pratica riguarda l’ordine delle operazioni. In una rete ricorrente lo stato $i$ si può calcolare soltanto quando è noto lo stato $i - 1$, e occorrono $n$ passi successivi anche disponendo di un numero illimitato di processori. Se la frase è già tutta sul tavolo, i prodotti contati dalla (@coppie) sono indipendenti l’uno dall’altro. Si possono avviare insieme tutti e dieci, o tutti e 500.500, se si dispone di tanti esecutori.

# laboratorio

### Tre proiezioni del medesimo vettore

Si dispongano gli $n$ vettori come righe di una matrice $X$ di $n$ righe e $D$ colonne.

:::definizione{#def-qkv} Query, chiave e valore
Siano $W_Q$ e $W_K$ due matrici di parametri di $D$ righe e $d$ colonne, e $W_V$ una matrice di parametri di $D$ righe e $d_v$ colonne. Si dicono query, chiavi e valori le righe delle matrici

$$Q = X W_Q, \quad K = X W_K, \quad V = X W_V.$$
:::

Le tre tabelle sono comuni a tutte le posizioni, e il numero dei loro elementi, $D(2d + d_v)$, è indipendente dalla lunghezza della sequenza. Il confronto fra la posizione $i$ e la posizione $j$ è il prodotto scalare della query della prima con la chiave della seconda, diviso per una costante che sarà giustificata nella prossima sezione. Sostituendo le definizioni si trova

$$s_{ij} = \frac{\mathbf{q}_i \cdot \mathbf{k}_j}{\sqrt{d}} = \frac{1}{\sqrt{d}}\,\mathbf{x}_i\, W_Q W_K^\top\, \mathbf{x}_j^\top.$$ {#bilineare}

L’ultima espressione mostra che il punteggio è una forma bilineare dei due vettori d’ingresso, individuata dalla sola matrice $B = W_Q W_K^\top$, quadrata di ordine $D$ e di rango non superiore a $d$. La scomposizione in due fattori limita a $d$ il numero delle direzioni lungo le quali due parole possono essere confrontate e riduce i parametri da $D^2$ a $2Dd$, con un risparmio effettivo quando $d$ è minore di $D/2$.

### Perché query e chiavi hanno tabelle diverse

Ponendo $W_Q = W_K$ si risparmierebbe una tabella. La proposizione seguente stabilisce quale limitazione ne deriverebbe.

:::proposizione{#tabelle-uguali} Effetto di due tabelle uguali
Se $W_Q = W_K$ la matrice dei punteggi è simmetrica, e per ogni coppia di posizioni vale

$$s_{ij} \le \max(s_{ii}, s_{jj}).$$ {#diagonale}
:::

:::dimostrazione
Dall’ipotesi segue $\mathbf{q}_i = \mathbf{k}_i$, e quindi $s_{ij} = \mathbf{q}_i \cdot \mathbf{q}_j / \sqrt{d} = s_{ji}$. Sviluppando il quadrato della distanza fra due query, che non può essere negativo, si ha

$$0 \le |\mathbf{q}_i - \mathbf{q}_j|^2 = |\mathbf{q}_i|^2 + |\mathbf{q}_j|^2 - 2\,\mathbf{q}_i \cdot \mathbf{q}_j,$$

cioè $s_{ij} \le (s_{ii} + s_{jj})/2$. La media di due numeri non supera il maggiore di essi, e la disuguaglianza è provata.
:::

Per la (@diagonale) almeno una delle due posizioni assegna a sé stessa un punteggio non minore di quello che riserva all’altra, qualunque sia il testo e quali che siano i pesi appresi. Un rapporto grammaticale è di regola asimmetrico, poiché il verbo deve cercare il soggetto mentre il soggetto può ignorare il verbo, e due tabelle distinte permettono di rappresentarlo. Nel laboratorio che segue la query di «vicino» è $(1, -1)$ e la sua chiave è $(-1, 1)$. Il loro prodotto vale $-2$, un segno che con due tabelle uguali sarebbe impossibile, giacché sulla diagonale comparirebbe il quadrato di una lunghezza.

### Quali grandezze hanno un significato

Sia $R$ una matrice invertibile di ordine $d$. Sostituendo $W_Q$ con $W_Q R$ e $W_K$ con $W_K (R^{-1})^\top$ il prodotto $B$ resta invariato, e con esso restano invariati tutti i punteggi (@bilineare). Infinite coppie di tabelle descrivono dunque la medesima lettura, e l’addestramento ne raggiunge una che dipende dai pesi iniziali. Se ne conclude che la singola coordinata di una query è priva di un significato proprio, il quale appartiene ai punteggi e alle grandezze che ne dipendono. Chi voglia interpretare il criterio di confronto appreso esamina perciò la matrice $B$, secondo l’impostazione di [Elhage e altri (2021)]({{fonte:circuiti2021}}).

# riga

### Un dizionario consultato per gradi

Un dizionario associa a ogni chiave un valore, e si consulta cercando la chiave uguale alla propria domanda. Una piccola variazione della domanda lascia immutata la risposta oppure la cambia di colpo. Nel primo caso la pendenza è nulla, nel punto del salto manca, e in nessuno dei due casi aiuta a correggere i pesi. L’attenzione ne è la versione graduale: la domanda è confrontata con tutte le chiavi, e la risposta è la media dei valori, con un peso che cresce con la somiglianza ([Murphy I, § 15.4.1]({{fonte:murphy1}})). La ricerca esatta si ritrova come caso limite, quando un punteggio supera di molto tutti gli altri.

La somiglianza si può misurare in più modi. L’attenzione additiva, che nel [capitolo precedente](../memoria/#attenzione) serviva a rileggere gli appunti, calcola con una piccola rete il punteggio

$$s(\mathbf{q}, \mathbf{k}) = \tanh(\mathbf{q} U_1 + \mathbf{k} U_2) \cdot \mathbf{u},$$ {#additiva}

nel quale $U_1$, $U_2$ e $\mathbf{u}$ sono parametri. Il prodotto scalare ne è privo e si riduce a un prodotto di matrici, l’operazione che i calcolatori eseguono meglio, mentre la (@additiva) richiede di valutare la rete per ogni coppia di posizioni. È la ragione pratica della preferenza accordata al prodotto ([Murphy I, § 15.4.3]({{fonte:murphy1}})).

### Dai punteggi ai pesi

:::definizione{#def-attenzione} Attenzione con prodotto scalare
Dati i punteggi $s_{ij}$, i pesi della posizione $i$ e la sua uscita sono

$$a_{ij} = \frac{e^{s_{ij}}}{\sum_{l=1}^{n} e^{s_{il}}}, \quad \mathbf{o}_i = \sum_{j=1}^{n} a_{ij}\,\mathbf{v}_j.$$ {#attenzione-riga}

In forma matriciale $O = \softmax(Q K^\top / \sqrt{d})\, V$, con la softmax applicata a ciascuna riga.
:::

I pesi sono positivi e hanno somma uno. Ciascuna coordinata della media cade perciò fra il minimo e il massimo delle coordinate corrispondenti. Se si ricopia l’intero mazzo, ogni foglio divide il proprio peso con la copia e la media resta la stessa. Ricopiando soltanto un foglio si può invece spostare la media verso il valore che vi è scritto.

# pendenze

### Come si distribuiscono i pesi

La scelta dell’esponenziale ammette una giustificazione che riprende il [principio di Jaynes](../informazione/#distribuzione-canonica-principio).

:::proposizione{#variazionale} La softmax come soluzione di un problema di massimo
Fra tutte le distribuzioni $a$ su $n$ fogli, la softmax dei punteggi $s_1, \ldots, s_n$ è la sola che renda massima la somma del punteggio medio e dell’entropia in unità naturali,

$$F(a) = \sum_{j} a_j s_j - \sum_{j} a_j \ln a_j,$$ {#compromesso}

e il valore massimo è $\ln Z$, con $Z = \sum_j e^{s_j}$.
:::

:::dimostrazione
Si indichi con $p_j = e^{s_j}/Z$ la softmax, per la quale $s_j = \ln p_j + \ln Z$. Sostituendo nella (@compromesso) e ricordando che gli $a_j$ hanno somma uno si ottiene

$$F(a) = \ln Z - \sum_j a_j \ln \frac{a_j}{p_j}.$$

L’ultima somma è la divergenza di Kullback e Leibler fra $a$ e $p$. Per la [disuguaglianza di Gibbs](../informazione/#disuguaglianza-gibbs-limite) essa è positiva quando $a$ differisce da $p$ e si annulla quando le due distribuzioni coincidono.
:::

Il risultato è quello che in fisica statistica caratterizza l’equilibrio come minimo dell’energia libera, con i punteggi cambiati di segno al posto delle energie ([MacKay, § 33.1]({{fonte:mackay}})), ed è un caso particolare della formula variazionale di Donsker e Varadhan ([Polyanskiy e Wu, § 4.3]({{fonte:polyanskiyWu}})). Il primo termine della (@compromesso) cresce se il peso si raccoglie sui fogli di punteggio più alto, il secondo se si distribuisce fra tutti. Moltiplicare i punteggi per una costante positiva $\beta$ equivale, per la scelta dei pesi, a dividere per $\beta$ il termine di entropia. Al crescere di $\beta$ il peso si raccoglie sui fogli di punteggio massimo, in parti uguali se sono più d’uno. Per $\beta = 0$ tutti i fogli ricevono lo stesso peso. Il divisore $\sqrt{d}$ regola questo equilibrio.

:::esempio{#conto-vicino} La riga di «vicino»
La query è $(1, -1)$ e si ha $d = 2$. I prodotti con le quattro chiavi si dividono per $\sqrt{2}$, e la softmax dà i pesi della quarta colonna.

<div class="sheet"><table><thead><tr><th scope="col">Parola</th><th scope="col">Chiave</th><th scope="col">Prodotto</th><th scope="col">Peso</th><th scope="col">Valore</th></tr></thead><tbody><tr><th scope="row">il</th><td>(0, 1)</td><td>−1</td><td>0,131</td><td>(1, 0)</td></tr><tr><th scope="row">cane</th><td>(1, 1)</td><td>0</td><td>0,266</td><td>(1, 2)</td></tr><tr><th scope="row">del</th><td>(1, 0)</td><td>1</td><td>0,539</td><td>(0, 2)</td></tr><tr><th scope="row">vicino</th><td>(−1, 1)</td><td>−2</td><td>0,065</td><td>(1, −2)</td></tr></tbody></table></div>

La media dei valori è circa (0,461, 1,480). Il punteggio medio vale 0,197, l’entropia dei pesi 1,129 in unità naturali, e la loro somma, 1,326, coincide con $\ln Z$ come richiede la [@variazionale]. Il peso maggiore va a «del», perché i vettori sono stati scelti per esercitarsi con il calcolo e ignorano la grammatica.
:::

### Il legame con la regressione

Il problema di stimare una grandezza come media pesata di osservazioni vicine è più antico delle reti neurali. Nel 1964 Èlizbar Nadaraya e Geoffrey Watson proposero di ricostruire una funzione, della quale si conoscano i valori rumorosi $\mathbf{v}_j$ nei punti $\mathbf{k}_j$, con pesi decrescenti al crescere della distanza dal punto $\mathbf{q}$ che interessa. Scegliendo come peso una campana di Gauss di varianza $\tau$ lo stimatore è

$$\hat{\mathbf{v}}(\mathbf{q}) = \frac{\sum_{j} e^{-|\mathbf{q} - \mathbf{k}_j|^2 / 2\tau}\,\mathbf{v}_j}{\sum_{l} e^{-|\mathbf{q} - \mathbf{k}_l|^2 / 2\tau}}.$$ {#nadaraya}

:::proposizione{#nucleo} L’attenzione come regressione
Se le chiavi hanno tutte la stessa lunghezza, lo stimatore (@nadaraya) con $\tau = \sqrt{d}$ coincide con l’uscita dell’attenzione (@attenzione-riga).
:::

:::dimostrazione
Si ha $|\mathbf{q} - \mathbf{k}_j|^2 = |\mathbf{q}|^2 + |\mathbf{k}_j|^2 - 2\,\mathbf{q} \cdot \mathbf{k}_j$. Per ipotesi i primi due addendi sono uguali per ogni $j$, e il fattore che ne deriva si semplifica fra numeratore e denominatore. Rimane $e^{\mathbf{q} \cdot \mathbf{k}_j / \tau}$, che per $\tau = \sqrt{d}$ è l’esponenziale del punteggio.
:::

L’ipotesi sulle lunghezze è necessaria per l’uguaglianza dei pesi. Se le chiavi hanno lunghezze diverse, il punteggio che riproduce la regressione contiene il termine aggiuntivo $-|\mathbf{k}_j|^2 / 2\tau$, e il semplice prodotto scalare favorisce le chiavi più lunghe. La differenza sostanziale fra i due procedimenti sta nell’origine dello spazio in cui si misurano le distanze, che nella statistica è assegnato con i dati e nel Transformer è costruito dall’addestramento attraverso $W_Q$ e $W_K$ ([Murphy I, § 15.4.2]({{fonte:murphy1}}), e [Murphy II, § 16.2.7]({{fonte:murphy2}})). Il parametro $\tau$ regola la larghezza della campana: se è troppo piccolo la regressione riproduce ogni osservazione con il suo rumore, se è troppo grande le confonde tutte.

### La pendenza dei pesi

Si riprenda il [conto del capitolo precedente](../memoria/#derivata-attenzione), distinguendo ora la variazione dei pesi da quella della media. Si fissi una riga e si ometta l’indice $i$. Derivando la (@attenzione-riga), e indicando con $\delta_{jl}$ il numero che vale uno se $j = l$ e zero altrimenti, si trova

$$\frac{\partial a_j}{\partial s_l} &= a_j(\delta_{jl} - a_l) \\
\frac{\partial \mathbf{o}}{\partial s_l} &= \sum_j a_j(\delta_{jl} - a_l)\,\mathbf{v}_j = a_l(\mathbf{v}_l - \mathbf{o})$$ {#pendenza}

Aumentare il punteggio di un foglio sposta l’uscita verso il suo contenuto, in proporzione al peso che esso già possiede e alla distanza che resta da percorrere. Nell’esempio di «vicino» la derivata rispetto al punteggio di «cane» è circa (0,143, 0,138). Un aumento di 0,1 di quel punteggio porta l’uscita da (0,461, 1,480) a (0,476, 1,494), in accordo con la previsione lineare fino alla terza cifra decimale.

Poiché $s_l = \mathbf{q} \cdot \mathbf{k}_l / \sqrt{d}$, la derivata rispetto alla query si ottiene sommando sui fogli. Si indichino con $r$ una coordinata dell’uscita e con $t$ una coordinata della query:

$$\frac{\partial o_r}{\partial q_t} &= \frac{1}{\sqrt{d}} \sum_l a_l (v_{lr} - o_r)\, k_{lt} \\
&= \frac{1}{\sqrt{d}} \Cov_a(v_r, k_t)$$ {#covarianza}

La somma è la covarianza fra il valore e la chiave quando il foglio è estratto con probabilità $a_l$, perché gli scarti $v_{lr} - o_r$ hanno media pesata nulla e la media delle chiavi si può sottrarre senza alterare il risultato. Se tutti i fogli letti hanno lo stesso contenuto, oppure la stessa chiave, la covarianza è nulla e la query è priva di correzione. La (@covarianza) si annulla anche quando il peso si concentra per intero su un foglio, circostanza che spiega l’importanza del divisore.

### Il divisore

La costante della (@bilineare) si giustifica con un calcolo di varianza.

:::proposizione{#radice-varianza} Varianza di un prodotto scalare
Siano $q_1, \ldots, q_d$ e $k_1, \ldots, k_d$ variabili casuali indipendenti, di media nulla e varianza uno. Il prodotto $\mathbf{q} \cdot \mathbf{k} = \sum_t q_t k_t$ ha media nulla e varianza $d$.
:::

:::dimostrazione
Per l’indipendenza la media di $q_t k_t$ è il prodotto delle medie, cioè zero, e la media di $q_t^2 k_t^2$ è il prodotto delle varianze, cioè uno. Se $t \ne u$, la media di $q_t k_t q_u k_u$ è il prodotto di quattro medie nulle. Gli addendi sono dunque privi di correlazione, la varianza della somma è la somma delle varianze, e queste sono $d$ numeri uguali a uno.
:::

Lo scarto tipico dei prodotti cresce come $\sqrt{d}$, e la divisione lo riporta a uno in ogni dimensione. Per vedere che cosa accada senza il divisore si chiami $m$ il peso maggiore di una riga. Dalla (@pendenza) segue

$$\sum_j \left|\frac{\partial a_j}{\partial s_l}\right| = 2 a_l (1 - a_l) \le 2(1 - m),$$ {#saturazione}

perché se $a_l = m$ il fattore $a_l$ non supera uno, e se $a_l$ è un altro peso esso non supera $1 - m$. Una riga nella quale un solo foglio raccoglie quasi tutto il peso ha pendenze quasi nulle rispetto a ogni punteggio. Nella prova dell’officina con 256 coordinate, senza il divisore, il peso maggiore vale in media 0,93. Il limite (@saturazione) vale dunque in media appena 0,14.

L’indipendenza delle coordinate è una schematizzazione delle condizioni iniziali, quando i pesi sono estratti a caso. Le tabelle apprese possono introdurre correlazioni e ampliare i punteggi. La [@radice-varianza] suggerisce dunque da quale scala partire e nulla afferma sul modello addestrato. Gli stessi autori dell’articolo del 2017 presentano la spiegazione come un sospetto, confermato dal comportamento osservato; il calcolo della varianza è ripreso in [Murphy I, § 15.4.3]({{fonte:murphy1}}).

# ordine

### La maschera come condizionamento

:::definizione{#def-maschera} Maschera causale
L’attenzione si dice causale se, prima della softmax, i punteggi $s_{ij}$ con $j > i$ sono sostituiti da $-\infty$, con la convenzione $e^{-\infty} = 0$.
:::

Indicati con $a_{ij}$ i pesi calcolati senza maschera, quelli mascherati sono nulli per $j > i$ e per gli altri fogli valgono

$$\tilde{a}_{ij} = \frac{a_{ij}}{\sum_{l=1}^{i} a_{il}}.$$ {#condizionata}

È la medesima operazione che definisce una [probabilità condizionata](../inferenza/#condizione), applicata all’evento «il foglio è fra quelli permessi». Nella riga di «del» i punteggi sono $1/\sqrt{2}$, $1/\sqrt{2}$, $0$ e $1/\sqrt{2}$, e i pesi liberi 0,286, 0,286, 0,141 e 0,286. Escluso «vicino», gli altri tre hanno somma 0,714 e diventano 0,401, 0,401 e 0,198.

La divisione nella (@condizionata) è indispensabile. Se si azzerassero i pesi vietati senza ripartire quelli rimasti, l’ampiezza dell’uscita dipenderebbe dalla somma dei pesi soppressi, e una parte dell’informazione sul futuro raggiungerebbe comunque la posizione che ne deve essere priva.

### La causalità in profondità

:::teorema{#protezione-vale-tutti} Causalità di una pila di strati
Una rete sia composta da strati di attenzione causale, da funzioni applicate separatamente a ciascuna posizione e da somme eseguite posizione per posizione. La sua uscita alla posizione $i$ dipende soltanto da $\mathbf{x}_1, \ldots, \mathbf{x}_i$.
:::

:::dimostrazione
Si considerino due sequenze che coincidono fino alla posizione $i$ e differiscono in seguito. All’ingresso le prime $i$ righe sono uguali. Si supponga che lo siano all’ingresso di una delle operazioni. Una funzione applicata a ciascuna posizione, o una somma, produce da righe uguali righe uguali. In uno strato di attenzione causale l’uscita della riga $r \le i$ dipende dalla query di $r$ e dalle chiavi e dai valori delle righe $j \le r$, tutte comprese fra le prime $i$, e quindi coincide nei due casi. L’uguaglianza si trasmette così da un’operazione alla successiva fino all’uscita, che di conseguenza è indipendente da ciò che segue la posizione $i$.
:::

L’ipotesi che le altre funzioni operino su una posizione alla volta è essenziale. Una normalizzazione che calcolasse la media di tutte le righe introdurrebbe nella riga $i$ una grandezza dipendente dalle righe successive, e violerebbe la causalità nonostante la maschera.

### Che cosa apprendeva la macchina senza maschera

La sorpresa di un testo si scompone con la [regola della catena](../informazione/#regola-catena):

$$-\log_2 &P(w_1, \ldots, w_n) = \\
&-\sum_{i=1}^{n} \log_2 P(w_i ∣ w_1, \ldots, w_{i-1})$$ {#catena-testo}

Si dia in ingresso il segno d’inizio seguito dalle prime $n-1$ parole. Per il [@protezione-vale-tutti] un solo passaggio attraverso la rete fornisce tutti gli addendi, giacché l’uscita di ogni posizione ha letto soltanto le parole che precedono quella da prevedere. Una frase di $n$ parole offre in questo modo $n$ esercizi di previsione eseguiti insieme.

Quando la maschera manca, l’uscita che deve prevedere $w_i$ può dipendere da $w_i$, e il costo misurato durante le lezioni perde il significato che ha nella (@catena-testo). Basta copiare il foglio seguente per rispondere esattamente, e in questa prova la discesa del gradiente si avvicina a tale soluzione. Il costo di 0,032 bit rilevato in archivio e quello di 3,689 rilevato la sera appartengono dunque a due problemi differenti. Il secondo è inferiore di circa un bit a $\log_2 26 \approx 4{,}700$, il costo di chi assegni la stessa probabilità a tutte le 26 voci del registro. Con la maschera le due misure coincidono per costruzione, a 1,578 bit.

### L’ordine delle parole

:::teorema{#equivarianza} Equivarianza per permutazioni
Sia $f$ uno strato di attenzione privo di maschera e sia $P$ una matrice di permutazione di ordine $n$. Per ogni $X$ si ha $f(PX) = P f(X)$.
:::

:::dimostrazione
Sostituendo $X$ con $PX$, le matrici $Q$, $K$ e $V$ diventano $PQ$, $PK$ e $PV$, e quella dei punteggi diventa $P S P^\top$, nella quale righe e colonne sono riordinate nel medesimo modo. La softmax opera su una riga alla volta e non risente dell’ordine degli addendi al denominatore, perciò la matrice dei pesi passa da $A$ a $P A P^\top$. Poiché $P^\top P$ è la matrice identità,

$$f(PX) = P A P^\top P V = P A V = P f(X).$$
:::

Applicando la stessa funzione a ciascuna posizione si conserva la proprietà, che si estende così all’intera rete priva di maschera e d’indicazioni sul posto. Riordinando le parole si riordinano le uscite senza modificarne alcuna, e «il cane del vicino» e «il vicino del cane» producono i medesimi quattro vettori. La maschera causale rompe la simmetria in modo parziale. Con un solo strato l’ultima posizione resta indifferente all’ordine delle precedenti; dal secondo in poi può distinguerlo, perché le righe intermedie dipendono già da quali parole ciascuna ha potuto leggere. [Haviv e altri (2022)]({{fonte:arxiv2203_16634}}) hanno osservato che i modelli causali addestrati senza alcuna indicazione di posto ne ricavano ugualmente una nozione implicita.

Il rimedio più semplice consiste nel sommare al vettore di ogni parola un vettore che dipende dal posto, ponendo $\mathbf{x}_i = \mathbf{e}(w_i) + \mathbf{p}_i$. Si potrebbe scrivere il numero $i$ in base due e usarne le cifre come coordinate: l’ultima cambia a ogni posto, la penultima ogni due, quella che la precede ogni quattro ([Murphy I, § 15.5.3]({{fonte:murphy1}})). L’articolo del 2017 sostituisce le cifre, che saltano da zero a uno, con funzioni che oscillano in modo regolare, più rapide nelle prime coordinate e più lente nelle ultime. Con $D$ pari, a ogni coppia di coordinate, numerata da $k = 0$ a $D/2 - 1$, corrisponde una frequenza:

$$p_{i,2k} &= \sin \omega_k i \\
p_{i,2k+1} &= \cos \omega_k i \\
\omega_k &= 10000^{-2k/D}$$ {#seni}

La scelta è motivata dalle formule di addizione, per le quali lo spostamento di $m$ posti è una rotazione:

$$\pmatrix{\sin \omega(i + m) \\ \cos \omega(i + m)} = \pmatrix{\cos \omega m & \sin \omega m \\ -\sin \omega m & \cos \omega m} \pmatrix{\sin \omega i \\ \cos \omega i}.$$ {#rotazione}

La matrice della (@rotazione) dipende da $m$ ed è indipendente da $i$, sicché le applicazioni lineari $W_Q$ e $W_K$ possono rappresentare la relazione «$m$ posti prima» nello stesso modo in ogni punto della frase. Gli autori riferiscono che i vettori (@seni) e quelli appresi insieme agli altri pesi danno risultati quasi identici. Il modello di questo libro adotta la seconda soluzione, con una tabella di sedici posti; la rotazione ritorna, applicata direttamente a query e chiavi, nel [capitolo sulla scala](../scala/#posizione).

Con l’aggiunta delle posizioni cade il vincolo del [@equivarianza]. Per sequenze di lunghezza fissata [Yun e altri (2020)]({{fonte:arxiv1912_10077}}) hanno dimostrato che i Transformer senza maschera possono approssimare su un compatto ogni funzione continua fra sequenze, nel senso della norma $L^p$ con $1 \le p < \infty$. Senza le posizioni il risultato vale per le funzioni equivarianti per permutazioni. Il teorema garantisce che esistano pesi adatti e lascia aperta la questione di quanti esempi occorrano per trovarli.

# teste

### Più distribuzioni per la stessa riga

Se una matrice di attenzione è una misura di somiglianza fra parole, è naturale volerne più d’una, poiché due parole possono essere vicine per la grammatica e lontane per l’argomento ([Murphy I, § 15.5.2]({{fonte:murphy1}})). In una testa sola i pesi $a_{ij}$ sono comuni a tutte le coordinate del valore. Una posizione che debba raccogliere il numero del soggetto da un foglio e l’identità dell’ultima parola da un altro è costretta a dividere fra i due un’unica distribuzione, e riceve i due contenuti attenuati e sommati nel medesimo spazio. Con più teste a ogni ricerca corrisponde una distribuzione propria.

:::definizione{#def-teste} Attenzione a più teste
Si prenda $d_v = d$. Per $h = 1, \ldots, H$ sia $O^{(h)} = A^{(h)} X W_V^{(h)}$ l’uscita di una testa provvista di tabelle proprie, con $n$ righe e $d$ colonne. L’uscita dello strato è la matrice $[O^{(1)}, \ldots, O^{(H)}]\, W_O$, nella quale $W_O$ ha $Hd$ righe e $D$ colonne.
:::

Dividendo $W_O$ in $H$ blocchi di $d$ righe, indicati con $W_O^{(h)}$, il prodotto diventa una somma:

$$[O^{(1)}, \ldots, &O^{(H)}]\, W_O \\
&= \sum_{h=1}^{H} A^{(h)}\, X\, W_V^{(h)} W_O^{(h)}$$ {#somma-teste}

Le teste contribuiscono dunque separatamente, e ciascuna è descritta da due matrici di rango non superiore a $d$: $W_Q^{(h)} (W_K^{(h)})^\top$ stabilisce quali fogli leggere, $W_V^{(h)} W_O^{(h)}$ che cosa trasferirne. Ponendo $d = D/H$, come è consuetudine, il numero dei parametri è $3HDd + HdD = 4D^2$ per qualunque numero di teste. Aumentarle lascia invariato il conto, che per $D = 32$ è di 4.096 pesi, e abbassa il limite sul rango di ognuna.

### Peso e contributo

Il contributo della parola $j$ alla posizione $i$ attraverso la testa $h$ è il vettore $a_{ij}^{(h)} \mathbf{x}_j W_V^{(h)} W_O^{(h)}$. Il peso ne è soltanto un fattore, e una parola molto letta può contribuire poco se il suo valore è quasi nullo nelle direzioni di cui si servono gli strati successivi. Il 96% assegnato da «vicino» a «cane» stabilisce che cosa la testa legga; per misurare l’effetto dell’intera testa sulla previsione si toglie dalla (@somma-teste) il suo addendo e si ripete la misura.

Sia $P$ la distribuzione dei testi, $Q$ quella del modello intero e $Q_h$ quella del modello privo della testa $h$. Aggiungendo e togliendo $\log_2 P$ nella variazione media del costo si ottiene

$$\Delta L &= \sum_w P(w) \log_2 \frac{Q(w)}{Q_h(w)} \\
&= \KL(P \,\|\, Q_h) - \KL(P \,\|\, Q)$$ {#spegnimento}

La differenza di due quantità non negative può avere qualunque segno. Se la soppressione avvicina il modello alla distribuzione dei testi il costo diminuisce. Nel laboratorio si spengono insieme le due teste che portano lo stesso numero, una per blocco. Il costo di prova diminuisce quando si spengono le seconde. Che molte teste si possano togliere da un modello addestrato con poca perdita è un fatto osservato anche nei modelli grandi ([Murphy II, § 16.2.7]({{fonte:murphy2}})). La (@spegnimento) richiede una media su tutti i testi, mentre la misura ne impiega quattro, e una variazione di 0,041 bit è troppo piccola perché si possa escludere un effetto del campione. Va inoltre considerato che il resto della rete è stato addestrato in presenza della testa soppressa, e che la prova nulla dice di un modello che ne fosse stato privo fin dall’inizio.

:::esempio{#differenza-bit} La differenza in bit
Se la parola osservata aveva probabilità 0,80 con la macchina intera e 0,25 dopo l’intervento, il suo costo sale da 0,322 a 2 bit. La differenza, 1,678 bit, riguarda quella parola e quel modello. La media su molte frasi nuove può essere molto diversa, e anche di segno opposto.
:::

# blocco

### La contrazione prodotta dalle medie

L’attenzione sostituisce ogni vettore con una media, e una media attenua le differenze. La proposizione seguente misura di quanto.

:::proposizione{#contrazione} Contrazione delle differenze
Sia $A$ una matrice di ordine $n$ con elementi $a_{ij} \ge \varepsilon > 0$ e con la somma di ogni riga uguale a uno. Per ogni vettore colonna $\mathbf{z}$, detta $\osc(\mathbf{z})$ la differenza fra la sua coordinata maggiore e la minore, si ha

$$\osc(A\mathbf{z}) \le (1 - n\varepsilon) \osc(\mathbf{z}).$$ {#oscillazione}
:::

:::dimostrazione
La coordinata $i$ di $A\mathbf{z}$ si scrive

$$\sum_j a_{ij} z_j = \varepsilon \sum_j z_j + \sum_j (a_{ij} - \varepsilon)\, z_j.$$

Il primo addendo è comune a tutte le righe. Nel secondo i coefficienti sono non negativi e hanno somma $1 - n\varepsilon$, perciò il suo valore è compreso fra $1 - n\varepsilon$ volte la coordinata minore di $\mathbf{z}$ e $1 - n\varepsilon$ volte la maggiore. La differenza fra due medie è dunque al più $1 - n\varepsilon$ volte la differenza fra la maggiore e la minore coordinata di $\mathbf{z}$.
:::

Applicando la (@oscillazione) a $L$ medie successive l’oscillazione finale non supera quella iniziale moltiplicata per $(1 - n\varepsilon)^L$. Con quattro posizioni e pesi non inferiori a 0,05 il fattore è 0,8, e dopo ventiquattro strati le differenze sono scese sotto lo 0,5% del valore iniziale. Tutte le posizioni tendono allo stesso vettore e le parole diventano indistinguibili. Per le reti formate di sola attenzione, comprese le tabelle apprese, [Dong, Cordonnier e Loukas (2021)]({{fonte:arxiv2103_03404}}) hanno dimostrato, sotto opportune ipotesi sui pesi, una convergenza ancora più rapida, doppiamente esponenziale nella profondità. La connessione residua e la rete interna possono contrastarla. La teoria dell’informazione conosce questo effetto da tempo: per un canale qualsiasi il coefficiente di contrazione della distanza in variazione è la massima distanza fra due righe della sua matrice ([Polyanskiy e Wu, teorema 33.4]({{fonte:polyanskiyWu}})), e la [@contrazione] ne dà una stima elementare. L’ipotesi $\varepsilon > 0$ esclude la maschera causale, che assegna peso zero alle parole future.

### La somma con l’ingresso

La connessione residua, introdotta nel 2015 da [He e altri]({{fonte:res}}) per le reti che riconoscono immagini, fa calcolare a ogni ramo la variazione del proprio ingresso:

$$X_{l+1} = X_l + F_l(X_l).$$ {#residua}

Indicando con $J_l$ la matrice delle derivate di $F_l$ e con $I$ l’identità, la regola della catena dà

$$\frac{\partial X_L}{\partial X_0} = (I + J_{L-1}) \cdots (I + J_1)(I + J_0).$$ {#cammini}

Sviluppando il prodotto si hanno $2^L$ addendi, uno per ogni insieme di rami attraversati, e uno di essi è l’identità. La derivata della perdita ha dunque una via diretta fino al primo strato, anche quando tutte le matrici $J_l$ sono piccole ([Murphy I, § 13.4.4]({{fonte:murphy1}})). In una sola dimensione, con $J_l = 0{,}1$ e ventiquattro rami, il prodotto (@cammini) vale circa 9,85, mentre senza la somma si avrebbe $10^{-24}$. Con $J_l = -0{,}1$ si scende invece a $0{,}9^{24} \approx 0{,}080$. Gli altri addendi possono dunque rinforzare la via diretta o compensarla.

### La normalizzazione

:::definizione{#def-layernorm} LayerNorm
Sia $\mathbf{x}$ un vettore di $D$ coordinate, e siano $\mu$ e $\sigma$ la media e lo scarto tipico delle sue coordinate. Per $\sigma > 0$ si pone

$$\LN(\mathbf{x}) = \mathbf{g} \odot \frac{\mathbf{x} - \mu}{\sigma} + \mathbf{b},$$ {#layernorm}

dove il segno $\odot$ indica il prodotto coordinata per coordinata e i vettori $\mathbf{g}$ e $\mathbf{b}$ sono parametri. Nel modello di questo libro le coordinate di $\mathbf{g}$ valgono uno e quelle di $\mathbf{b}$ zero.
:::

Per ogni $\alpha > 0$ e ogni $\beta$ si ha $\LN(\alpha\mathbf{x} + \beta) = \LN(\mathbf{x})$, perché la media diventa $\alpha\mu + \beta$ e lo scarto tipico $\alpha\sigma$. Con i valori di $\mathbf{g}$ e $\mathbf{b}$ appena indicati la media delle coordinate è zero e la loro varianza è uno. È una proprietà del singolo vettore, diversa dalle ipotesi probabilistiche della [@radice-varianza]. Per evitare la divisione per zero il calcolatore usa al denominatore $\sqrt{\sigma^2 + 10^{-5}}$. La varianza diventa $\sigma^2/(\sigma^2 + 10^{-5})$ e l’invarianza al cambiamento di scala è soltanto approssimata. Le grandezze $\mu$ e $\sigma$ si calcolano sulle coordinate di una sola posizione, e la (@layernorm) rispetta di conseguenza le condizioni del [@protezione-vale-tutti]. Nel blocco qui descritto la normalizzazione precede ciascuna operazione ed è interna al ramo, in modo che il cammino diretto della (@cammini) ne resti libero. L’articolo del 2017 la collocava dopo la somma (@residua) ([Murphy I, §§ 14.2.4.2 e 15.5.4]({{fonte:murphy1}})).

### La rete interna

Fissati i pesi, l’uscita dell’attenzione è una funzione lineare dei valori. La trasformazione non lineare dei contenuti è affidata a una rete applicata a ciascuna posizione, che nel nostro modello è priva di termini costanti:

$$\text{FFN}(\mathbf{x}) &= \GELU(\mathbf{x} W_1)\, W_2 \\
\GELU(t) &= t\, \Phi(t)$$ {#ffn}

La funzione $\Phi$ è la probabilità che una variabile di Gauss, di media nulla e varianza uno, sia minore di $t$. Per valori molto positivi $\Phi$ è prossima a uno e la GELU lascia passare il numero, per valori molto negativi dà un risultato prossimo a zero, e nel mezzo raccorda i due comportamenti; si ha $\GELU(1) \approx 0{,}841$ e $\GELU(-1) \approx -0{,}159$. Nel calcolo del piccolo modello si usa un’approssimazione della GELU mediante la tangente iperbolica. Le due matrici della (@ffn) hanno $32 \cdot 64$ elementi ciascuna. Sommandole ai 4.096 pesi delle quattro tabelle dell’attenzione si trovano gli 8.192 parametri di un blocco, divisi in parti uguali fra la lettura degli altri fogli e l’elaborazione del proprio.

# famiglie

### Due modi di scomporre una frase

Un modello causale fornisce i fattori della (@catena-testo), e il loro prodotto è una distribuzione di probabilità sulle frasi di lunghezza $n$. Con esso si può calcolare il costo di un testo oppure generarne uno, estraendo una parola alla volta. Un modello che completa le parole cancellate è addestrato con un’altra perdita. Se $M$ è l’insieme delle posizioni nascoste e $w_{\setminus M}$ il testo rimasto, essa è

$$\ell = -\frac{1}{|M|} \sum_{i \in M} \log_2 Q(w_i ∣ w_{\setminus M}).$$ {#mascherato}

La (@mascherato) misura la perdita logaritmica media sulle posizioni nascoste ([Murphy I, § 15.7.1.3]({{fonte:murphy1}})). Se si cancella una sola parola, il modello vede tutto il passato e anche il seguito. Per la [disuguaglianza sull’entropia condizionata](../informazione/#informazione-mutua-capacita), il costo medio ottimo per quella parola non supera allora quello ottenuto dal solo passato. Con più cancellazioni il confronto cambia. Si scriva due volte la stessa cifra estratta a sorte con una moneta equa. Chi vede la prima conosce la seconda. Chi trova entrambe coperte spende un bit per prevedere la seconda. Resta da stabilire se le condizionate apprese siano compatibili con una distribuzione sulle frasi intere.

:::proposizione{#compatibilita} Condizionate incompatibili
Esistono distribuzioni condizionate $Q(a ∣ b)$ e $Q(b ∣ a)$, tutte positive, che non provengono da alcuna distribuzione congiunta.
:::

:::dimostrazione
Siano $a$ e $b$ due variabili con valori zero e uno. Se esistesse una distribuzione congiunta $P$, il rapporto

$$\rho = \frac{P(1,1)\,P(0,0)}{P(0,1)\,P(1,0)}$$

si potrebbe calcolare da ciascuna delle due famiglie, perché le probabilità marginali compaiono sia al numeratore sia al denominatore e si semplificano. Si scelga $Q(a = 1 ∣ b = 1) = 0{,}8$ e $Q(a = 1 ∣ b = 0) = 0{,}2$, da cui $\rho = 16$. Si scelga poi $Q(b = 1 ∣ a = 1) = 0{,}6$ e $Q(b = 1 ∣ a = 0) = 0{,}4$, da cui $\rho = 2{,}25$. I due valori dovrebbero coincidere, e la distribuzione $P$ non esiste.
:::

La sola perdita (@mascherato) non impone alla rete di apprendere condizionate compatibili. La rete è adatta a restaurare una parola o a fornire vettori per un’analisi successiva, compiti nei quali l’intero testo è disponibile, mentre per assegnare una probabilità a una frase o per continuarla si ricorre al modello causale.

### La lettura incrociata

La terza famiglia, alla quale appartiene il T5, tiene separate la richiesta, di $m$ parole, e la risposta, di $n$, e tratta ogni compito come la trasformazione di un testo in un altro ([Murphy I, § 15.7.2.3]({{fonte:murphy1}})). Se $X$ e $Y$ sono le matrici che le rappresentano, la risposta consulta la richiesta con query proprie e con le chiavi e i valori dell’altra:

$$O = \softmax\left(\frac{Y W_Q (X W_K)^\top}{\sqrt{d}}\right) X W_V.$$ {#incrociata}

La matrice dei pesi ha $n$ righe e $m$ colonne e non richiede maschera, poiché la richiesta è nota per intero prima che la risposta cominci. Il numero delle letture è $m^2$ nella richiesta, $n(n+1)/2$ nella risposta e $nm$ nella (@incrociata). Un modello causale che riceva le due parti di seguito, come una sola sequenza, ne esegue $(m+n)(m+n+1)/2$. Sottraendo si trova una differenza di

$$m^2 + \frac{n(n+1)}{2} + nm &- \frac{(m+n)(m+n+1)}{2} \\
&= \frac{m(m-1)}{2},$$

cioè esattamente il numero delle letture con cui le parole della richiesta consultano quelle che le seguono. Per quattro parole di richiesta e quattro di risposta i conti danno 42 e 36, con una differenza di 6. Un modello causale può dunque trattare una richiesta come l’inizio di un testo da continuare, e rinuncia soltanto a rileggerne le prime parole alla luce delle ultime; di questa possibilità si servono i capitoli che seguono.
