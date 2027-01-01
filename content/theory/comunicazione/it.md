# lettura

### Il problema della trasmissione

:::definizione{#def-canale} Canale e codice
Per un uso del canale la tabella $P(y ∣ x)$ assegna a ciascun simbolo inviato $x$ la distribuzione del simbolo ricevuto $y$. Il canale si dice senza memoria se, fissata la parola inviata, i simboli ricevuti sono indipendenti e ciascuno segue la riga della tabella indicata dal corrispondente simbolo inviato. Un codice per $M$ messaggi associa a ciascuno una parola di $n$ simboli e a ogni parola ricevuta un messaggio. Il suo ritmo è

$$R = \frac{\log_2 M}{n}$$ {#ritmo}

bit per simbolo, e la sua probabilità di errore è quella che il messaggio ricostruito differisca da quello inviato.
:::

Per $M = 2^k$ la (@ritmo) dà $k/n$ bit per uso del canale. Se ripetiamo ogni cifra tre, cinque, sette volte, il ritmo scende a un terzo, un quinto, un settimo. Per rendere il messaggio sempre più sicuro dovremo rassegnarci a trasmetterlo sempre più adagio? È la domanda dalla quale prende le mosse [MacKay (§ 1.2)]({{fonte:mackay}}).

# controllo

### La cifra di parità

Il canale binario simmetrico inverte ogni cifra con probabilità $p$, indipendentemente dalle altre. Una parola ricevuta che differisca da quella inviata in $d$ posizioni determinate ha dunque probabilità

$$P(y ∣ x) = p^d (1 - p)^{n - d}.$$ {#verosimiglianza-distanza}

:::teorema{#numero-dispari} Un numero dispari di inversioni
Su $n$ cifre la probabilità che le inversioni siano in numero dispari è

$$\frac{1 - (1 - 2p)^n}{2}.$$ {#probabilita-dispari}
:::

:::dimostrazione
Si attribuisca a ogni cifra il numero $-1$ se è invertita, $+1$ se non lo è. Il prodotto degli $n$ numeri è $-1$ quando le inversioni sono dispari. La media di ciascun numero è $1 - 2p$, e per l’indipendenza la media del prodotto è $(1 - 2p)^n$. Se $s$ è la probabilità cercata, la stessa media vale $1 - 2s$.
:::

La parità segnala un guasto se e soltanto se le cifre invertite sono in numero dispari. Per $0 < p < 1$ la (@probabilita-dispari) tende a un mezzo al crescere di $n$. Su blocchi molto lunghi è quasi certo che almeno una cifra si alteri, e il controllo respinge appena la metà circa dei blocchi guasti.

:::esempio{#controllo-parita-bel} Il controllo di parità con il bel tempo
Una scheda di sette cifre arriva intatta con probabilità $0{,}99^7 \approx 0{,}932$. Con la cifra di controllo le cifre sono otto. La (@probabilita-dispari) dà una segnalazione nel 7,46% dei casi, mentre nello 0,26% un numero pari e diverso da zero di inversioni sfugge alla verifica. Una scheda guasta su quindici diviene così una scheda guasta non riconosciuta su quasi quattrocento, e in cambio occorre ripetere una trasmissione ogni tredici o quattordici.
:::

# copie

### La spiegazione più probabile

:::teorema{#parola-vicina} La parola più vicina
Se i messaggi sono equiprobabili e $p < 1/2$, la probabilità di errore è minima quando si decide per la parola del codice che differisce da quella ricevuta nel minor numero di posizioni.
:::

:::dimostrazione
Per la regola di Bayes, con messaggi equiprobabili, la parola più probabile dopo la ricezione è quella che rende massima la (@verosimiglianza-distanza). Per $p = 0$ si riceve la parola intatta. Per $0 < p < 1/2$ il rapporto fra i valori con distanza $d + 1$ e $d$ è $p/(1 - p) < 1$, e la probabilità diminuisce al crescere della distanza. Decidere ogni volta per il messaggio più probabile rende minimo l’errore complessivo, come vedremo a proposito della [classificazione](../strutture/#regola-migliore).
:::

Ogni ipotesi ha il suo ufficio. Se $p$ supera un mezzo conviene la parola più lontana. Se le inversioni sono dipendenti, due errori vicini possono essere più probabili di due errori lontani e la distanza da sola può non bastare. Se i messaggi non sono equiprobabili occorre moltiplicare ogni verosimiglianza per la probabilità iniziale del messaggio. La porta del pontile ce ne darà un esempio.

# laboratorio

### Distanza e correzione

:::teorema{#inversioni-possono-riparare} Quante inversioni si possono riparare
Sia $d$ la minima distanza fra due parole di un codice. La scelta della parola più vicina corregge ogni configurazione di al più $t$ inversioni se e soltanto se $2t < d$. Il codice permette di accorgersi di ogni configurazione di al più $d - 1$ inversioni.
:::

:::dimostrazione
Sia $2t < d$ e la parola ricevuta $y$ disti al più $t$ da quella inviata $x$. Per ogni altra parola $x'$ la distanza da $y$ è almeno $d - t > t$, perché la distanza fra $x$ e $x'$ non supera la somma delle distanze da $y$. La più vicina è dunque $x$. Se invece $2t \ge d$, partendo da una di due parole a distanza $d$ e invertendo $t$ delle posizioni in cui differiscono, o tutte se sono meno, si giunge a una parola non più vicina alla prima che alla seconda. Per la rivelazione, meno di $d$ inversioni non possono trasformare una parola del codice in un’altra.
:::

Sul cubo prendiamo il vertice 000 con i suoi tre vicini 100, 010 e 001, poi il vertice 111 con i suoi tre vicini. I due gruppi di quattro vertici non hanno elementi in comune e insieme esauriscono il cubo. Questo modo di contare limita il numero dei messaggi.

:::proposizione{#limite-hamming} Il limite di Hamming
Un codice di $M$ parole di $n$ cifre che corregga $t$ inversioni soddisfa

$$M \sum_{i=0}^{t} \binom{n}{i} \le 2^n.$$ {#sfere-hamming}
:::

:::dimostrazione
Le parole a distanza al più $t$ da una parola del codice sono $\sum_{i \le t} \binom{n}{i}$. Per due parole diverse questi insiemi non hanno elementi in comune, e tutti insieme sono contenuti nelle $2^n$ parole possibili.
:::

Quando nella (@sfere-hamming) vale l’uguaglianza il codice si dice perfetto. Le tre copie lo sono, con $2 \cdot 4 = 8$. I codici perfetti sono rari, e [MacKay (§§ 13.3–13.4)]({{fonte:mackay}}) mostra che per blocchi lunghi inseguire la perfezione conduce fuori strada.

# rischio

### Il voto fra molte copie

:::proposizione{#vantaggio-voto-suoi} Il vantaggio del voto e i suoi limiti
Con tre copie indipendenti il rischio è $3p^2 - 2p^3$, e differisce da quello di una copia di

$$3p^2 - 2p^3 - p = p (1 - p)(2p - 1).$$ {#differenza-voto}

Con $N$ copie, $N$ dispari, e con $p < 1/2$ il rischio non supera $\frac{1}{2} \left(4p(1 - p)\right)^{N/2}$.
:::

:::dimostrazione
La prima formula si verifica sviluppando il prodotto. Per la seconda, il voto sbaglia se le inversioni sono $k > N/2$. Ogni configurazione di questo tipo ha probabilità $p^k (1 - p)^{N - k} \le (p(1 - p))^{N/2}$, e le configurazioni sono la metà di $2^N$. Il prodotto è $2^{N-1} (p(1 - p))^{N/2}$.
:::

Per $0 < p < 1/2$ la (@differenza-voto) è negativa e il voto conviene. Con un’inversione su dieci tre copie danno un rischio di 0,028, cinque di 0,0086 e sette di 0,0027. Per scendere intorno a $10^{-15}$ occorrono una sessantina di copie. Il rischio decresce esponenzialmente, ma il ritmo è appena $1/N$. Per $p > 1/2$ occorre prima rovesciare le letture.

L’indipendenza è essenziale. Se una sola causa inverte insieme tutte le copie il rischio resta $p$, qualunque sia $N$. L’interlacciamento distribuisce la causa comune fra messaggi diversi, e restituisce alle copie di ciascuno un’indipendenza approssimata.

# posizione

### Controlli che indicano un posto

I controlli di Hamming si descrivono con somme nelle quali $1 + 1 = 0$. Scriviamo una colonna $h_i$ per la posizione $i$, mettendo un uno in corrispondenza di ciascun controllo che la sorveglia e uno zero negli altri posti. Il numero degli uni è pari per ciascun controllo se e soltanto se $\sum_i x_i h_i = 0$. È la condizione perché la parola $x$ appartenga al codice.

:::teorema{#sindrome} La sindrome
Per una parola ricevuta $y$ l’esito dei controlli, $s = \sum_i y_i h_i$, dipende soltanto dalle posizioni invertite ed è la somma delle loro colonne. Il codice corregge ogni inversione isolata se e soltanto se le colonne sono diverse da zero e diverse fra loro.
:::

:::dimostrazione
La parola ricevuta è quella inviata più una parola con gli uni nelle posizioni invertite. Il contributo della parola inviata è nullo, e resta la somma delle colonne invertite. Se l’inversione è una sola l’esito è la sua colonna. Essa si distingue dall’assenza di errori se non è zero, e indica la posizione se nessun’altra colonna le è uguale.
:::

Nella disposizione di Hamming la colonna $h_i$ è la scrittura binaria di $i$. Si vede ora perché una coppia di errori possa ingannare il contabile. Se si invertono le posizioni 1 e 4, la somma delle colonne 0001 e 0100 dà 0101, proprio come se fosse guasta la sola posizione 5. Con le posizioni 4 e 8 si ottiene invece 1100, ossia 12. La scheda ha soltanto undici posti e il contabile sa che non può trattarsi di un errore solo.

:::esempio{#numero-necessario-controlli} Il numero necessario di controlli
Con $r$ controlli le colonne diverse da zero sono $2^r - 1$, e devono bastare per le $m$ cifre utili e per gli $r$ controlli, dunque $2^r \ge m + r + 1$. È il limite (@sfere-hamming) con $t = 1$, e l’uguaglianza dà i codici perfetti con 7, 15, 31 cifre e così via. Per $m = 7$ occorrono quattro controlli, poiché 16 supera 12 mentre 8 è minore di 11. Con dieci controlli si sorvegliano fino a 1.013 cifre utili. Su blocchi così estesi cresce però, a parità di rischio per cifra, la probabilità di due o più inversioni.
:::

:::esempio{#conto-schede-errate} Il conto delle schede errate
Con i quattro controlli contiamo come insuccesso sia la restituzione di una scheda falsa sia il rifiuto della scheda. Si ha successo se e soltanto se le inversioni sono al più una. Con il bel tempo la probabilità complementare è $1 - 0{,}99^{11} - 11 \cdot 0{,}01 \cdot 0{,}99^{10} \approx 0{,}0052$. Per le tre copie il rischio di una cifra è 0,000298, e su sette cifre $1 - (1 - 0{,}000298)^7 \approx 0{,}0021$. Per la striscia in chiaro si conta come errata ogni striscia che contenga almeno una lettura falsa. Fra le parole del codice di Hamming la distanza minima è tre, la stessa che separa 000 da 111. Ciascuna delle 128 parole ammesse governa le undici che ne distano un’inversione, e le regioni occupano 1.536 delle 2.048 parole possibili.
:::

# spia

### Quanto rivela una lettura

L’informazione mutua definita nel [primo capitolo](../informazione/#informazione-mutua-capacita) misura la riduzione media dell’incertezza. Per il canale binario simmetrico si calcola per intero.

:::proposizione{#incertezza-dopo-lettura} L’incertezza dopo la lettura
Se l’ingresso vale uno con probabilità $u$, l’uscita vale uno con probabilità $v = u (1 - p) + (1 - u) p$, e

$$I(X; Y) = H_2(v) - H_2(p).$$ {#informazione-canale}

Il massimo, $1 - H_2(p)$, si ha per $u = 1/2$.
:::

:::dimostrazione
Si scriva $I(X; Y) = H(Y) - H(Y ∣ X)$. Noto l’ingresso, resta da sapere se la cifra sia stata invertita, dunque $H(Y ∣ X) = H_2(p)$. L’entropia dell’uscita raggiunge un bit per $v = 1/2$. Basta scegliere $u = 1/2$. Se $p = 1/2$ qualunque scelta di $u$ dà lo stesso risultato, e della cifra spedita non si apprende nulla.
:::

Con il motore acceso per metà del tempo e il 10% di inversioni si ha $1 - 0{,}469 \approx 0{,}531$ bit. Scambiando i fili della spia si sostituisce $1 - p$ a $p$ e la (@informazione-canale) rimane la stessa. Al limite, una spia che sbaglia sempre vale quanto una che non sbaglia mai, purché si sappia come leggerla. Per una pompa di emergenza, quasi sempre ferma, $v$ è vicino a $p$ e il guadagno medio è piccolo.

L’incertezza residua impone a sua volta un limite alla qualità di qualunque decisione.

:::teorema{#disuguaglianza-fano} Disuguaglianza di Fano
Sia $X$ uno fra $M \ge 2$ messaggi e $\hat{X}$ una stima ricavata da $Y$, sbagliata con probabilità $e$. Allora

$$H(X ∣ Y) \le H_2(e) + e \log_2 (M - 1).$$ {#fano}
:::

:::dimostrazione
Sia $Z$ uguale a uno se la stima è sbagliata, a zero se è giusta. Conoscendo $\hat{X}$, per conoscere $X$ occorre sapere se vi è un errore, al costo medio di al più $H_2(e)$ bit, e in caso di errore quale sia il messaggio fra i rimanenti $M - 1$. Dunque $H(X ∣ \hat{X}) \le H_2(e) + e \log_2 (M - 1)$. Poiché $\hat{X}$ è funzione di $Y$, conoscere $Y$ non può lasciare un’incertezza maggiore.
:::

Il risultato si trova in [Polyanskiy e Wu (teorema 6.3)]({{fonte:polyanskiyWu}}). Finché rimane incertezza sul messaggio, nessun procedimento può annullare l’errore.

# capacita

### Il limite

:::definizione{#def-capacita} Capacità
La capacità di un canale senza memoria è il massimo dell’informazione mutua fra ingresso e uscita, al variare delle frequenze d’ingresso, $C = \max_{P(x)} I(X; Y)$.
:::

:::teorema{#oltre-capacita} Oltre la capacità
Un codice di ritmo $R > 0$ su blocchi di $n$ simboli ha, per messaggi equiprobabili, una probabilità di errore

$$e \ge 1 - \frac{C}{R} - \frac{1}{n R}.$$ {#errore-inevitabile}
:::

:::dimostrazione
Sia $W$ il messaggio, $H(W) = nR$. L’informazione che la parola ricevuta possiede sul messaggio non supera quella fra parola inviata e parola ricevuta, e questa non supera $nC$. Infatti $H(Y_1, \ldots, Y_n) \le \sum_i H(Y_i)$, mentre a ingresso noto le uscite sono indipendenti e $H(Y ∣ X) = \sum_i H(Y_i ∣ X_i)$. La differenza è al più la somma di $n$ termini $I(X_i; Y_i) \le C$. La (@fano) dà allora $nR - nC \le H(W ∣ Y) \le 1 + e\, n R$, da cui la tesi.
:::

Per $R > C$ la (@errore-inevitabile) dà un limite inferiore che, allungando i blocchi, si avvicina a $1 - C/R$. Nella tempesta la capacità della linea del faro è 0,531 bit per uso e il ritmo di Hamming $7/11 \approx 0{,}636$. Mantenendo quel ritmo, il limite inferiore per la frazione di messaggi errati tende al 16,6% circa.

### Quanto ci si può avvicinare al limite

Shannon affida al caso la scelta delle parole del codice. Occorre prima un conteggio.

:::proposizione{#conteggio-nubi-capacita} Il conteggio delle nubi
Per $0 < \lambda \le 1/2$ le parole di $n$ cifre che distano al più $\lambda n$ da una parola data sono al più $2^{n H_2(\lambda)}$.
:::

:::dimostrazione
Si sviluppi $1 = (\lambda + (1 - \lambda))^n$. I termini con $k \le \lambda n$ hanno la forma $\binom{n}{k} \lambda^k (1 - \lambda)^{n - k}$, e poiché $\lambda \le 1 - \lambda$ ciascuno è almeno $\binom{n}{k} \lambda^{\lambda n} (1 - \lambda)^{(1 - \lambda) n} = \binom{n}{k}\, 2^{-n H_2(\lambda)}$. La loro somma non supera uno.
:::

:::teorema{#sotto-capacita} Teorema della codifica di canale
Per il canale binario simmetrico con $p < 1/2$ e per ogni ritmo $R < 1 - H_2(p)$ esistono codici la cui probabilità di errore tende a zero al crescere di $n$.
:::

:::dimostrazione
Si scelga $\lambda$ fra $p$ e un mezzo tale che $R < 1 - H_2(\lambda)$, e si estraggano a caso le $M = \lfloor 2^{nR} \rfloor$ parole del codice, con tutte le cifre equiprobabili e indipendenti. Il ricevitore cerca le parole a distanza al più $\lambda n$ da quella ricevuta, e se ne trova una sola la sceglie. Può sbagliare in due modi. Le inversioni sono più di $\lambda n$, e per la legge dei grandi numeri la probabilità $T_n$ di questo evento tende a zero. Oppure un’altra parola si trova entro la stessa distanza. Ciascuna delle altre parole, estratta indipendentemente da quella spedita e dai disturbi, vi cade con probabilità al più $2^{n H_2(\lambda)}/2^n$, e le altre parole sono meno di $M$. In media sui codici

$$e \le T_n + 2^{-n (1 - H_2(\lambda) - R)},$$ {#errore-casuale}

ed entrambi i termini tendono a zero. Almeno uno dei codici ha un errore non maggiore della media.
:::

L’argomento è quello di [MacKay (§§ 10.1–10.5)]({{fonte:mackay}}) e di [Polyanskiy e Wu (§§ 18–19)]({{fonte:polyanskiyWu}}), qui ridotto al caso binario. Esso mostra che quasi tutti i codici estratti a caso sono buoni, ma lascia al ricevitore una gran mole di lavoro. Confrontare la parola ricevuta con $2^{nR}$ altre è impossibile già per $n$ di poche centinaia, e la costruzione di codici con una struttura che permetta una decodifica rapida ha occupato mezzo secolo. Con il bel tempo, al ritmo di Hamming e con $n = 100$, si può rifare il conto che precede la (@errore-casuale) prendendo le nubi di raggio cinque. La probabilità di più di cinque inversioni è lo 0,0535%. Contando le parole della nube una per una, il secondo termine non supera lo 0,0898%. Il limite così ottenuto, inferiore allo 0,144%, è dunque circa lo 0,14%. Il codice di Hamming perde lo 0,52% delle schede di undici cifre, e nove di esse in fila sarebbero tutte esatte nel 95,4% dei casi.

:::esempio{#prezzo-rimescolamento} Il prezzo del rimescolamento
L’interlacciamento rinuncia a una notizia utile, perché le inversioni prodotte da una scarica stanno vicine. Si divida la trasmissione in blocchi di cento cifre, uno su cinque dei quali sia colpito, e nei blocchi colpiti ogni cifra, indipendentemente dalle altre, arrivi invertita con probabilità un mezzo. Chi rimescola tratta le inversioni come indipendenti, e dispone di $1 - H_2(0{,}1) \approx 0{,}531$. Chi conserva l’ordine considera perdute le cifre dei blocchi colpiti e deve inoltre stabilire quali siano, con un’incertezza di $H_2(0{,}2)$ bit per blocco. Per blocchi indipendenti questa stima conta separatamente il guasto e le inversioni. Anche in un blocco colpito può capitare che nessuna cifra cambi. Trascurando questa eventualità si ottiene per difetto il ritmo $1 - 0{,}2 - H_2(0{,}2)/100 \approx 0{,}793$, una volta e mezzo il primo. L’esempio è proposto da [MacKay (esercizio 11.4)]({{fonte:mackay}}).
:::

# fruscio

### Un canale con valori continui

:::teorema{#massima-entropia-gaussiana} La campana ha la massima entropia
Fra le densità con varianza $v$ la gaussiana ha la massima entropia differenziale, $\frac{1}{2} \log_2 (2 \pi e\, v)$.
:::

:::dimostrazione
Traslare una densità lascia immutata la sua entropia. Sia dunque $f$ una densità di media nulla e varianza $v$, e $g$ la gaussiana con la stessa varianza. La divergenza $\int f \log_2 (f/g)$ non è negativa, dunque $-\int f \log_2 f \le -\int f \log_2 g$. Il logaritmo di $g$ è un polinomio di secondo grado, e il secondo membro dipende da $f$ soltanto attraverso la varianza. È perciò uguale al valore che assume per $f = g$, che è l’entropia di $g$.
:::

:::teorema{#shannon-hartley} Capacità di una linea con rumore gaussiano
Se la potenza media del segnale non supera $P$ e a ciascun valore si somma un rumore gaussiano di media nulla e potenza $N$, indipendente dal segnale e da un invio all’altro, la capacità è

$$\frac{1}{2} \log_2 \left(1 + \frac{P}{N}\right)$$ {#capacita-gaussiana}

bit per valore trasmesso. Una linea ideale di banda $W$ con rumore bianco trasporta $2W$ valori indipendenti al secondo, e la sua capacità è $C = W \log_2 (1 + P/N)$.
:::

:::dimostrazione
L’informazione mutua è l’entropia dell’uscita meno quella del rumore, $\frac{1}{2} \log_2 (2 \pi e N)$. L’uscita ha varianza al più $P + N$, e per il [@massima-entropia-gaussiana] la sua entropia non supera $\frac{1}{2} \log_2 (2 \pi e (P + N))$. La differenza è la (@capacita-gaussiana), raggiunta quando il segnale è gaussiano di media nulla e varianza $P$. I $2W$ valori al secondo sono quelli che determinano un segnale di banda $W$ secondo il teorema del campionamento.
:::

È la stessa espressione che ritroveremo per [l’informazione di una misura](../rotta/#fusione-campane) ([MacKay, §§ 11.1–11.3]({{fonte:mackay}})). Con mille cicli al secondo e un rapporto di quindici si hanno quattromila bit al secondo. A rapporto fissato la capacità cresce in proporzione alla banda e, a banda fissata, soltanto col logaritmo di $1 + P/N$. Per aggiungere un bit a ogni ciclo occorre raddoppiare $1 + P/N$.

:::esempio{#due-livelli-filo} Due soli livelli sul filo
Si divida il percorso in dieci tratte, ciascuna con un rapporto di quindici fra segnale e rumore. Amplificando il segnale a ogni tratta si amplifica anche il rumore raccolto, e all’arrivo il rapporto è 1,5, con una capacità di circa 1.322 bit al secondo. Se sul filo si ammettono due soli livelli, uguali e di segno opposto, ogni stazione può decidere quale sia stato inviato e ritrasmetterlo pulito. Con duemila cifre al secondo ciascuna tratta ne inverte circa una su diciottomila e seicento. Dopo dieci tratte ne risulta alterata una su 1.861, e la capacità è di circa 1.987 bit al secondo. Su una tratta sola la rinuncia ai livelli intermedi dimezza il ritmo, su dieci conviene. Lo stesso scambio fra livelli distinguibili e tolleranza al rumore governa i circuiti digitali ([Floreano e Mattiussi, § 1.16]({{fonte:floreano}})).
:::

:::proposizione{#energia-necessaria-bit} L’energia necessaria per un bit
Con rumore termico di potenza $N = k T W$ e potenza $P$ fissata, la capacità cresce con la banda e tende a $P/(k T \ln 2)$. Ogni bit richiede quindi un’energia ricevuta maggiore di $k T \ln 2$.
:::

:::dimostrazione
Si ponga $a = P/(kT)$. La funzione $W \log_2 (1 + a/W)$ è crescente in $W$, perché $\ln(1 + u)/u$ è decrescente in $u$, e per $u \to 0$ quel rapporto tende a uno. Il limite è $a/\ln 2$. Dividendo la potenza per il ritmo si ottiene l’energia per bit.
:::

A 300 kelvin sono circa $2{,}87 \cdot 10^{-21}$ joule. Il risultato riguarda una linea senza limiti di banda e con codici di lunghezza illimitata. Nelle telecomunicazioni si esprime con il rapporto fra l’energia per bit e la densità del rumore, che non può scendere sotto $\ln 2$, circa $-1{,}59$ decibel ([Polyanskiy e Wu, § 21.1]({{fonte:polyanskiyWu}})). La stessa quantità di energia compare nella [cancellazione di un bit](../informazione/#costo-risparmiare), e l’origine comune è l’agitazione termica.

# limiti

### Decidere dopo aver ricevuto

Il voto a maggioranza suppone i messaggi equiprobabili. Quando non lo sono, conviene scrivere in bit anche il rapporto delle probabilità iniziali. Al peso di partenza si aggiungerà quello delle prove.

:::teorema{#somma-prove} Prove indipendenti
Siano $A$ e $B$ due ipotesi e $y_1, \ldots, y_n$ segnali indipendenti sotto ciascuna di esse. Se le due ipotesi danno entrambe probabilità positiva all’intera osservazione $y$ e hanno probabilità iniziali positive,

$$\log_2 \frac{P(A ∣ y)}{P(B ∣ y)} = \log_2 \frac{P(A)}{P(B)} + \sum_i \log_2 \frac{P(y_i ∣ A)}{P(y_i ∣ B)}.$$ {#somma-pesi}
:::

:::dimostrazione
Si scriva la regola di Bayes per le due ipotesi e si divida. Il denominatore comune si elide, e per l’indipendenza la probabilità dei segnali è un prodotto. Il logaritmo lo trasforma in una somma.
:::

Alla porta del pontile si parte da $\log_2(1/99) \approx -6{,}63$ bit. Ogni «aperta» aggiunge $\log_2 9 \approx 3{,}17$ bit e ogni «chiusa» ne toglie altrettanti. Il conto si chiude a 2,880 bit con tre «aperta» e a $-3{,}459$ con due contro una, ossia all’88,0% e all’8,3%. Per vincere lo svantaggio iniziale il sopravanzo degli «aperta» sui «chiusa» deve superare $\log_2 99/\log_2 9 \approx 2{,}09$. Su tre copie occorrono tutte e tre. Su cinque ne basterebbero quattro.

:::proposizione{#soglia-allarme} Quando suonare la sirena
Se le sole scelte sono tacere e suonare, e una porta aperta ignorata costa $a$ e una sirena a vuoto costa $b$, il costo medio è minimo suonando quando $P(\text{aperta} ∣ y) > b/(a + b)$.
:::

:::dimostrazione
Detta $r$ la probabilità che la porta sia aperta, tacere costa in media $a r$ e suonare $b (1 - r)$. Conviene suonare quando $b (1 - r) < a r$.
:::

Con costi uguali la soglia è un mezzo, e occorrono tre «aperta» su tre. Se ignorare una porta aperta costasse venti volte tanto, la soglia scenderebbe al 4,8%, e la sirena dovrebbe suonare anche con due segnali contro uno. La decisione unisce tre elementi che conviene tenere distinti: la tabella del canale, la frequenza degli stati e il prezzo degli errori. Soltanto il primo appartiene alla linea.
