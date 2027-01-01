# lettura

### Il valore di un primo passo

Si può isolare il ragionamento della civetta in un caso che si calcola per intero. Il campo è diviso in $N \ge 2$ riquadri e il topo si trova in uno di essi, con uguale probabilità. Vi è tempo per due voli. Con un volo la civetta può scendere su un riquadro, oppure salire e vedere dove si trova il topo.

:::proposizione{#salire-conviene} Quando conviene salire
Scendendo due volte la civetta trova il topo con probabilità $2/N$, salendo e poi scendendo lo trova con certezza. Salire è preferibile se $N > 2$.
:::

:::dimostrazione
Due discese su riquadri distinti esaminano due dei $N$ riquadri. Dopo la salita il riquadro è noto, e basta una discesa.
:::

Il primo volo, giudicato per ciò che rende da solo, vale zero in un caso e $1/N$ nell’altro. Chi scegliesse un passo alla volta non salirebbe mai. Occorre dunque valutare insieme tutta la strada, oppure attribuire un valore anche al cambiamento che un passo produce nelle credenze. L’inferenza attiva segue la seconda via, e a questo scopo richiede che si dichiari in anticipo un modello.

:::definizione{#def-generativo} Modello generativo
Un modello generativo assegna una probabilità agli stati $s$ che non si vedono, alle osservazioni $o$ che ne dipendono e all’effetto delle azioni sugli uni e sulle altre. Chi lo possiede ne ricava, data un’osservazione, la credenza $P(s ∣ o)$, e prima di osservare la previsione $P(o)$.
:::

Due quantità governano la teoria. La prima riguarda ciò che è già stato osservato, e serve a correggere le credenze. La seconda riguarda le osservazioni future, e serve a scegliere le azioni ([Parr, Pezzulo e Friston, §§ 2.6–2.8]({{fonte:parr2022}})).

# umido

### L’energia libera variazionale

La prima quantità è stata introdotta nel [capitolo sull’inferenza](../inferenza/#energia-libera-bayes). Per una credenza $q$ sugli stati e un’osservazione $o$ essa vale, in bit,

$$F(q) = \sum_s q(s) \log_2 \frac{q(s)}{P(o, s)} = D(q \,\|\, P(s ∣ o)) - \log_2 P(o).$$ {#energia-bit}

Il secondo termine non dipende da $q$. Correggere la credenza riduce il primo, che si annulla con la regola di Bayes.

:::esempio{#due-costi-guardiana} I due costi della guardiana
La lampada si accende con probabilità $\frac{1}{2} \cdot \frac{3}{4} + \frac{1}{2} \cdot \frac{1}{4} = \frac{1}{2}$, e la sorpresa vale un bit. La credenza di Bayes è 3/4. Con $q = 1/2$ la distanza vale $\frac{1}{2} \log_2 \frac{2}{3} + \frac{1}{2} \log_2 2 \approx 0{,}208$ e la somma 1,208. Con $q = 1$ la distanza è $\log_2 \frac{4}{3} \approx 0{,}415$.
:::

:::teorema{#chiama-energia} Perché si chiama energia
Indicando con $\mathbb{E}_q$ la media secondo $q$,

$$F(q) = \mathbb{E}_q[-\log_2 P(o, s)] - H(q) = D(q \,\|\, P(s)) + \mathbb{E}_q[-\log_2 P(o ∣ s)].$$ {#due-forme}
:::

:::dimostrazione
Nella prima somma della (@energia-bit) si separi il logaritmo del quoziente, e si riconosce $-H(q)$. Per la seconda forma si scriva $P(o, s) = P(s)\, P(o ∣ s)$ e si unisca $P(s)$ a $q(s)$.
:::

La prima forma della (@due-forme) è un’energia media diminuita di un’entropia, come l’energia libera della termodinamica, la quale è minima per la [distribuzione canonica](../informazione/#distribuzione-canonica-principio). Il posto dell’energia di uno stato è preso da $-\log_2 P(o, s)$. L’analogia riguarda le equazioni, e gli autori avvertono di non cercarvi l’energia di un corpo ([Parr, Pezzulo e Friston, riquadro 3.2]({{fonte:parr2022}})).

La seconda forma separa il costo di avere cambiato idea da quello di spiegare male ciò che si vede. Con la credenza di Bayes la guardiana paga 0,189 bit per il primo e 0,811 per il secondo, in tutto uno. Se rimane a un mezzo non paga nulla per il primo, e 1,208 per il secondo. Spostarsi verso l’umido conviene finché la migliore spiegazione della lampada compensa la distanza dalla credenza iniziale.

# stufa

### Percepire e agire

:::proposizione{#percepire-agire} Credenze e azioni
Tenuta ferma l’osservazione $o$, nessuna credenza porta $F$ sotto $-\log_2 P(o)$. Un’azione che sostituisca $o$ con $o'$ cambia questo minimo di $\log_2 \left(P(o)/P(o')\right)$.
:::

:::dimostrazione
La prima affermazione è la (@energia-bit), nella quale la divergenza non è negativa. La seconda è la differenza dei due minimi.
:::

Se la guardiana prevede l’asciutto sette volte su otto, passare da «umido» ad «asciutto» vale $\log_2 7 \approx 2{,}807$ bit. Perché l’azione abbia questo effetto occorre che la previsione resti ferma mentre il mondo cambia. Una previsione che si adattasse subito alla stanza umida toglierebbe ogni motivo di accendere la stufa. Le preferenze sono, in questo linguaggio, le previsioni che non si è disposti a rivedere.

# parete

### Ciò che attraversa una parete

L’informazione mutua fra $X$ e $M$ dato $S$ è la media, sui valori di $S$, dell’informazione mutua calcolata con le probabilità condizionate. È nulla soltanto se le due grandezze sono indipendenti dato $S$.

:::teorema{#nulla-si-aggiunge} Nulla si aggiunge
Se $X$ e $M$ sono indipendenti dato $S$, allora $I(X; M) \le I(X; S)$.
:::

:::dimostrazione
Per la [regola della catena](../informazione/#regola-catena) l’informazione che $S$ e $M$ insieme danno su $X$ si può contare in due modi,

$$I(X; S) + I(X; M ∣ S) = I(X; M) + I(X; S ∣ M).$$

Il secondo termine a sinistra è nullo per ipotesi, l’ultimo a destra non è negativo.
:::

Il quaderno, scritto guardando soltanto l’igrometro, non può sapere dell’aria più dell’igrometro. Il risultato vale per qualunque elaborazione della lettura, comunque ingegnosa.

:::esempio{#due-errori-dieci} Due errori del dieci per cento
Si suppongano i due errori indipendenti fra loro e dallo stato dell’aria. Il quaderno è in disaccordo con l’aria quando uno solo dei due passaggi ha sbagliato. È il caso di un [numero dispari di inversioni](../comunicazione/#numero-dispari), con probabilità $2 \cdot 0{,}1 \cdot 0{,}9 = 0{,}18$. L’aria vale un bit. L’igrometro ne trasmette $1 - H_2(0{,}1) \approx 0{,}531$, il quaderno $1 - H_2(0{,}18) \approx 0{,}320$.
:::

### La coperta di Markov

:::definizione{#def-coperta} Coperta di Markov
In un insieme di grandezze, la coperta di $M$ è un gruppo di altre grandezze che, una volta note, rendono $M$ indipendente da tutte quelle rimanenti.
:::

:::teorema{#coperta-grafo} La coperta in un grafo
Se la distribuzione congiunta si fattorizza secondo un grafo orientato aciclico, le origini di $M$, le grandezze che dipendono direttamente da $M$ e le altre origini di queste ultime formano una coperta di $M$.
:::

:::dimostrazione
La probabilità congiunta è il prodotto delle probabilità di ciascuna grandezza date le proprie origini. Fissate tutte le altre, la probabilità di un valore di $M$ è proporzionale ai soli fattori che lo contengono. Sono quello di $M$, che riguarda le sue origini, e quelli delle grandezze che ne dipendono, nei quali compaiono anche le altre origini. Nessun’altra grandezza vi figura.
:::

Se la guardiana accende la stufa secondo quanto ha scritto nel quaderno, questo ha come origine la lettura e come conseguenza la stufa. Igrometro e stufa ne formano la coperta. Noti l’una e l’altra, il quaderno non dice più nulla sull’aria di oggi, né su quella di domani che la stufa avrà modificato.

Il teorema parte da un grafo già tracciato. Aggiungendo una grandezza prima trascurata, come una finestra dalla quale la guardiana vede piovere, la coperta cambia. L’inferenza attiva propone di riconoscere in essa il confine di un organismo ([Parr, Pezzulo e Friston, § 3.2]({{fonte:parr2022}})). Il passaggio dal modello alla cosa richiede ragioni che il teorema non contiene.

# omeostasi

### Il regime di una stanza

:::proposizione{#notte-sette-mattina} Da una notte su sette a una mattina su otto
Una stanza asciutta diventi umida, da una mattina alla seguente, con probabilità $g$, e una umida torni asciutta con probabilità $r$. Se $0 < g+r < 2$, la probabilità di trovare la stanza umida tende a

$$u = \frac{g}{g + r},$$ {#regime}

e lo scarto con segno da questo valore si moltiplica ogni notte per $1 - g - r$.
:::

:::dimostrazione
Se un mattino la probabilità dell’umido è $v$, il seguente è $v (1 - r) + (1 - v) g$. Il valore $u$ resta invariato, e sottraendolo si trova $(v - u)(1 - g - r)$. Il moltiplicatore ha valore assoluto minore di uno per ipotesi.
:::

Con $g = 1/7$ e senza stufa, $r = 1/7$, la (@regime) dà 1/2, e il fattore è 5/7. Partendo da una stanza asciutta, dopo due settimane mancano meno di cinque millesimi al regime. Se nelle mattine umide si accende la stufa una volta su due si ha $r=1/2+(1/2)(1/7)=4/7$. Se la si accende a ogni mattina umida, $r=1$ e la frequenza è 1/8.

La sorpresa media di chi osservi con frequenze $\pi$ e preveda con probabilità $P$ è un’[entropia incrociata](../informazione/#costo-risparmiare), $H(\pi) + D(\pi \,\|\, P)$. Per una previsione di 1/8 si ha

<div class="sheet"><table><thead><tr><th scope="col">Stufa</th><th scope="col">Mattine umide</th><th scope="col">Entropia</th><th scope="col">Distanza</th><th scope="col">Somma</th></tr></thead><tbody><tr><th scope="row">Spenta</th><td>1/2</td><td>1</td><td>0,596</td><td>1,596</td></tr><tr><th scope="row">Una volta su due</th><td>1/5</td><td>0,722</td><td>0,032</td><td>0,754</td></tr><tr><th scope="row">Sempre</th><td>1/8</td><td>0,544</td><td>0</td><td>0,544</td></tr></tbody></table></div>

:::esempio{#quiete-paga} Una quiete che si paga
Le letture della guardiana hanno meno entropia di quelle di una stanza abbandonata. Il secondo principio non è violato, perché la legna bruciata cede calore all’esterno, e l’entropia prodotta fuori compensa largamente quella che manca dentro. Un sistema del genere vive di uno scambio continuo, lontano dall’equilibrio, e il giorno in cui la legna finisce torna a metà mattine umide.
:::

### La stanza murata

La previsione avverata non è però il modo più economico di osservare.

:::teorema{#stanza-murata} Il minimo della sorpresa media
Tenuta ferma la previsione $P$, la sorpresa media non è minore di $-\log_2 \max_o P(o)$. Il minimo si raggiunge osservando sempre l’esito più probabile.
:::

:::dimostrazione
La sorpresa media è una media, con pesi $\pi(o)$, dei numeri $-\log_2 P(o)$, e non può essere minore del più piccolo. L’uguaglianza richiede che i pesi cadano soltanto dove il minimo è raggiunto.
:::

Per la guardiana il minimo è $\log_2 \frac{8}{7} \approx 0{,}193$ bit, contro i 0,544 di una stanza che si comporta come previsto. Rendere minima la sorpresa media e far avverare la previsione sono dunque due fini distinti, e chi perseguisse soltanto il primo cercherebbe l’ambiente più monotono. Distinta da entrambe è la riduzione dell’entropia, che dipende da ciò che accade e non da ciò che ci si aspetta.

# depositi

### Misurare le preferenze

:::definizione{#def-preferenza} Preferenza
La preferenza per un’osservazione è il logaritmo della probabilità con cui la si prevede, $C(o) = \log_2 P(o)$, a meno di una costante uguale per tutte.
:::

La costante non conta quando si confrontano strade con lo stesso numero di tappe, perché aggiunge a ciascuna la stessa quantità. Con i valori 3, 0 e −3 bit le probabilità stanno come 8, 1 e 1/8. Dividendo per la somma si ha 64/73, 8/73 e 1/73, cioè l’87,7%, l’11,0% e l’1,4%. La messaggera si comporta come chi preveda di passare quasi tutte le tappe a copiare.

Le scale di utilità dell’economia hanno un’unità arbitraria. Qui l’unità è il bit, la stessa dell’informazione, e ciò rende possibile sommare le due quantità. L’arbitrio non scompare. Si trasferisce nella scelta delle probabilità, poiché raddoppiare tutte le preferenze equivale a dimezzare il peso dell’informazione.

Nell’articolo del 2016 la strada non è scelta con certezza. Nel nostro esempio, con strade equiprobabili in partenza e precisione unitaria, si può assegnare alla strada di valore $V(a)$ una probabilità proporzionale a $2^{V(a)}$, secondo la forma della [softmax](../transformer/#variazionale) ([Friston e altri, § 2]({{fonte:friston2016}})). Con i valori 4, 1 e 1 della prossima sezione il registro verrebbe scelto otto volte su dieci. Nel racconto la messaggera prende sempre la strada migliore, che è il caso limite in cui tutti i valori siano moltiplicati per un numero molto grande.

# indizio

### L’energia libera attesa

Prima di osservare non si può calcolare $F$. Si può calcolare una media sulle osservazioni che la strada $a$ renderà possibili, distribuite secondo $P(o ∣ a) = \sum_s P(s ∣ a)\, P(o ∣ s)$.

:::definizione{#def-attesa} Energia libera attesa
L’energia libera attesa di una strada $a$ è la quantità $G(a)$ definita da

$$-G(a) = I(S; O) + \mathbb{E}[\log_2 P(O)],$$ {#valore-strada}

dove l’informazione mutua e la media sono calcolate per la strada $a$ e $P(O)$ esprime le preferenze.
:::

:::teorema{#due-scomposizioni} Rischio e ambiguità
La stessa quantità si può scrivere

$$G(a) = D(P(o ∣ a) \,\|\, P(o)) + \mathbb{E}[H(O ∣ S = s)].$$ {#rischio-ambiguita}
:::

:::dimostrazione
Si sostituisca $I(S; O) = H(O) - H(O ∣ S)$ nella (@valore-strada). Allora $G(a) = -H(O) - \mathbb{E}[\log_2 P(O)] + H(O ∣ S)$. I primi due termini formano la divergenza fra le osservazioni che la strada procura e quelle preferite.
:::

Il primo termine della (@rischio-ambiguita) si chiama rischio, il secondo ambiguità, ed è l’incertezza che resta sull’osservazione quando lo stato è noto ([Parr, Pezzulo e Friston, § 2.8]({{fonte:parr2022}})). Le due scritture illuminano aspetti diversi della stessa scelta. Nella prima si cerca ciò che insegna e ciò che piace, nella seconda si evita ciò che allontana dalle preferenze e ciò che rimane oscuro. Il segno davanti all’informazione è opposto a quello della percezione. Con l’osservazione davanti si riduce la distanza fra la credenza e quella di Bayes, mentre in attesa dell’osservazione si preferisce quella che promette di spostare di più la credenza.

:::proposizione{#conto-soglia} Il conto della soglia
Valga $c > 0$ bit una pagina copiata, $-c$ una tappa perduta e zero la casa del custode. Se il nastro è a levante con probabilità $b \ge 1/2$, il registro conviene quando $b < 3/4$, qualunque sia $c$.
:::

:::dimostrazione
Andando a levante le due tappe sono entrambe buone o entrambe perdute, e in media rendono $2c (2b - 1)$. Il registro assicura una pagina alla seconda tappa e rende $c$. Le due strade insegnano entrambe $H_2(b)$, che si toglie dai due lati. Resta $2 (2b - 1) < 1$.
:::

Sul confine $b=3/4$ il registro e il levante sono alla pari. Se il deposito più probabile è quello di ponente, il medesimo conto si fa con $1-b$. Il registro è dunque fra le scelte migliori per $1/4 \le b \le 3/4$. Con $b = 1/2$ e $c = 3$ il registro vale 4 e il levante 1. L’informazione è scomparsa dal confronto. In questo problema una messaggera indifferente ai bit, purché valuti la giornata intera, si comporta allo stesso modo.

:::teorema{#piani-decisi-partenza} I piani decisi alla partenza
Il miglior piano che scelga la seconda tappa dopo aver letto la notizia rende, in preferenze attese, almeno quanto la migliore sequenza fissata in anticipo.
:::

:::dimostrazione
Un piano che attende può ignorare la notizia e seguire la sequenza fissata. È il risultato sull’[osservazione gratuita](../inferenza/#informazione-gratuita).
:::

Nell’articolo si valutano sequenze intere, fissate alla partenza. La sequenza «registro e poi levante» ha preferenza media zero, come «levante e poi levante», e nessuna delle due riconosce che dopo il registro si potrà scegliere. Il vantaggio dell’indizio deve allora provenire dall’informazione. Con il cibo al posto giusto 98 volte su 100 il deposito insegna $1 - H_2(0{,}02) \approx 0{,}859$ bit, il segnale uno intero, e la differenza è di 0,141 bit. La curiosità è dunque necessaria quando i piani si fissano alla partenza. Con un piano che attende le notizie non lo è più.

# almanacco

### Imparare qualcosa di inutile

:::teorema{#notizia-o-rumore} Notizia o rumore
Se il modello comprende, oltre a $S$, una seconda grandezza nascosta $D$, l’informazione attesa cresce di

$$I(S, D; O) - I(S; O) = I(D; O ∣ S) \ge 0,$$ {#stati-aggiunti}

e l’ambiguità diminuisce della stessa quantità.
:::

:::dimostrazione
L’uguaglianza è la regola della catena. L’entropia dell’osservazione non dipende da quali stati si nominino, e ciò che l’informazione guadagna si toglie da $H(O ∣ S)$.
:::

Una pagina con la data di un’altra pioggia ha entropia $\log_2 30 \approx 4{,}907$ bit in ogni caso. Se la data è fra gli stati del modello la pagina è tutta notizia. Se non lo è, la stessa pagina è tutta ambiguità, come i 2,585 bit del dado. L’informazione attesa si calcola dunque rispetto a ciò che si è deciso di voler conoscere, e la (@stati-aggiunti) mostra che chi amplia il modello trova più cose da imparare.

:::proposizione{#ritorno-incarico} Quando la curiosa torna al suo incarico
Con $b = 1/2$, un almanacco che riveli uno fra $N$ casi ugualmente probabili ed estranei al nastro è preferito al registro finché una pagina vale $c < \log_2 N$ bit.
:::

:::dimostrazione
Dopo l’almanacco la messaggera entra in un deposito alla cieca. Impara in tutto $\log_2 N + 1$ bit e la sua preferenza media è zero. Con il registro impara un bit e copia una pagina, e il valore è $1 + c$.
:::

Per trenta giorni e $c = 3$ i valori sono 5,907 e 4. Chi guardi alla sola preferenza confronta 0 con $c$, e sceglie il registro per ogni $c > 0$. La presenza di una notizia estranea basta a separare le due regole soltanto se quella notizia vale più della pagina. A parità di valore la messaggera curiosa è indifferente.

Per una domanda già posta la regola giusta è la seconda. Il valore di un documento si misura dal [costo che permette di evitare](../assistente/#valore-informazione), ed è zero se nessun suo contenuto cambierebbe la decisione ([MacKay, § 36.1]({{fonte:mackay}})). La prima regola ha una giustificazione diversa, che riguarda le domande future. Chi non sa quali decisioni lo attendano può attribuire ai bit un prezzo, come si tiene una riserva senza conoscerne l’impiego. Il prezzo è un’ipotesi sul futuro, e nessun teorema lo determina.

# abitudine

### Contare e dimenticare

La messaggera attribuisce al levante una probabilità incerta, e la corregge con i conteggi.

:::proposizione{#fiducia-conteggi} La fiducia ricavata dai conteggi
Se la credenza iniziale equivale ad avere già trovato $h$ nastri per parte, dopo $n$ mattine a levante e $k$ a ponente la probabilità del levante è

$$\frac{h + n}{2h + n + k}.$$ {#fiducia}
:::

:::dimostrazione
Con $h = 1$ è la [regola di successione](../inferenza/#regola-successione), che vale per una probabilità inizialmente uniforme. Per $h$ maggiore si parta dall’uniforme e si aggiungano $h - 1$ osservazioni immaginarie per parte.
:::

:::teorema{#tre-mattine-viaggio} Tre mattine per un viaggio
Dopo $n$ mattine a levante, se i nastri passano a ponente e a parità si sceglie il registro, il numero di viaggi a vuoto prima del ritorno al registro è $\max(0,\lceil(n-2h)/3\rceil)$.
:::

:::dimostrazione
Al primo ritorno al registro la fiducia nel levante deve scendere a 3/4 o meno. Per la (@fiducia) ciò avviene quando $4(h+n) \le 3(2h+n+k)$, ossia $k \ge (n-2h)/3$. Il primo intero non negativo che soddisfa la disuguaglianza non supera $n$, e dunque a quel punto la fiducia nel levante è ancora almeno 1/2.
:::

Con $h = 8$ e $n = 32$ si trova $k \ge 5{,}33$, e i viaggi a vuoto sono sei. Il ritardo cresce in proporzione alla durata dell’esperienza, e dopo cento anni di nastri a levante servirebbero decenni di smentite. Il difetto non sta nel calcolo. Il modello suppone che la probabilità sia sempre la stessa, e sotto questa ipotesi ogni osservazione, vecchia o recente, ha lo stesso valore.

:::teorema{#dimenticare} Una memoria che si accorcia
Si moltiplichino ogni sera i conteggi per $0 < \lambda < 1$ prima di aggiungere quello del giorno. Dopo una serie a levante portata a regime, la fiducia nel levante scende a 3/4 o meno dopo $\lceil\ln (4/3)/\ln(1/\lambda)\rceil$ nastri a ponente. Per osservazioni indipendenti a probabilità costante la varianza a regime è quella della media di $(1+\lambda)/(1-\lambda)$ osservazioni.
:::

:::dimostrazione
A regime il conteggio del levante è $1+\lambda+\lambda^2+\cdots=1/(1-\lambda)$. Dopo $k$ mattine contrarie è moltiplicato per $\lambda^k$, mentre la somma dei due conteggi resta la stessa. La fiducia è $\lambda^k$, e si chiede che non superi 3/4. Per la seconda parte la stima è una media con pesi $(1-\lambda)\lambda^i$. Per l’indipendenza, la varianza di una singola osservazione va moltiplicata per la somma dei quadrati dei pesi, $(1-\lambda)^2/(1-\lambda^2)=(1-\lambda)/(1+\lambda)$. Il reciproco di questo fattore dà il numero equivalente di osservazioni.
:::

Con $\lambda = 0{,}9$ bastano tre viaggi, comunque lunga sia stata l’abitudine. Il prezzo è una varianza a regime pari a quella di una media su 19 mattine. Per $\lambda<1/4$ basta invece una sola smentita per passare direttamente al ponente senza tornare al registro. Una terza possibilità consiste nel dichiarare nel modello che il deposito può cambiare, con una probabilità da stimare. Si ottiene una [catena di Markov nascosta](../catena/#def-catena-nascosta), nella quale quanto dimenticare non è deciso in anticipo.

### Quanto insegna ancora una mattina

Anche i conteggi sono una conoscenza, e una mattina la accresce. L’informazione attesa sulla probabilità ignota del levante è la riduzione media della sua incertezza dopo un nastro ancora.

:::proposizione{#novita} La novità si esaurisce
Se i conteggi, compresi quelli iniziali, sommano a $m$, l’informazione che un nuovo nastro porta sulla probabilità del levante è circa $1/(2 (m + 1) \ln 2)$ bit.
:::

:::dimostrazione
È la media della divergenza fra la legge del prossimo nastro, nota la probabilità $p$, e la previsione $\bar{p}$. Per una distribuzione stretta essa vale circa $J(\bar{p}) (p - \bar{p})^2/(2 \ln 2)$, secondo il [legame fra divergenza e informazione di Fisher](../inferenza/#informazione-fisher-costo). La media dello scarto quadratico è $\bar{p} (1 - \bar{p})/(m + 1)$, e $J(\bar{p}) = 1/(\bar{p} (1 - \bar{p}))$.
:::

La prima mattina insegna 0,044 bit sul modo in cui i nastri sono distribuiti, la diciassettesima 0,022. L’approssimazione dà 0,042 e 0,022. In [Parr, Pezzulo e Friston (§ 7.5)]({{fonte:parr2022}}) questa parte dell’informazione si chiama novità, e si aggiunge a quella sul luogo del nastro di oggi. Un comportamento curioso si spegne dunque da sé, man mano che le mattine si somigliano, e l’abitudine ne prende il posto.

# limiti

### Una teoria che descrive ogni condotta

:::teorema{#ogni-condotta} Ogni condotta è ottima per qualche preferenza
In un problema con un numero finito di stati, azioni, osservazioni e tappe, si ammetta che le preferenze riguardino l’intera storia, comprese le azioni. Per ogni regola deterministica che assegni un’azione a ogni storia passata esistono preferenze che la rendono ottima fra le regole deterministiche.
:::

:::dimostrazione
Si attribuisca valore zero alle storie che seguono la regola e $-K$ alle altre. Una regola che non se ne discosta mai con probabilità positiva produce la stessa legge delle storie. Fra le altre regole, in numero finito, sia $p>0$ la più piccola probabilità di discostarsi almeno una volta. Si chiami $I$ la massima informazione acquistabile nell’intera giornata. Il guadagno d’informazione rispetto alla regola prescritta non supera $I$, mentre la perdita media di preferenza è almeno $pK$. Basta scegliere $K>I/p$. Se nessuna regola si discosta con probabilità positiva, tutte si equivalgono.
:::

È una versione elementare del teorema richiamato in [Friston e altri (§ 6)]({{fonte:friston2016}}). Per il copista basta molto meno. Se una tappa in casa vale $v$ bit, restarvi tutta la giornata ne vale $2v$, il registro 4, e la sua condotta è ottima quando $v > 2$.

Una spiegazione che si adatti a ogni comportamento non viene smentita da nessuno. Può però essere più o meno economica. Con quattro prime tappe possibili, levante, ponente, registro e casa, trascrivere le scelte di $n$ mattine richiede $2n$ cifre binarie. Un modello che fissi una volta le preferenze, e lasci da registrare soltanto le mattine che se ne discostano, spiega qualcosa se la descrizione complessiva è più breve. È il criterio della [descrizione in due parti](../compressione/#def-mdl). Se le preferenze devono essere riscritte ogni giorno il risparmio è nullo, e il nome di preferenza non aggiunge nulla al diario.

Il teorema ha anche un impiego positivo. Poiché preferenze adatte esistono sempre, le si può stimare dalle scelte di una persona e confrontare con quelle di un’altra. Le previsioni che si possono smentire riguardano allora il modo in cui le preferenze stimate in un compito si ritrovano in un altro, e i processi del cervello che dovrebbero eseguire il calcolo.

# ritorno

### Conservare per domande future

:::proposizione{#conservare} Quando conviene conservare
Conservare un documento costa $c$. Se arriverà una domanda, con probabilità $p$, il documento farà risparmiare $v$ nella stessa unità di costo. Per $v > 0$ conviene conservarlo se $p > c/v$.
:::

:::dimostrazione
Chi conserva spende $c$ e risparmia in media $p v$.
:::

Come per la decisione di [aprire la chiusa](../inferenza/#costo-atteso-decisione), il conto precede la scelta. Si supponga che interessi soltanto il giorno della pioggia e che valgano le tarature del secondo capitolo. Per un primo scatto al giorno $t$ i [pesi del fascicolo](../inferenza/#silenzi) danno come probabilità massima $27/(7(t-1)+27+9(30-t))$. Anche al trentesimo giorno si arriva appena a $27/230$. Se il relè tace per tutto il mese, ogni data conserva lo stesso peso. Qualunque sia l’esito, conviene astenersi. Per questa decisione il risparmio è dunque $v = 0$. Al tempo dell’incisione restava da stimare quali altre domande sarebbero arrivate e quanto il nastro avrebbe fatto risparmiare per ciascuna.

Le grandezze del libro misurano quanto costa descrivere ciò che accade a chi abbia una previsione. L’energia libera attesa vi aggiunge quanto si può sperare di imparare. Quale parte del mondo meriti una previsione è una scelta che le precede tutte, e che il calcolo riceve da chi lo compie.
