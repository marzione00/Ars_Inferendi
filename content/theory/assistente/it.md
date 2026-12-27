# lettura

### Il criterio e lo scopo

L’episodio di Thompson, che [Floreano e Mattiussi (§ 1.19.3)]({{fonte:floreano}}) riportano fra gli esempi di elettronica evolutiva, appartiene a una classe di problemi comune a tutte le procedure di selezione. Chi progetta possiede uno scopo e ne misura un indizio. Finché la selezione è debole l’indizio e lo scopo procedono insieme; quando diventa intensa si sceglie soprattutto ciò che nell’indizio è estraneo allo scopo. Il fenomeno si può misurare in un caso semplice.

:::proposizione{#criterio-scopo} Quanto vale un successo misurato
Sia $u$ il merito reale di un candidato e $r = u + e$ quello misurato, dove $u$ ed $e$ sono variabili di Gauss indipendenti, di media nulla e varianze $\sigma_u^2$ e $\sigma_e^2$. Il merito reale medio dei candidati con punteggio misurato $r$ è

$$\mathbb{E}[u ∣ r] = \frac{\sigma_u^2}{\sigma_u^2 + \sigma_e^2}\; r.$$ {#merito-reale}
:::

:::dimostrazione
La densità di $u$ dato $r$ è proporzionale al prodotto della densità di $u$ e di quella di $e = r - u$, cioè all’esponenziale di $-u^2/2\sigma_u^2 - (r - u)^2/2\sigma_e^2$. L’esponente è una funzione quadratica di $u$, e la densità è quindi una campana di Gauss con la media nel punto di massimo. Annullando la derivata si ha $-u/\sigma_u^2 + (r - u)/\sigma_e^2 = 0$, da cui la tesi.
:::

È il calcolo che in [MacKay (§ 36.1)]({{fonte:mackay}}) serve a correggere la stima di un giacimento con il risultato di un sondaggio. Se i due scarti tipici sono uguali, metà del vantaggio misurato è illusorio, e la (@merito-reale) mostra che la parte illusoria cresce in proporzione al punteggio raggiunto. L’errore $e$ comprende tutto ciò che la prova premia senza volerlo: la temperatura della stanza nel caso del circuito, la probabilità delle continuazioni in quello della macchina di Mneme.

# laboratorio

### La perdita sulla sola risposta

Sia $x$ una domanda e $y$ la sua risposta. La regola della catena divide il costo del foglio intero in due parti,

$$-\log_2 Q(x, y) = -\log_2 Q(x) - \log_2 Q(y ∣ x),$$ {#costo-foglio}

e la maschera conserva soltanto la seconda. Trascurando il primo addendo della (@costo-foglio) si rinuncia a prevedere le domande, che spetteranno ai visitatori, e si rende massima la verosimiglianza delle risposte condizionata alle domande. Il costo minimo raggiungibile dipende da ciò che il modello può distinguere.

:::proposizione{#valore-domanda} Quanto vale leggere la domanda
Siano $X$ la domanda e $Y$ la risposta corretta, estratte da una distribuzione $P$. Un modello che ignori la domanda ha costo medio non inferiore a $H(Y)$, uno che la legga può raggiungere $H(Y ∣ X)$, e la differenza fra i due minimi è l’informazione mutua $I(X; Y)$.
:::

:::dimostrazione
Per la [disuguaglianza di Gibbs](../informazione/#disuguaglianza-gibbs-limite) il costo medio di una distribuzione fissa $q(y)$ è minimo quando $q$ è la distribuzione marginale di $Y$, e vale allora $H(Y)$. Applicando la stessa disuguaglianza a ciascuna domanda si ottiene $H(Y ∣ X)$. La differenza è l’[informazione mutua](../informazione/#informazione-mutua-capacita).
:::

Nel laboratorio il modello è ridotto a un solo peso, comune ai due giorni. Le risposte sono equiprobabili e determinate dalla domanda, sicché $H(Y) = 1$, $H(Y ∣ X) = 0$ e l’informazione mutua vale un bit. Nessun valore del peso può portare il costo medio dei due giorni sotto un bit, e le cinque correzioni compiute sul solo martedì lo aumentano: da 1 bit a testa si passa a 0,351 e 2,212, con una media di 1,281. È la forma più elementare della dimenticanza, per la quale un addestramento parziale peggiora il modello nei casi che non comprende.

:::esempio{#conto-due-giorni} Il conto dei due giorni
La probabilità di «9» è la sigmoide del peso $b$. Con $b = \ln 3$ vale 3/4. Il martedì costa $-\log_2 \frac{3}{4} \approx 0{,}415$ bit e il mercoledì $-\log_2 \frac{1}{4} = 2$. La media, 1,208 bit, supera quella di partenza, che era un bit.
:::

# lora

### Correzioni di rango limitato

:::definizione{#def-lora} Correzione a basso rango
Sia $W$ una tabella di $m$ righe e $n$ colonne. Una correzione di rango $r$ la sostituisce con $W + s\, B A$, dove $B$ ha $m$ righe e $r$ colonne, $A$ ha $r$ righe e $n$ colonne, e $s$ è un numero fissato. Si addestrano soltanto $A$ e $B$.
:::

I numeri da addestrare sono $r(m + n)$ in luogo di $mn$. All’inizio si pone $B = 0$, in modo che la macchina corretta coincida con quella di partenza. La restrizione è utile se la correzione che si vorrebbe apportare è ben approssimata da una matrice di rango basso, e il teorema seguente dice quale sia l’errore inevitabile.

Ogni matrice $M$ si scrive come somma $\sum_k \sigma_k \mathbf{u}_k \mathbf{v}_k^\top$, nella quale i vettori $\mathbf{u}_k$ sono ortogonali fra loro e di lunghezza uno, così come i $\mathbf{v}_k$, e i numeri $\sigma_1 \ge \sigma_2 \ge \ldots \ge 0$ si dicono valori singolari. La distanza fra due matrici si misura con la somma dei quadrati delle differenze fra gli elementi, indicata con $\|\cdot\|^2$.

:::teorema{#migliore-rango} Migliore approssimazione di rango $r$
Fra le matrici di rango non superiore a $r$ la più vicina a $M$ si ottiene conservando i primi $r$ termini della somma, e il quadrato della distanza è

$$\sum_{k > r} \sigma_k^2.$$ {#errore-rango}
:::

:::dimostrazione
Sia $N$ una matrice di rango al più $r$. Lo spazio generato dalle sue righe ha dimensione al più $r$, e si indichi con $\Pi$ la proiezione ortogonale su di esso. Poiché $N = N \Pi$, la distanza $\|M - N\|^2$ non è inferiore a quella che si trova considerando soltanto le componenti delle righe ortogonali a quello spazio, cioè $\|M(I - \Pi)\|^2 = \sum_k \sigma_k^2 (1 - c_k)$, dove $c_k = |\Pi \mathbf{v}_k|^2$. I numeri $c_k$ sono compresi fra zero e uno e la loro somma non supera $r$. L’espressione è minima quando i $c_k$ relativi ai valori singolari maggiori valgono uno e gli altri zero, e il minimo è la (@errore-rango). I primi $r$ termini della somma lo raggiungono.
:::

L’enunciato si trova in [Murphy I (§ 7.5.5)]({{fonte:murphy1}}), dove serve a comprimere un’immagine. Se la (@errore-rango) è piccola già per $r$ modesto, le due strisce rappresentano quasi per intero la correzione voluta; se i valori singolari diminuiscono lentamente, nessuna scelta di $A$ e $B$ può supplire. [Hu e altri (2021)]({{fonte:arxiv2106_09685}}) adottarono il metodo nell’ipotesi che l’adattamento a un compito sia una modifica di questo genere, e ne trovarono conferma nelle prove. Nell’esempio dell’avviso la correzione ideale ha un solo valore singolare diverso da zero, $\sqrt{2}$, e il rango uno la rappresenta senza errore.

:::esempio{#numeri-addestrano} Quanti numeri si addestrano
Con lato 1.024 e $r = 4$ le strisce contengono 8.192 numeri, contro 1.048.576 della tabella. Nell’esempio di lato due ne hanno quattro, quanti la tabella intera. Il risparmio comincia con le tabelle grandi.
:::

# preferenze

### Dalle scelte a un punteggio

I visitatori indicano quale di due risposte preferiscano, e il giudizio può variare dall’uno all’altro. Si suppone che ogni risposta $i$ abbia un punteggio $r_i$, e che la probabilità di preferirla alla risposta $j$ sia

$$P(i \succ j) = \frac{e^{r_i}}{e^{r_i} + e^{r_j}} = \sigma(r_i - r_j).$$ {#confronto-coppie}

È la medesima funzione che nel [quinto capitolo](../apprendimento/#fiducia) trasformava un punteggio nella probabilità di un colore. Dalla (@confronto-coppie) si vede che i punteggi sono determinati soltanto a meno di una costante comune. Se tre visitatori su quattro scelgono «9», la verosimiglianza è massima quando $\sigma(r_9 - r_{10}) = 3/4$, cioè per una differenza di $\ln 3$.

L’ipotesi più forte contenuta nella (@confronto-coppie) è che le preferenze derivino da un ordinamento. Se le risposte fossero tre, e i visitatori preferissero la prima alla seconda, la seconda alla terza e la terza alla prima, nessuna scelta dei punteggi potrebbe rappresentarli.

### Il premio trattenuto dalla distanza

:::teorema{#distribuzione-migliore} Distribuzione ottima
Siano $\rho$ la distribuzione di riferimento sulle risposte, tutte di probabilità positiva, $r$ i premi e $\beta > 0$. La quantità

$$J(\pi) = \sum_i \pi_i r_i - \beta\, \KL(\pi \,\|\, \rho),$$ {#obiettivo-premio}

con la divergenza in unità naturali, è massima soltanto per

$$\pi^{*}_i = \frac{\rho_i\, e^{r_i/\beta}}{Z}, \quad Z = \sum_i \rho_i\, e^{r_i/\beta},$$ {#ottimo-premio}

e il massimo vale $\beta \ln Z$.
:::

:::dimostrazione
Dalla (@ottimo-premio) si ricava $r_i = \beta \ln(\pi^{*}_i/\rho_i) + \beta \ln Z$. Sostituendo nella (@obiettivo-premio) i termini con $\ln \rho_i$ si elidono e rimane $J(\pi) = \beta \ln Z - \beta\, \KL(\pi \,\|\, \pi^{*})$. La divergenza è non negativa e si annulla soltanto per $\pi = \pi^{*}$.
:::

La dimostrazione è quella della [softmax come soluzione di un problema di massimo](../transformer/#variazionale), con la distribuzione di riferimento al posto di quella uniforme, e l’enunciato è la formula di Donsker e Varadhan ([Polyanskiy e Wu, § 4.3]({{fonte:polyanskiyWu}})) letta come regola di comportamento. Nella pratica le risposte sono troppe perché si possa calcolare $Z$, e si procede per correzioni successive, limitando a ogni passo la distanza dalla macchina precedente ([Murphy II, § 35.3.4]({{fonte:murphy2}})).

Nel caso delle due risposte equiprobabili con un vantaggio di $\ln 3$, con $\beta = 4$ la probabilità di «9» è 0,568 e la distanza dal riferimento 0,013 bit; con $\beta = 1$ si hanno 0,750 e 0,189; con $\beta = 0{,}25$ si arriva a 0,988 e 0,905, vicino al bit intero che costa la certezza.

### Quando il premio allontana dallo scopo

La (@ottimo-premio) descrive una famiglia di distribuzioni al variare dell’intensità $\eta = 1/\beta$ con cui si persegue il premio. Si può chiedere che cosa accada, lungo la famiglia, a una quantità diversa da quella premiata.

:::proposizione{#covarianza-premio} Utilità e premio
Sia $u_i$ l’utilità reale della risposta $i$. La sua media rispetto alla distribuzione ottima varia con l’intensità secondo

$$\frac{d}{d\eta}\, \mathbb{E}_{\pi^{*}}[u] = \Cov_{\pi^{*}}(u, r).$$ {#pendenza-utilita}
:::

:::dimostrazione
Con $\pi^{*}_i = \rho_i e^{\eta r_i}/Z$ la derivata del logaritmo è $d \ln \pi^{*}_i/d\eta = r_i - \mathbb{E}[r]$, giacché $d \ln Z/d\eta = \mathbb{E}[r]$. Dunque la derivata di $\sum_i \pi^{*}_i u_i$ è $\sum_i \pi^{*}_i u_i (r_i - \mathbb{E}[r])$, cioè la covarianza.
:::

Ponendo $u = r$ si trova che il premio medio cresce sempre, con pendenza uguale alla varianza. L’utilità cresce finché è correlata al premio nella distribuzione corrente, e per la (@pendenza-utilita) comincia a diminuire quando la correlazione cambia segno. Il martedì premio e verità sono d’accordo, e aumentare l’intensità migliora la risposta. La domenica la frase onesta ha utilità uno e premio inferiore, la covarianza è negativa a ogni intensità, e la probabilità di quella frase scende da 0,5 a 0,25 con $\beta = 1$ e a 0,012 con $\beta = 0{,}25$. Il medesimo comando produce i due effetti, e nessun valore di $\beta$ li separa: il rimedio deve riguardare i giudizi raccolti.

# dpo

### Eliminare il punteggio

La (@ottimo-premio) lega la distribuzione ottima ai premi, e si può leggere in senso inverso. Per due risposte $i$ e $j$ la costante $Z$ si semplifica, e si ha

$$r_i - r_j = \beta \left( \ln \frac{\pi^{*}_i}{\rho_i} - \ln \frac{\pi^{*}_j}{\rho_j} \right).$$ {#premio-implicito}

Ogni distribuzione $\pi$ con probabilità positive è quindi ottima per certi premi, individuati a meno di una costante. Invece di stimare i premi e poi cercare la distribuzione migliore si può cercare direttamente la distribuzione, giudicandola con i premi che essa sottintende.

:::proposizione{#rapporto-preferenza} Correzione diretta sulle coppie
Si sostituisca la (@premio-implicito) nella (@confronto-coppie), e si renda minimo il costo medio delle preferenze osservate,

$$\ell(\pi) = -\log_2 \sigma(\beta u), \quad u = \ln \frac{\pi_i}{\rho_i} - \ln \frac{\pi_j}{\rho_j}.$$ {#perdita-coppie}

Se le preferenze sono generate dalla (@confronto-coppie) con premi $r$, e ogni coppia è confrontata infinite volte, il minimo è raggiunto dalla distribuzione ottima (@ottimo-premio).
:::

:::dimostrazione
Per ogni coppia il costo medio è un’entropia incrociata fra la probabilità vera di preferenza, $\sigma(r_i - r_j)$, e quella attribuita dal modello, $\sigma(\beta u)$. Essa è minima quando le due coincidono, e poiché $\sigma$ è crescente ciò richiede $\beta u = r_i - r_j$ per ogni coppia. La (@premio-implicito) mostra che $\pi^{*}$ soddisfa la condizione. Un’altra distribuzione con gli stessi rapporti $\pi_i/\pi_j$ coincide con essa, perché le probabilità hanno somma uno.
:::

Nel laboratorio, con $\beta = 1$ e riferimento uniforme, la probabilità 0,75 dà $u = \ln 3$ e un costo di 0,415 bit. L’ipotesi delle infinite osservazioni è rilevante. Se in tutte le coppie raccolte la prima risposta prevale sempre, la perdita (@perdita-coppie) diminuisce senza raggiungere un minimo mentre $u$ cresce, e la macchina si allontana indefinitamente dal riferimento. Nel procedimento con il giudice lo stesso difetto si manifesta come una differenza di premi infinita. In entrambi i casi occorre fermarsi in anticipo o aggiungere un termine che limiti i premi.

# fonti

### Il valore di un documento

Un modello che consulta un archivio produce la risposta in due passaggi, scegliendo un documento $d$ e poi una risposta $y$. La probabilità complessiva è

$$p(y ∣ x) = \sum_d p(d ∣ x)\, p(y ∣ x, d),$$ {#con-recupero}

dove $x$ è la domanda. L’effetto del documento trovato si misura con la differenza di costo della risposta corretta, che per la (@con-recupero) può essere confrontata con il caso in cui il documento è ignoto.

:::proposizione{#guadagno-documento} Guadagno medio
Se la risposta $y$ è generata dal documento secondo $p(y ∣ x, d)$, il guadagno medio

$$\sum_{d, y} p(d ∣ x)\, p(y ∣ x, d) \log_2 \frac{p(y ∣ x, d)}{p(y ∣ x)}$$ {#guadagno-medio}

è l’informazione mutua fra documento e risposta, e non è mai negativo.
:::

:::dimostrazione
Per ogni $d$ la somma su $y$ è la divergenza fra $p(\cdot ∣ x, d)$ e $p(\cdot ∣ x)$, che è non negativa, e la (@guadagno-medio) ne è la media.
:::

Il guadagno di un singolo documento può invece avere segno qualsiasi. L’avviso del martedì porta la probabilità di «9» da 1/2 a 7/8 e fa risparmiare 0,807 bit, mentre quello del mercoledì la riduce a 1/8 e costa due bit in più. Se i due avvisi arrivassero con uguale frequenza la media dei guadagni sarebbe $-0{,}596$ bit, in apparente contrasto con la proposizione. L’ipotesi violata è quella sulla risposta: la domanda riguarda il martedì, e la risposta giusta è «9» qualunque avviso arrivi, mentre la macchina tratta l’avviso del mercoledì come se vi si riferisse. Un documento autentico accresce la conoscenza soltanto di chi sappia a che cosa esso si riferisce, e per questo la pertinenza va accertata separatamente dall’autenticità.

# controllo

### Quale contabilità rende conveniente tacere

Il quaderno assegna un voto a ogni risposta, e la macchina corretta in base ai voti si adegua alla regola con cui sono dati. Si supponga che una risposta giusta valga uno, una sbagliata $-c$ e l’astensione zero.

:::proposizione{#voto-astensione} Effetto della regola di voto
Chi attribuisce probabilità $p$ alla propria risposta migliore ottiene il voto medio più alto rispondendo se

$$p > \frac{c}{1 + c}$$ {#soglia-voto}

e astenendosi se $p$ è minore. Se l’errore e l’astensione ricevono lo stesso voto, rispondere conviene sempre.
:::

:::dimostrazione
Il voto medio di chi risponde è $p - c(1 - p)$, e supera zero quando vale la (@soglia-voto). Se $c = 0$ la soglia è zero, e qualunque risposta con probabilità positiva è preferibile al silenzio.
:::

Il contabile segnò come sbagliata la risposta taciuta con il documento sotto gli occhi, e in quel caso il giudizio è fondato. Applicata a tutti i casi, la stessa regola renderebbe conveniente inventare ogni volta che l’informazione manca. Per incoraggiare la soglia di tre quarti, che la prossima sezione ricava dai costi del viaggio, occorre porre $c = 3$, cioè considerare un orario falso tre volte più grave di quanto sia meritoria una risposta esatta.

I quattro giudizi separati hanno una seconda funzione. Un voto complessivo è una combinazione delle quattro colonne, e per la [@covarianza-premio] una macchina che lo persegua può migliorarlo peggiorando una di esse, se nelle risposte correnti questa varia in senso opposto alle altre. Conservare le colonne distinte permette di accorgersene.

### Un voto per le probabilità

Quando la macchina dichiara una probabilità, oltre alla risposta, il voto deve incoraggiarla a dichiarare quella che ritiene vera. Il costo $-\log_2 q(y)$ possiede questa proprietà, perché per la disuguaglianza di Gibbs il suo valore medio è minimo quando $q$ coincide con la distribuzione secondo cui la risposta si presenta. Una regola di questo tipo si dice **propria** ([Murphy I, § 5.1.6]({{fonte:murphy1}})). Il conteggio delle risposte esatte ne è privo: premia allo stesso modo chi dichiara 0,51 e chi dichiara 0,99.

# soglia

### La regola di Chow

:::teorema{#regola-chow} Quando conviene rispondere
Una risposta sbagliata costi $e > 0$, l’astensione $a$ con $0 < a < e$, una risposta esatta nulla. Se la più probabile fra le risposte ha probabilità $p$, il costo medio è minimo rispondendo quando

$$p > 1 - \frac{a}{e},$$ {#soglia-chow}

e astenendosi quando $p$ è minore.
:::

:::dimostrazione
Rispondendo con una voce di probabilità $q$ il costo medio è $e(1 - q)$, che è minimo per la voce più probabile e vale $e(1 - p)$. Esso è minore di $a$ quando vale la (@soglia-chow).
:::

Il risultato è noto come regola di Chow ([Murphy I, § 5.1.2.3]({{fonte:murphy1}})). Con $e = 4$ ore e $a = 1$ ora la soglia è tre quarti. Va notato che la regola esamina soltanto la probabilità della risposta migliore, e che la soglia dipende dal rapporto fra i due costi, sicché la stessa macchina deve comportarsi in modo diverso con interlocutori diversi.

### Il valore di un’informazione

Nel confronto si può inserire una terza possibilità, quella di cercare un documento prima di decidere.

:::definizione{#valore-informazione} Valore dell’informazione
Sia $C(\alpha, y)$ il costo della scelta $\alpha$ quando la risposta vera è $y$, e sia $D$ un’osservazione. Il valore di $D$ è la riduzione del minimo costo medio,

$$\min_{\alpha} \mathbb{E}[C(\alpha, y)] - \mathbb{E}_D\left[\min_{\alpha} \mathbb{E}[C(\alpha, y) ∣ D]\right].$$ {#valore-osservazione}
:::

Che esso non sia mai negativo è stato dimostrato a proposito della [chiusa](../inferenza/#informazione-gratuita). La (@valore-osservazione) si calcola per il caso della sala di lettura. Senza avviso la probabilità è un mezzo, e il costo minimo è un’ora, quello dell’astensione. Con un avviso che porti la probabilità della risposta migliore a 7/8 il costo scende a mezz’ora. Se la ricerca procura sempre un avviso di questa qualità il suo valore è di mezz’ora, e conviene compierla finché costa meno ([MacKay, § 36.1]({{fonte:mackay}}); [Murphy II, § 34.2.3]({{fonte:murphy2}})). Il calcolo richiede che l’osservazione possa modificare la scelta: un documento che lasciasse la probabilità sotto la soglia avrebbe valore nullo, per quanto interessante.

### Una probabilità di cui fidarsi

Entrambi i risultati presuppongono che $p$ sia la frequenza con cui la risposta si rivela esatta.

:::definizione{#def-calibrazione} Calibrazione
Un modello è calibrato se, fra i casi nei quali attribuisce probabilità $p$ alla propria risposta, la frazione di risposte esatte è $p$, per ogni valore di $p$.
:::

La si verifica raccogliendo in classi le probabilità dichiarate e confrontando in ciascuna la media dichiarata con la frequenza osservata ([Murphy II, § 14.2.2]({{fonte:murphy2}})). La mancanza di calibrazione ha un prezzo che si calcola con la (@soglia-chow). Se la macchina dichiara 0,99 dove la frequenza è un mezzo, essa supera la soglia e risponde, spendendo in media due ore in luogo di una. La correzione basata sui premi può produrre proprio questo effetto, poiché nella (@ottimo-premio) un premio alla sicurezza moltiplica la probabilità delle risposte sicure senza che nulla sia cambiato nella loro esattezza.

# delegati

### Il limite di una ricerca

L’ultimo episodio mostra una macchina che rifiuta di rispondere e indica dove cercare. Si può dimostrare che il rifiuto era giustificato, qualunque fosse la sua abilità.

:::proposizione{#fano} Quanto si sbaglia con poca informazione
Sia $X$ una variabile con $M$ valori equiprobabili, e sia $\hat{X}$ una stima ricavata da un’osservazione $Y$. La probabilità di errore $P_e = P(\hat{X} \ne X)$ soddisfa

$$P_e \ge 1 - \frac{I(X; Y) + 1}{\log_2 M}.$$ {#limite-fano}
:::

:::dimostrazione
Nella [disuguaglianza di Fano](../comunicazione/#disuguaglianza-fano) si maggiori $H_2(P_e)$ con uno e $M - 1$ con $M$. Poiché i valori sono equiprobabili $H(X ∣ Y) = \log_2 M - I(X; Y)$, e si ha $\log_2 M - I(X; Y) \le 1 + P_e \log_2 M$.
:::

Il sommario mensile riportava una sola giornata di pioggia, senza la data. L’informazione che esso contiene sul giorno è nulla, e con trenta date equiprobabili la (@limite-fano) assicura una probabilità di errore di almeno 0,796; il valore esatto è 29/30. Nessun addestramento può rimediare, perché la limitazione riguarda i dati ([Polyanskiy e Wu, § 6.3]({{fonte:polyanskiyWu}})). Per scendere a un errore nullo occorre un’osservazione che fornisca tutti i $\log_2 30 \approx 4{,}907$ bit, e le cinque cifre del nastro ne possono contenere fino a cinque. Quattro cifre distinguerebbero al più sedici date.

Il teorema offre così il criterio che nel racconto spetta alla guardiana. Prima di giudicare una risposta si confronta l’informazione che le fonti possono contenere con quella che la domanda richiede, e se la prima è insufficiente la sola risposta corretta è il rinvio a una fonte migliore.
