# lettura

### Il problema di Lloyd

:::definizione{#def-quantizzatore} Quantizzatore
Un quantizzatore a $K$ livelli assegna a ogni valore $x$ uno fra $K$ numeri $c_1, \ldots, c_K$. Se $X$ è il segnale e $q(X)$ il livello scelto, la potenza del rumore è $\mathbb{E}\left[(X - q(X))^2\right]$.
:::

Le regioni in cui viene adoperato ciascun livello, e i livelli stessi, si possono scegliere liberamente. Le due condizioni di Lloyd dicono che cosa debba valere in una scelta ottima.

:::teorema{#condizioni-lloyd} Le due condizioni
Se $\mathbb{E}[X^2]$ è finito e un quantizzatore rende minima la potenza del rumore, allora

- con probabilità uno, il valore è assegnato a uno dei livelli più vicini;
- ogni livello usato è la media dei valori che gli sono assegnati, $c_k = \mathbb{E}[X ∣ q(X) = c_k]$.
:::

:::dimostrazione
Fissati i livelli, il rumore è la media di $(x - q(x))^2$, e ogni valore dà il contributo minimo quando gli si assegna il livello più vicino. Fissate le regioni, il contributo della regione $k$ è la probabilità della regione moltiplicata per la media di $(X - c)^2$ su di essa. Per ogni variabile di secondo momento finito

$$\mathbb{E}\left[(X - c)^2\right] = \Var X + (\mathbb{E}[X] - c)^2,$$ {#spostamento-media}

perché sviluppando il quadrato di $(X - \mathbb{E}[X]) + (\mathbb{E}[X] - c)$ il doppio prodotto ha media nulla. Il minimo si ha quando $c$ è la media.
:::

Se al posto di una distribuzione si hanno $n$ schede, ciascuna con probabilità $1/n$, il rumore è la somma dei quadrati degli scarti divisa per $n$, e il problema diventa quello di dividere le schede in gruppi ([Polyanskiy e Wu, § 24.1.3]({{fonte:polyanskiyWu}})). La quantizzazione e il raggruppamento sono lo stesso problema, studiato con due vocabolari.

# domanda

### Regole a soglia

:::definizione{#def-classificatore} Regola di classificazione
Data una misura $x$ e un nome $y$, una regola di classificazione è una funzione che associa a ogni misura un nome. La regola con soglia $s$ risponde con un nome quando $x \le s$, con l’altro quando $x > s$.
:::

Se le probabilità fossero note, la regola migliore sarebbe evidente.

:::proposizione{#regola-migliore} La regola con meno errori
Fra tutte le regole, quella che assegna a ogni misura il nome più probabile, dato $x$, ha la minima probabilità di errore, $1 - \mathbb{E}\left[\max_y P(y ∣ x)\right]$.
:::

:::dimostrazione
Per una misura $x$ la regola che risponde $y$ è giusta con probabilità $P(y ∣ x)$, che è massima per il nome più probabile. Si media poi su $x$.
:::

Nemmeno la regola migliore è infallibile, se due stazioni possono avere la stessa umidità. Le probabilità però non si conoscono, e si hanno otto schede. Una regola a soglia sulle otto schede ordinate può dividerle in sole sette maniere non banali, e la ricerca si riduce a confrontarle. Il confronto secondo il numero degli errori è spesso indeciso. Una misura più sensibile considera anche quanto siano sicure le risposte.

# guadagno

### L’entropia di un gruppo

:::definizione{#def-guadagno} Guadagno di informazione
Sia $Y$ il nome di una scheda presa a caso dal fascio e $R$ la risposta a una domanda. Il guadagno è $G = H(Y) - H(Y ∣ R)$, dove $H(Y ∣ R) = \sum_r P(r)\, H(Y ∣ R = r)$ e tutte le probabilità sono frequenze nel fascio.
:::

:::teorema{#guadagno-positivo} Nessuna domanda danneggia
Si ha $0 \le G \le H(Y)$. Il guadagno è nullo se e soltanto se tutti i gruppi non vuoti hanno le stesse proporzioni di nomi, e raggiunge $H(Y)$ se e soltanto se ogni gruppo non vuoto contiene un nome solo.
:::

:::dimostrazione
Il guadagno è l’[informazione mutua](../informazione/#informazione-mutua-capacita) fra $Y$ e $R$, cioè la media sui gruppi della divergenza fra le proporzioni del gruppo e quelle del fascio. La divergenza non è negativa, ed è nulla soltanto fra distribuzioni uguali. Inoltre $H(Y ∣ R) \ge 0$, con uguaglianza quando in ogni gruppo il nome è certo.
:::

:::esempio{#confronto-sei-sette} Il confronto fra sei e sette tacche
Con la soglia a sei il gruppo basso ha entropia nulla. Nell’altro le schede di Helion-9 sono una su cinque e l’entropia è 0,722 bit. Vi cadono cinque schede su otto, e $G(6) = 1 - \frac{5}{8} \cdot 0{,}722 \approx 0{,}549$. Con la soglia a sette i due gruppi hanno proporzioni speculari, tre a uno e uno a tre, e la medesima entropia di 0,811 bit, dunque $G(7) \approx 0{,}189$.
:::

L’indice di Gini, $1 - \sum_y p_y^2$, ha le stesse proprietà. Ciò che conta nella dimostrazione è che l’incertezza sia una funzione strettamente concava delle proporzioni, in modo che se le proporzioni differiscono, la media pesata delle incertezze dei gruppi sia minore dell’incertezza della media pesata. La frequenza degli errori, $1 - \max_y p_y$, è concava senza esserlo strettamente, e può restare uguale dopo una domanda utile. Per questo gli alberi si costruiscono con l’entropia o con l’indice di Gini ([Murphy I, § 18.1.2]({{fonte:murphy1}})).

# laboratorio

### Le proporzioni in una foglia

Il disegno della domanda somiglia a un albero rovesciato. La prima domanda ne è la radice, le risposte sono i rami. Dove si smette di domandare si trova una foglia, e lì si scrive la previsione.

:::proposizione{#guadagno-risparmio-bit} Il guadagno come risparmio in bit
Una foglia dichiari per ogni nome una probabilità. Il costo medio delle sue schede è minimo quando le probabilità sono le frequenze dei nomi nella foglia, ed è allora l’entropia di quelle frequenze. Il guadagno di una domanda è il risparmio medio per scheda rispetto a chi conosca soltanto le frequenze del fascio.
:::

:::dimostrazione
Se la foglia contiene i nomi con frequenze $f_y$ e dichiara $q_y$, il costo medio è $-\sum_y f_y \log_2 q_y$. Per la [disuguaglianza di Gibbs](../informazione/#disuguaglianza-gibbs-limite) non è minore di $H(f)$, con uguaglianza per $q = f$. La media dei costi minimi sulle foglie, pesata con le loro frequenze, è $H(Y ∣ R)$, il costo senza domanda è $H(Y)$, e la differenza è il guadagno.
:::

Il conto vale per le schede usate nella scelta. Una foglia che contenga soltanto Helion-9 darebbe probabilità nulla a Nereide-7, e una nuova scheda di quella stazione avrebbe costo infinito. Aggiungendo a ogni nome una frazione di conteggio $a > 0$ la foglia dichiara

$$q_y = \frac{n_y + a}{\sum_z (n_z + a)},$$

che è la regola adoperata per i [taccuini](../compressione/#memoria), e non assegna mai zero.

# ramo

### Il guadagno si somma lungo i rami

:::proposizione{#guadagno-rami} Domande successive
Se alla domanda $R_1$ ne segue una seconda $R_2$, che può dipendere dalla prima risposta, il guadagno complessivo è

$$I(Y; R_1, R_2) = I(Y; R_1) + I(Y; R_2 ∣ R_1).$$ {#guadagno-sommato}

Una domanda posta nel solo ramo $r$ contribuisce con il proprio guadagno moltiplicato per la frazione delle schede che vi giungono.
:::

:::dimostrazione
Si aggiunge e si sottrae $H(Y ∣ R_1)$ alla differenza $H(Y) - H(Y ∣ R_1, R_2)$. Il secondo termine è una media sui rami, pesata con le loro frequenze, e un ramo che non riceva altre domande contribuisce con zero.
:::

Per il primo fascio la (@guadagno-sommato) dà $0{,}549 + \frac{5}{8} \cdot 0{,}322 + \frac{2}{8} \cdot 1 \approx 1$ bit, cioè tutta l’incertezza iniziale. Scegliere ogni volta la domanda migliore al momento non conduce sempre all’albero migliore. La ricerca di quest’ultimo è difficile. Nella versione che chiede se esista un albero esatto con al più un dato numero di nodi, il problema è NP-completo ([Murphy I, § 18.1.2]({{fonte:murphy1}})).

:::esempio{#due-domande-sole} Due domande che da sole tacciono
Quattro schede hanno due misure, ciascuna bassa oppure alta. Le quattro combinazioni compaiono una volta ciascuna. Sono di Helion-9 quelle in cui le due misure concordano, di Nereide-7 le altre. Ogni misura, presa da sola, lascia in ciascun gruppo una scheda per stazione, dunque $I(Y; R_1) = I(Y; R_2) = 0$. Le due insieme valgono un bit, e nella (@guadagno-sommato) il secondo termine contiene tutto. Chi richieda un guadagno strettamente positivo per porre la prima domanda si ferma prima di cominciare. La disposizione tornerà nel capitolo sugli [strati](../strati/#xor).
:::

{{figura:coppie}}

### Il prezzo della ricerca

Il massimo di molti guadagni può essere positivo anche quando nessuna domanda riguarda il nome.

:::proposizione{#prezzo-ricerca} Molte domande provate
Se per ciascuna di $M$ domande senza rapporto con il nome la probabilità di un guadagno di almeno $g$ è al più $p$, la probabilità che la migliore raggiunga $g$ è al più $M p$.
:::

:::dimostrazione
L’evento è l’unione di $M$ eventi, e la probabilità di un’unione non supera la somma delle probabilità.
:::

:::esempio{#guadagno-dovuto-caso} Un guadagno dovuto al caso
Si rimescolino i nomi delle otto schede lasciando ferme le umidità. Le disposizioni sono settanta. Se per ognuna si sceglie la soglia migliore fra le sette possibili, il guadagno medio è di 0,325 bit, e in sedici casi su settanta si raggiunge o si supera 0,549. Una soglia fissata in anticipo a sette tacche ne darebbe in media 0,115.
:::

{{figura:caso}}

La lunghezza della descrizione offre un criterio per fermarsi. Indicare quale soglia si sia scelta fra sette costa $\log_2 7 \approx 2{,}81$ bit, e la prima domanda ne fa risparmiare $8 \cdot 0{,}549 \approx 4{,}39$. La seconda, scelta fra quattro soglie, costa due bit e ne fa risparmiare $5 \cdot 0{,}322 \approx 1{,}61$. Si ripaga la prima e non la seconda, in accordo con l’esito della prova sulle schede del porto. Il conto trascura il costo delle proporzioni nelle foglie, che renderebbe il criterio ancora più severo. I programmi in uso adottano rimedi equivalenti, un numero minimo di schede per gruppo oppure la potatura, con la quale si tolgono i rami che non diminuiscono l’errore su schede tenute da parte ([Murphy I, § 18.1.3]({{fonte:murphy1}})).

# gruppi

### La dispersione divisa in due

:::teorema{#scomposizione-dispersione} Scomposizione della dispersione
Si dividano $n$ punti in gruppi di $n_k$ elementi con medie $m_k$, e sia $m$ la media generale. Allora

$$\sum_i |x_i - m|^2 &= \sum_k \sum_{i \in k} |x_i - m_k|^2 \\ &\quad + \sum_k n_k\, |m_k - m|^2.$$ {#dentro-fuori}
:::

:::dimostrazione
Si applichi la (@spostamento-media) a ciascun gruppo, con $c = m$ e la probabilità uniforme sui suoi elementi, e si moltiplichi per $n_k$. Con più misure l’uguaglianza vale per ogni coordinata, e le coordinate si sommano.
:::

Il primo membro non dipende dalla divisione. Rendere minima la dispersione interna equivale quindi a rendere massima quella fra i centri. Per le sei temperature la dispersione totale è 70,83, e con i gruppi 1, 2, 3 e 6, 9, 10 si divide in 10,67 interna e 60,17 fra le medie 2 e 8,33.

:::esempio{#centro-tre-schede} Un centro per tre schede
Per le schede con 1, 2 e 3 gradi la (@spostamento-media) si scrive $(1 - c)^2 + (2 - c)^2 + (3 - c)^2 = 2 + 3(c - 2)^2$. Il primo addendo è la dispersione attorno alla media, il secondo la penalità per essersene allontanati, moltiplicata per il numero delle schede.
:::

Con gli scarti assoluti il centro migliore è una [mediana](../apprendimento/#quantile-perdita). Da ciascun lato di $c$ cade al più metà delle schede, anche quando più schede portano lo stesso numero. Un valore eccezionale sposta poco la mediana e influisce sulla media in proporzione alla sua distanza. Se contasse soltanto lo scarto più grande, il centro sarebbe il punto medio fra gli estremi.

# centri

### Due passi che non aumentano mai la somma

:::teorema{#procedimento-arresta} Perché il procedimento si arresta
Si assegni ogni punto al centro più vicino, conservando in caso di parità la scelta precedente se è fra quelle migliori. Negli altri casi di parità si scelga il primo centro in ordine di indice. Si sposti ogni centro nella media dei suoi punti, lasciandolo fermo se il gruppo è vuoto. La somma dei quadrati non aumenta e dopo un numero finito di passi le assegnazioni restano ferme.
:::

:::dimostrazione
Per il [@condizioni-lloyd] ciascuno dei due passi rende minima la somma tenendo fermo ciò che l’altro modifica, e perciò non può aumentarla. In caso di parità si conservi l’assegnazione precedente. Allora un passo che cambia un’assegnazione fa diminuire la somma. Le assegnazioni possibili sono in numero finito, e una già abbandonata, che aveva una somma maggiore, non può ripresentarsi.
:::

È il teorema enunciato da [Polyanskiy e Wu (teorema 24.1)]({{fonte:polyanskiyWu}}) e da [MacKay (§ 20.1)]({{fonte:mackay}}). Le regioni che ne risultano hanno una forma semplice. I punti più vicini a un centro che a un altro sono quelli da una parte di un piano, e ogni regione è l’intersezione di semispazi, dunque convessa. Gruppi di altra forma, come due anelli concentrici, non possono essere separati in questo modo, qualunque sia il numero delle ripetizioni.

:::proposizione{#scheda-volta} Una scheda alla volta
Se dopo ogni nuova scheda $x$ il centro di un gruppo passa da $c$ a

$$c' = c + \frac{1}{n} (x - c),$$ {#centro-corrente}

dove $n$ è il numero delle schede del gruppo compresa l’ultima, il centro coincide sempre con la media.
:::

:::dimostrazione
Se $c$ è la media di $n - 1$ schede, la loro somma è $(n - 1) c$, e la nuova media è $((n - 1) c + x)/n = c + (x - c)/n$.
:::

Al gruppo di media 8,33 si aggiunga una scheda da 11 gradi. Con $n = 4$ il centro passa a 9. La (@centro-corrente) è una discesa lungo il gradiente di $(x - c)^2/2$ con tasso $1/n$. Con un tasso costante il centro darebbe più peso alle schede recenti e potrebbe seguire una popolazione che cambia. La stessa regola descrive uno strato di neuroni in competizione, nel quale soltanto l’unità i cui pesi somigliano di più all’ingresso avvicina i propri pesi all’ingresso ricevuto ([Floreano e Mattiussi, § 3.7.3]({{fonte:floreano}})).

# arresto

### Fermo e migliore

Le condizioni del [@condizioni-lloyd] sono necessarie. Una disposizione che le soddisfa resiste a ogni modifica dei soli centri e a ogni modifica delle sole assegnazioni, e può essere migliorata cambiando insieme gli uni e le altre. Con una sola misura si può tuttavia trovare il minimo con certezza.

:::proposizione{#cinque-divisioni-possibili} Le divisioni possibili in una dimensione
Con una sola misura si può sempre scegliere una divisione ottima in gruppi di punti consecutivi. Le divisioni di $n$ punti distinti in $K$ gruppi consecutivi non vuoti sono $\binom{n-1}{K-1}$, e il minimo si calcola con la ricorrenza

$$S_K(j) = \min_{i < j} \left[S_{K-1}(i) + s(i + 1, j)\right],$$ {#ricorrenza-gruppi}

dove $S_K(j)$ è il minimo per i primi $j$ punti e $s(a, b)$ la dispersione interna dei punti da $a$ a $b$. Si parte da $S_1(j) = s(1,j)$ e per $2 \le K \le j$ si considerano soltanto gli indici $i \ge K-1$.
:::

:::dimostrazione
Per la prima condizione di Lloyd ogni punto va al centro più vicino, e il confine fra due centri è un punto della scala. Una divisione consecutiva si ottiene scegliendo $K - 1$ dei $n - 1$ intervalli fra punti successivi. Nella (@ricorrenza-gruppi) l’ultimo gruppo comincia dopo un certo $i$, e i precedenti devono essere divisi nel modo migliore, come nell’[algoritmo di Viterbi](../catena/#cammino).
:::

<div class="sheet"><table><thead><tr><th scope="col">Schede nel gruppo freddo</th><th scope="col">Somma dei quadrati</th></tr></thead><tbody><tr><th scope="row">1</th><td>50</td></tr><tr><th scope="row">2</th><td>30,5</td></tr><tr><th scope="row">3</th><td>10,67</td></tr><tr><th scope="row">4</th><td>14,5</td></tr><tr><th scope="row">5</th><td>42,8</td></tr></tbody></table></div>

Le divisioni sono cinque, e 10,67 è il minimo. Prendendo come centri iniziali due delle sei schede, e scegliendo a parità di distanza il centro di sinistra, nove coppie su quindici conducono al minimo e sei a 14,5. Ripetere il calcolo da più partenze, conservando il risultato migliore, riduce rapidamente il rischio. Con più misure non esiste un ordine naturale dei punti, e nel caso peggiore il problema è difficile quanto quelli NP-completi ([Polyanskiy e Wu, § 24.1.3]({{fonte:polyanskiyWu}})).

# quanti

### Cifre e fedeltà

:::proposizione{#livelli-uno-bit} Un solo bit per una campana
Per un segnale gaussiano di media nulla e varianza uno i due livelli migliori sono $\pm\sqrt{2/\pi} \approx \pm 0{,}798$, e il rumore è $1 - 2/\pi \approx 0{,}363$.
:::

:::dimostrazione
Per la densità gaussiana il quantizzatore ottimo a due livelli è unico a meno dell’ordine dei livelli e della scelta sul confine ([Polyanskiy e Wu, § 24.1.3]({{fonte:polyanskiyWu}})). Per simmetria il confine è zero. Il livello positivo è la media di $|X|$, che vale $2 \int_0^{\infty} x\, e^{-x^2/2}\, dx/\sqrt{2\pi} = \sqrt{2/\pi}$. Per la (@spostamento-media) il rumore è la varianza di $|X|$, cioè $1 - 2/\pi$.
:::

Con più livelli conviene alternare le due condizioni come fece Lloyd. Quando i livelli sono molti si può ragionare sulla loro densità.

:::teorema{#molti-livelli} Molti livelli
Per $K$ grande e una densità $p$ continua con momento assoluto finito di ordine maggiore di due, la potenza minima del rumore è circa

$$\frac{1}{12 K^2} \left(\int p(x)^{1/3}\, dx\right)^3,$$ {#panter-dite}

e la densità dei livelli è proporzionale a $p(x)^{1/3}$.
:::

:::dimostrazione
Vicino a $x$ i livelli distino $\Delta(x) = 1/(K \lambda(x))$, dove $\lambda$ è la loro densità, di integrale uno. Entro un intervallo tanto breve $p$ è quasi costante, l’errore è quasi uniforme e il suo quadrato medio è $\Delta^2/12$. Il rumore è dunque $\frac{1}{12 K^2} \int p\, \lambda^{-2}\, dx$. Per la disuguaglianza di Hölder $\int p^{1/3}\, dx = \int (p \lambda^{-2})^{1/3} \lambda^{2/3}\, dx \le \left(\int p \lambda^{-2}\, dx\right)^{1/3}$, con uguaglianza quando $\lambda$ è proporzionale a $p^{1/3}$.
:::

È un risultato di Panter e Dite ([Polyanskiy e Wu, § 24.1.4]({{fonte:polyanskiyWu}})). Raddoppiando $K$, cioè aggiungendo una cifra, il rumore della (@panter-dite) si divide per quattro, e la qualità cresce di 6,02 decibel. Per la campana la costante è $\pi \sqrt{3}/2 \approx 2{,}72$.

:::esempio{#livelli-campana} I livelli per una campana
La tabella riporta i livelli calcolati da Lloyd per un segnale gaussiano di media nulla e varianza uno, a campioni indipendenti. L’ultima colonna è il limite teorico $2^{-2R}$, il rumore al di sotto del quale nessun codice con $R$ bit per valore può scendere, nemmeno codificando insieme molti valori ([Polyanskiy e Wu, § 26.1.2]({{fonte:polyanskiyWu}})).

<div class="sheet"><table><thead><tr><th scope="col">Cifre</th><th scope="col">Livelli positivi</th><th scope="col">Rumore</th><th scope="col">Limite</th></tr></thead><tbody><tr><th scope="row">1</th><td>0,798</td><td>0,3634</td><td>0,25</td></tr><tr><th scope="row">2</th><td>0,453 e 1,510</td><td>0,1175</td><td>0,0625</td></tr><tr><th scope="row">3</th><td>0,245, 0,756, 1,344 e 2,152</td><td>0,0345</td><td>0,0156</td></tr></tbody></table></div>
:::

Sulle schede la somma dei quadrati non aumenta mai aggiungendo un centro, perché quello nuovo può essere collocato su una scheda e gli altri lasciati fermi. Essa non può dunque indicare da sola quanti centri tenere. Lo stesso accade di solito anche su schede nuove, a differenza di quanto si è visto per gli alberi, poiché centri più fitti lasciano meno spazio vuoto ([Murphy I, § 21.3.7]({{fonte:murphy1}})). Il numero si stabilisce con un prezzo per ogni cifra, dato dalla linea, oppure con un modello probabilistico dei gruppi, al quale si possa chiedere quanto siano credibili le schede.

# confronto

### Dai gruppi alle campane

:::definizione{#def-miscela} Miscela di campane
Ogni misura proviene da un gruppo $k$, scelto con probabilità $\pi_k$ e non osservato, e ha nel gruppo distribuzione gaussiana di media $\mu_k$ e varianza $\sigma^2$. La sua densità è $\sum_k \pi_k\, N(x; \mu_k, \sigma^2)$.
:::

L’appartenenza diventa una probabilità, che la regola di Bayes ricava dalla misura,

$$r_k(x) = \frac{\pi_k\, N(x; \mu_k, \sigma^2)}{\sum_j \pi_j\, N(x; \mu_j, \sigma^2)}.$$ {#responsabilita}

:::esempio{#appartenenza-misurata-bit} Un’appartenenza misurata in bit
Con centri $2$ e $25/3$, varianza $\sigma^2 = 16/9$ e gruppi ugualmente frequenti, il peso della testimonianza della scheda da 6 gradi a favore del gruppo tiepido è $\left[(6 - 2)^2 - (6 - 25/3)^2\right]/(2\sigma^2 \ln 2) \approx 4{,}28$ bit, pari a una probabilità del 95,1%. Per la scheda da 3 gradi il peso è di 11,14 bit nella direzione opposta.
:::

Per stimare i parametri si cerca il massimo del logaritmo della verosimiglianza. Per ciascuna scheda vi compare il logaritmo di una somma. Il procedimento seguente evita di massimizzarlo direttamente.

:::teorema{#em-monotono} Massimizzazione del valore atteso
Sia $P(x, z ∣ \theta)$ un modello con variabili osservate $x$ e nascoste $z$. Supponiamo che le probabilità congiunte siano positive sul medesimo supporto e che le medie seguenti siano finite. Dato $\theta$, si calcoli la distribuzione $P(z ∣ x, \theta)$ e si scelga $\theta'$ in modo da rendere massima

$$Q(\theta') = \sum_z P(z ∣ x, \theta)\, \log P(x, z ∣ \theta').$$ {#attesa-completa}

Allora $P(x ∣ \theta') \ge P(x ∣ \theta)$.
:::

:::dimostrazione
Per ogni $z$ si ha $\log P(x ∣ \theta') = \log P(x, z ∣ \theta') - \log P(z ∣ x, \theta')$. Mediando con le probabilità $P(z ∣ x, \theta)$ e sottraendo la stessa uguaglianza scritta per $\theta$ si trova

$$\log \frac{P(x ∣ \theta')}{P(x ∣ \theta)} &= Q(\theta') - Q(\theta) \\ &\quad + D(P(z ∣ x, \theta) \,\|\, P(z ∣ x, \theta')).$$

La differenza fra i valori di $Q$ non è negativa per la scelta di $\theta'$, e la divergenza non lo è mai.
:::

Il procedimento si dice EM, dalle iniziali inglesi dei due passi, valore atteso e massimizzazione ([Murphy II, § 6.5.3]({{fonte:murphy2}})). Per la miscela, a varianza e proporzioni fissate, massimizzare la (@attesa-completa) equivale a rendere minima una somma di quadrati pesati. Il secondo passo ha quindi una soluzione immediata, $\mu_k = \sum_i r_k(x_i)\, x_i / \sum_i r_k(x_i)$. Ogni centro è la media di tutte le schede, ciascuna secondo il proprio grado di appartenenza. Partendo da $2$ e $25/3$ i centri diventano 2,06 e 8,37, e il costo delle sei schede scende da 20,700 a 20,692 bit.

:::proposizione{#limite-assegnazioni} Il ritorno alle assegnazioni nette
Si tengano fisse le proporzioni positive dei gruppi e si supponga che ciascuna scheda abbia un solo centro più vicino e che ogni centro riceva almeno una scheda. Quando $\sigma^2$ tende a zero, la (@responsabilita) tende a uno per il centro più vicino e a zero per gli altri, e i due passi diventano quelli di K-means.
:::

:::dimostrazione
Il rapporto fra le appartenenze ai centri $j$ e $k$ è $(\pi_j/\pi_k) \exp\left(\left[(x - \mu_k)^2 - (x - \mu_j)^2\right]/(2\sigma^2)\right)$. Se $j$ è il più vicino l’esponente è positivo e cresce senza limite.
:::

È la relazione che [MacKay (§ 20.2)]({{fonte:mackay}}) descrive con un parametro di rigidità. K-means suppone tacitamente gruppi della stessa larghezza e trascura le loro frequenze, e può dividere male due gruppi molto diversi. Il modello probabilistico rende esplicite queste ipotesi e permette di modificarle, senza mutare la natura del risultato: un gruppo trovato in questo modo è una componente della miscela, e nulla assicura che abbia un nome fuori dal calcolo.
