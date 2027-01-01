# lettura

### Un vocabolario che non si chiude

Il modello più povero di una lingua estrae ogni parola da un’urna, indipendentemente dalle altre. Anche per esso occorre sapere come siano distribuite le probabilità, e George Zipf osservò che, ordinando le voci dalla più alla meno frequente, la probabilità di quella di rango $r$ è circa inversamente proporzionale a $r$. Benoît Mandelbrot propose una formula con due parametri in più,

$$p_r = \frac{\kappa}{(r + v)^{\alpha}},$$ {#zipf}

che [MacKay (§ 18.2)]({{fonte:mackay}}) adatta alle parole di *Emma* di Jane Austen con $\kappa = 0{,}56$, $v = 8{,}0$ e $\alpha = 1{,}26$. La (@zipf) descrive bene molti testi e altri meno; il manuale di MacKay, scritto in un miscuglio di inglese e di simboli, vi si adatta male.

Una distribuzione di questo genere ha un numero enorme di voci rare, e il vocabolario di una raccolta continua perciò a crescere con la sua ampiezza. La velocità della crescita ha un significato probabilistico preciso.

:::proposizione{#crescita-vocabolario} Crescita del vocabolario
Si estraggano $N$ parole in modo indipendente dalla distribuzione $p$, e sia $D_N$ il numero delle voci diverse che compaiono. Allora

$$\mathbb{E}[D_{N+1}] - \mathbb{E}[D_N] = \sum_r p_r (1 - p_r)^N,$$ {#prossima-nuova}

e il secondo membro è la probabilità che la parola successiva sia una voce mai vista.
:::

:::dimostrazione
La voce $r$ manca da $N$ estrazioni con probabilità $(1 - p_r)^N$, e quindi $\mathbb{E}[D_N] = \sum_r (1 - (1 - p_r)^N)$. Sottraendo l’espressione con $N$ da quella con $N + 1$ si trova $\sum_r (1 - p_r)^N (1 - (1 - p_r))$, cioè la (@prossima-nuova). Ogni addendo è la probabilità che la voce $r$ sia estratta per la prima volta nella posizione $N + 1$.
:::

Gli addendi della (@prossima-nuova) diminuiscono al crescere di $N$, e il vocabolario cresce sempre più lentamente. La somma è però positiva per ogni $N$ finché restano voci non viste, e chi assegna loro probabilità nulla è certo di essere smentito, prima o poi, con un costo infinito. La difficoltà consiste nello stimare quella somma senza conoscere le $p_r$.

# laboratorio

### I modelli a n-grammi

:::definizione{#def-ngrammi} Modello a n-grammi
Un modello a $n$-grammi suppone che la probabilità di una parola dipenda soltanto dalle $n - 1$ che la precedono,

$$P(w_1, \ldots, w_T) = \prod_{t=1}^{T} P(w_t ∣ w_{t-n+1}, \ldots, w_{t-1}),$$ {#ngrammi-prodotto}

dove le posizioni anteriori alla prima si riempiono con un segno di inizio.
:::

È una [catena di Markov](../compressione/#memoria) con memoria di $n - 1$ parole. Se $N(c, w)$ conta quante volte la parola $w$ segue il contesto $c$ e $N(c)$ quante volte il contesto è seguito da una parola, il logaritmo della probabilità del registro è $\sum_{c,w} N(c,w) \ln P(w ∣ c)$. Per ciascun contesto la somma è massima, in virtù della [disuguaglianza di Gibbs](../informazione/#disuguaglianza-gibbs-limite), quando

$$\hat{P}(w ∣ c) = \frac{N(c, w)}{N(c)}.$$ {#frequenze}

La stima di massima verosimiglianza coincide dunque con la frequenza osservata.

Allungando il contesto il minimo costo sul registro non può aumentare. Si possono sempre copiare le vecchie previsioni in tutte le righe che hanno lo stesso finale. Nei quattro dispacci, contando anche l’inizio della frase, il costo medio per parola è di 3,122 bit senza contesto, 0,600 con una parola, 0,600 con due e 0,400 con tre. Quanto si debba al solo soggetto lo dice l’informazione mutua fra soggetto $S$ e verbo $Y$. Nelle quattro righe, estratte con uguale probabilità, $H(Y) = 2$ e $H(Y ∣ S) = 1$, e il risparmio medio è di un bit. Una singola parola di contesto può anche rendere più sorprendente quella che segue; il risparmio medio, calcolato con le probabilità vere, non è mai negativo. Il prezzo del guadagno è il numero dei contesti. Esclusi i contesti che contengono il segno d’inizio, con un vocabolario di $V$ voci essi sono $V^{n-1}$, e per ognuno si devono stimare $V - 1$ probabilità libere. Dieci voci e due parole di contesto comportano già 900 numeri, da ricavare in questo caso da venti parole. Quasi tutte le righe della tabella restano vuote, e la (@frequenze) non è nemmeno definita quando $N(c) = 0$.

:::esempio{#parola-vale-bit} Una parola che vale un bit
<div class="sheet"><table><thead><tr><th scope="col">Parole visibili</th><th scope="col">Probabilità</th><th scope="col">Bit</th></tr></thead><tbody><tr><th scope="row">Nessuna</th><td>1/20</td><td>4,322</td></tr><tr><th scope="row">vicino</th><td>1/4</td><td>2</td></tr><tr><th scope="row">del vicino</th><td>1/4</td><td>2</td></tr><tr><th scope="row">cane del vicino</th><td>1/2</td><td>1</td></tr></tbody></table></div>

La terza parola fa risparmiare un bit. Il secondo bit resta da pagare. Sapere che si parla di un cane solo non dice se dorma.
:::

# riserva

### La regola di Turing come teorema

Su un registro fissato basta contare le voci uniche per sapere quante parole, tolte una alla volta, risulterebbero nuove. Per passare da questo conto alla probabilità di una novità in ultima posizione occorre un’ipotesi sull’ordine.

:::teorema{#good-turing} Massa delle voci viste r volte
Le parole $w_1, \ldots, w_N$ siano estratte in modo che ogni loro riordinamento abbia la stessa probabilità. Sia $n_r$ il numero delle voci che compaiono esattamente $r$ volte fra le $N$ parole. La probabilità che l’ultima parola appartenga a una voce comparsa esattamente $r$ volte fra le prime $N - 1$ è

$$\frac{(r + 1)\, \mathbb{E}[n_{r+1}]}{N}.$$ {#massa-r}
:::

:::dimostrazione
La parola di posto $i$ si dica di tipo $r$ se la sua voce compare esattamente $r$ volte nelle altre $N - 1$ posizioni, cioè $r + 1$ volte in tutto. Le parole di tipo $r$ sono $(r + 1)\, n_{r+1}$, perché ogni voce che compare $r + 1$ volte occupa altrettante posizioni. Per ipotesi tutte le posizioni hanno la stessa probabilità di essere di tipo $r$, e questa è quindi la media di $(r + 1)\, n_{r+1}$ divisa per $N$. In particolare lo è per l’ultima.
:::

Per $r = 0$ la (@massa-r) dà la regola di Turing. La probabilità, prima di vedere il registro, di una voce nuova dopo $N - 1$ parole è il numero atteso delle voci che compaiono una volta sola nelle $N$ parole, diviso per $N$. In pratica si sostituisce al numero atteso il conteggio fatto sul registro e si trascura la differenza fra $N - 1$ e $N$.

Il teorema richiede che, permutando le parole, la probabilità della sequenza rimanga la stessa. Questa proprietà si chiama scambiabilità. Estrazioni indipendenti dalla medesima urna, con reinserimento, la garantiscono. La si ha però anche pescando senza reinserimento, quando le estrazioni dipendono l’una dall’altra. Nel libro l’ordine conta. A parole mescolate la previsione del 9,7% trova conferma. Letto di seguito ai primi sei capitoli, quello sulla lampada cambia argomento e porta l’8,5% di parole nuove contro il 6,8% previsto.

Dividendo la massa (@massa-r) fra le $n_r$ voci viste $r$ volte si ottiene la probabilità da attribuire a ciascuna, che equivale a sostituire il conteggio $r$ con un conteggio corretto. La sostituzione dei valori attesi con quelli osservati è qui assai meno sicura, poiché per $r$ grande gli $n_r$ sono piccoli e irregolari.

:::esempio{#voci-viste-poche} Le voci viste poche volte
Il conteggio corretto è $r^{*} = (r + 1)\, n_{r+1}/n_r$. Nei sette capitoli dai quali è tratta la prova si ha

<div class="sheet"><table><thead><tr><th scope="col">Volte</th><th scope="col">Voci</th><th scope="col">Conteggio corretto</th></tr></thead><tbody><tr><th scope="row">1</th><td>2.132</td><td>0,66</td></tr><tr><th scope="row">2</th><td>703</td><td>1,50</td></tr><tr><th scope="row">3</th><td>352</td><td>2,57</td></tr><tr><th scope="row">4</th><td>226</td><td>3,65</td></tr></tbody></table></div>

Nella tavola ogni voce rara cede una parte del proprio conteggio, ed è così che si costituisce la riserva. Nei quattro dispacci la formula fallisce. Le voci viste una volta e quelle viste due volte sono quattro e quattro, e il conteggio corretto delle prime salirebbe a 2. Good raccomandava di regolarizzare la successione dei conteggi prima di servirsene ([§ 3]({{fonte:good1953}})).
:::

# ignoto

### La distribuzione di Dirichlet

L’aggiunta di una quantità fissa a ogni conteggio, che il contabile introdusse come espediente, è la risposta esatta a un problema bayesiano. Le probabilità $\theta_1, \ldots, \theta_V$ dei seguiti di un contesto sono ignote. Si può descrivere ciò che se ne sa in partenza con una densità proporzionale a $\prod_w \theta_w^{\alpha_w - 1}$, detta di Dirichlet, i cui parametri $\alpha_w > 0$ si interpretano come conteggi immaginari anteriori ai dati.

:::proposizione{#dirichlet} Previsione con conteggi immaginari
Supponiamo che, fissate le probabilità $\theta_v$, i seguiti siano estrazioni indipendenti con queste probabilità. Se la densità iniziale è di Dirichlet con parametri $\alpha_1, \ldots, \alpha_V$ e si osservano i conteggi $N_1, \ldots, N_V$, la probabilità che la parola successiva sia $w$ è

$$P(w ∣ \text{dati}) = \frac{N_w + \alpha_w}{N + A}, \quad N = \sum_v N_v, \quad A = \sum_v \alpha_v.$$ {#previsione-dirichlet}
:::

:::dimostrazione
La verosimiglianza dei conteggi è proporzionale a $\prod_v \theta_v^{N_v}$, e per la regola di Bayes la densità finale è ancora di Dirichlet, con parametri $N_v + \alpha_v$. La previsione è la media di $\theta_w$ rispetto a questa densità. L’integrale di $\prod_v \theta_v^{a_v - 1}$ sulle distribuzioni di probabilità vale $\prod_v \Gamma(a_v) / \Gamma(\sum_v a_v)$. La media di $\theta_w$ è il rapporto fra l’integrale con $a_w$ aumentato di uno e quello originale, e poiché $\Gamma(a + 1) = a\, \Gamma(a)$ esso vale $a_w / \sum_v a_v$. Con $a_v = N_v + \alpha_v$ si ha la tesi.
:::

Con parametri tutti uguali ad $\alpha$ si ritrova la formula del laboratorio, e con due sole voci e $\alpha = 1$ la [regola di Laplace](../inferenza/#limiti). Per $N = \sum_v N_v > 0$, ponendo $\alpha_w = A\, m_w$, con $A > 0$ e $m$ una distribuzione di partenza strettamente positiva, la (@previsione-dirichlet) si riscrive come una miscela,

$$P(w ∣ \text{dati}) = (1 - \lambda)\, \frac{N_w}{N} + \lambda\, m_w, \quad \lambda = \frac{A}{N + A}.$$ {#miscela-dirichlet}

La previsione combina la frequenza osservata con quella supposta, e il peso della seconda diminuisce da sé quando i dati aumentano ([Murphy I, § 4.6.3]({{fonte:murphy1}}); [Murphy II, § 3.7.3]({{fonte:murphy2}})).

### Quale distribuzione di partenza

Distribuire i conteggi immaginari in parti uguali equivale a ritenere tutte le voci ugualmente plausibili dopo qualunque contesto. Un’altra scelta per $m$ è la frequenza delle voci nell’intero registro. Con $\lambda = 1/5$ fissato in anticipo, dopo «del vicino» la parola «abbaia» riceve $0{,}8 \cdot 1/4 + 0{,}2 \cdot 1/20 = 0{,}21$ e costa 2,252 bit; dopo «del» la parola «vicino» riceve $0{,}8 \cdot 1 + 0{,}2 \cdot 1/5 = 0{,}84$ e costa 0,252 bit. Le voci note si sostengono così a vicenda da un contesto all’altro. La versione bayesiana (@miscela-dirichlet) ha in più il pregio di rendere $\lambda$ dipendente dal contesto, minore dove si è osservato molto.

Un’altra regola assegna a ciascuna voce un peso proporzionale al numero dei contesti diversi in cui è comparsa, senza contare più volte uno stesso contesto ([Murphy II, § 3.7.3]({{fonte:murphy2}})). Una parola frequentissima e legata a un solo compagno, come può esserlo la seconda metà di un nome composto, è un cattivo candidato in ogni altro luogo. Se $m$ si ricava dai soli conteggi del registro, le voci assenti hanno $m_w = 0$. La miscela così costruita esce dall’ipotesi di parametri positivi della Dirichlet. Per quelle voci si può tenere una riserva a parte, stimata con la regola di Turing.

# token

### Quando conviene una fusione

Con un modello uniforme su $V$ voci, il costo ideale di un testo di $n$ unità è $n \log_2 V$ bit. Per scrivere invece ogni unità con una parola binaria di lunghezza fissa occorre arrotondare per eccesso il costo per unità. Qui confronteremo i costi ideali. Fondere una coppia frequente riduce $n$ e aumenta $V$ di uno.

:::proposizione{#guadagno-fusione} Guadagno di una fusione
Se la coppia scelta si può sostituire in $f$ punti senza sovrapposizioni, la fusione accorcia il testo quando

$$\frac{f}{n} > 1 - \frac{\log_2 V}{\log_2 (V + 1)}.$$ {#criterio-fusione}
:::

:::dimostrazione
Dopo la fusione le unità sono $n - f$ e il lessico ha $V + 1$ voci. La condizione $(n - f) \log_2 (V + 1) < n \log_2 V$ equivale alla (@criterio-fusione).
:::

Il secondo membro della (@criterio-fusione) è circa $1/(V \ln V)$ quando $V$ è grande. Con un lessico di mille unità basta che la coppia ricorra una volta e mezza ogni diecimila, e la scelta della coppia più frequente è a ogni passo la più vantaggiosa. In «cane cani cane» vi sono 14 segni di sei specie, compreso lo spazio, e il costo è di 36,189 cifre. Dopo la prima fusione le unità sono 11 e le specie sette, con un costo di 30,881; dopo la seconda le unità sono 8 e le specie otto, e il costo scende a 24. Il conto trascura l’elenco delle fusioni, che il ricevitore deve possedere e che in un testo tanto breve costerebbe più del risparmio.

### Una parola, più divisioni

Lo stesso testo si può comporre in più modi con i medesimi pezzi. La probabilità che un modello gli assegna è la somma su tutte le divisioni possibili, mentre il calcolo usuale considera soltanto quella prodotta dal procedimento.

:::proposizione{#divisioni} Il costo di una divisione è un limite superiore
Sia $P$ una distribuzione sulle sequenze di token e sia $x$ un testo. Per ogni divisione $s$ di $x$ si ha $-\log_2 P(x) \le -\log_2 P(s)$.
:::

:::dimostrazione
Poiché $P(x) = \sum_{s'} P(s')$, con la somma estesa alle divisioni di $x$, si ha $P(x) \ge P(s)$.
:::

Quanto si paga in più dipende dalla probabilità complessiva delle altre divisioni. Se due divisioni esauriscono le possibilità e hanno lo stesso peso, contarne una sola costa un bit in più. Per sapere se lo scarto è piccolo occorre misurare la probabilità che il modello assegna alle divisioni escluse.

# tabella

### Vettori senza somiglianza

La rappresentazione con una sola casella accesa ha una proprietà geometrica che ne costituisce anche il limite.

:::proposizione{#one-hot} Equidistanza delle voci
Due vettori one-hot distinti hanno sempre prodotto scalare zero e distanza $\sqrt{2}$. Moltiplicando un vettore one-hot per una tabella $E$ di $V$ righe si ottiene la riga corrispondente.
:::

:::dimostrazione
Due voci diverse accendono caselle diverse, e nel prodotto scalare ogni termine contiene uno zero. Il quadrato della distanza è $1 + 1 - 0 = 2$. La coordinata $k$ del prodotto con $E$ è $\sum_j x_j E_{jk}$, nella quale il solo termine non nullo è quello della voce scelta.
:::

«Cane» è quindi lontano da «cani» quanto da «abbaia», e nulla di ciò che si impara sull’uno si trasferisce all’altro ([Murphy I, § 1.5.4]({{fonte:murphy1}})). Dopo il prodotto con la tabella la distanza fra due voci diventa quella fra due righe di $E$, e può essere piccola o grande secondo i numeri che vi sono scritti. Con $d$ colonne la tabella contiene $Vd$ numeri. Un modello a bigrammi, che assegna un punteggio a ogni coppia di voci, ne richiede $V^2$; se il punteggio si calcola come prodotto fra la riga di una tabella e la colonna di un’altra bastano $2Vd$ numeri, e due contesti con righe simili ricevono previsioni simili. È il passaggio dai conteggi alle rappresentazioni, che il [prossimo capitolo](../strati/#vettori) affida all’addestramento.

:::esempio{#prodotto-esteso} Il prodotto per esteso
Si pesa ogni riga di $E$ con il numero della casella corrispondente e si somma per colonne. Se le righe sono $(1, 0)$, $(1, 1)$ e $(0, 1)$,

$$(0, 1, 0)\, E = 0 \cdot (1, 0) + 1 \cdot (1, 1) + 0 \cdot (0, 1) = (1, 1).$$

Un vettore di tre numeri, moltiplicato per una tabella di tre righe e due colonne, ne restituisce uno di due.
:::

# prova

### Quanto vale una copia

:::proposizione{#copia-registro} Effetto di una copia nel registro
Si preveda la parola $w$ dopo un contesto con conteggi $N_w$ e $N$, un lessico di $V$ voci e una quantità $\alpha > 0$ aggiunta a ciascuna. Nel documento in esame il contesto compaia una sola volta e sia seguito da $w$. Aggiungendo $k$ copie del documento al registro, il costo diminuisce di

$$\log_2 \left( \frac{N_w + k + \alpha}{N_w + \alpha} \cdot \frac{N + \alpha V}{N + k + \alpha V} \right)$$ {#guadagno-copia}

bit.
:::

:::dimostrazione
Senza copie la probabilità è $(N_w + \alpha)/(N + \alpha V)$. Con $k$ copie i due conteggi aumentano di $k$, e la differenza dei costi è il logaritmo del rapporto fra le due probabilità.
:::

Nel laboratorio si ha $N_w = 0$, $N = 3$, $V = 10$, $\alpha = 1$ e $k = 1$, e la (@guadagno-copia) dà $\log_2(13/7) \approx 0{,}893$ bit. A parità di $N$, $V$, $k$ e $\alpha$ il vantaggio è tanto maggiore quanto più rara è la parola. In questa prova cresce senza limite quando $\alpha$ tende a zero, perché senza la copia nessuno aveva letto «abbaia» dopo «del vicino». Il conto cambia se la parola era già stata vista.

# costo

### L’entropia di una lingua

Per una sorgente stazionaria su un alfabeto finito il limite

$$h = \lim_{n \to \infty} \frac{1}{n} H(w_1, \ldots, w_n)$$ {#tasso-entropia}

esiste, e si chiama tasso di entropia. Il teorema di Shannon, McMillan e Breiman afferma che per una sorgente stazionaria ed ergodica, nella quale cioè le medie lungo un solo testo convergono quasi certamente a quelle su tutti i testi, la quantità $-\frac{1}{n} \log_2 P(w_1, \ldots, w_n)$ tende ad $h$ con probabilità uno ([Polyanskiy e Wu, teorema 12.1]({{fonte:polyanskiyWu}})). Se si usa un modello fisso $Q$ a memoria finita che assegna probabilità positiva a ogni parola in ogni contesto, il limite è $h$ aumentato del tasso di divergenza fra $P$ e $Q$. È il limite a non poter scendere sotto il tasso di entropia (@tasso-entropia). Un singolo testo di lunghezza finita può costare anche meno.

### L’unità di misura

:::proposizione{#invarianza-byte} Confronto fra modelli con token diversi
Un testo $x$ di $B$ byte sia diviso in $T_1$ token da un modello e in $T_2$ da un altro, con costi totali $C_1$ e $C_2$. I due costi per token e le due perplessità possono essere in ordine opposto rispetto a $C_1$ e $C_2$; i costi per byte, $C_1/B$ e $C_2/B$, hanno sempre lo stesso ordine.
:::

:::dimostrazione
La seconda affermazione è immediata, perché il divisore è comune. Per la prima basta un esempio: con $C_1 = 12$, $T_1 = 4$, $C_2 = 10$ e $T_2 = 2$ il primo modello spende di più in tutto e di meno per token, 3 bit contro 5.
:::

La perplessità, che è $2^{C/T}$, è utile per confrontare modelli con lo stesso lessico ([Murphy I, § 6.1.5]({{fonte:murphy1}})). Quando i lessici differiscono si torna al costo dell’intero testo, l’unica quantità che un ricevitore pagherebbe.

:::esempio{#token-byte} Token e byte
<div class="sheet"><table><thead><tr><th scope="col">Misura</th><th scope="col">Unigramma</th><th scope="col">Trigramma</th></tr></thead><tbody><tr><th scope="row">Bit totali</th><td>15,721</td><td>12,129</td></tr><tr><th scope="row">Bit per token</th><td>3,144</td><td>2,426</td></tr><tr><th scope="row">Perplessità</th><td>8,84</td><td>5,37</td></tr><tr><th scope="row">Bit per byte</th><td>0,629</td><td>0,485</td></tr></tbody></table></div>

Il contabile ha aggiunto una tacca per ciascuna delle dieci voci. Qui ha fatto a meno del segno d’inizio. Per la prima parola anche il trigramma consulta l’intero registro, per la seconda si serve della prima, poi delle ultime due. Le cinque probabilità sono $3/30$, $3/12$, $3/12$, $3/12$ e $2/14$. La riga occupa 25 byte, spazi compresi. Il numero delle parole è supposto noto e il vocabolario già condiviso. Chi riceve un file compresso deve poter ricostruire anche questi.
:::
