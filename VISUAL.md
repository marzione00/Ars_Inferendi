# Il disegno nel libro

## Una scena per ogni passaggio che richieda una figura

Scegliere prima il gesto che il lettore deve poter seguire. Nel telegrafo la pressione sul tasto cambia il segnale ricevuto. Nei calendari trenta celle mostrano il costo di segnalare l’eccezione. Nell’immagine della convoluzione fra la griglia e la risposta compare il filtro, in modo che si possa rifare a mano la sottrazione. Una figura è riuscita quando il lettore sa indicare quale elemento del conto è cambiato.

Il primo capitolo alterna ventidue figure interne, la copertina e le simulazioni. Il secondo accosta diciannove figure al testo. In `scripts/figure/vesper.mjs` si disegnano i luoghi e gli apparecchi, in `scripts/figure/indizi.mjs` i passaggi del calcolo. L’azzurro indica la pioggia e l’ocra l’asciutto. Nell’istogramma delle date la distinzione riguarda invece il giorno di apertura e si legge anche dal tratteggio del grafico interattivo. Nel banco degli apprendisti le stesse tinte distinguono le due tarature. Il primo indice è pieno, il secondo è un anello. La parte comune degli istogrammi è color sabbia. Il terzo ne ha undici, raccolte in `scripts/figure/deposito.mjs`, con l’eccezione del faro. Altrettante ne ha il quarto, disegnate in `scripts/figure/faro.mjs` a eccezione delle tre copie. Il rosso vi segnala le cifre alterate. Il quinto ne ha dieci, in `scripts/figure/vento.mjs`. I dischi ambra vi indicano le osservazioni, l’azzurro la previsione, il tratteggio ciò che nessun dato conferma ancora. Altrettante ne ha il sesto, in `scripts/figure/centri.mjs`. Le tinte vi distinguono Helion-9 da Nereide-7 e, nelle tavole sulle temperature, i due gruppi. Le dieci del settimo si trovano in `scripts/figure/ritroso.mjs`. Il rosso vi accompagna il segnale d’errore, i dischi pieni sono lampade accese. L’ottavo ne ha dieci, in `scripts/figure/dispacci.mjs`. L’ambra vi indica le parole nuove e il loro prezzo. Altrettante ne ha il nono, in `scripts/figure/manopole.mjs`. L’azzurro vi segna la spia accesa, l’ambra le manopole corrette. I capitoli dal decimo al quattordicesimo ne hanno dieci ciascuno, in `scripts/figure/appunti.mjs`, `banchi.mjs`, `sosia.mjs`, `depositi.mjs` e `delegati.mjs`. L’ambra vi indica ciò che chiede o che si corregge, l’azzurro ciò che viene letto o resta fermo. Assi, curve, frecce e celle comuni a questi moduli stanno in `scripts/figure/tratti.mjs`. Le tavole ereditate dalle versioni precedenti rimangono in `capitoli.mjs`. Il quaderno sulle proiezioni ha le sue dieci in `scripts/figure/ombre.mjs`, dove si trovano anche i conteggi dei granchi e il procedimento a turno. L’azzurro vi indica le letture, l’ambra l’asse e le ombre. Le altre pagine hanno una prima tavola interna. Nelle revisioni successive la densità segue la complessità delle operazioni. Una sequenza di trasformazioni merita più disegni nello stesso capitolo, disposti accanto al paragrafo corrispondente. Si evita di raccoglierli in una galleria separata.

## Grammatica grafica

| Compito | Forma adatta | Controllo |
| --- | --- | --- |
| Disporre oggetti, seguire una trasmissione, separare strati | Isometria con assi a 30° e quota verticale, secondo la convenzione di Ars Programmandi | I volumi non nascondono conteggi o collegamenti |
| Misurare, confrontare probabilità, leggere una matrice | Diagramma piano con assi, intestazioni e scala comune | Si possono confrontare due valori senza compensare la prospettiva |
| Seguire una trasformazione | Stati successivi allineati, frecce e oggetto riconoscibile | Una sola convenzione di lettura nella stessa sequenza |
| Studiare un esperimento | Esempio statico e animazione governata dal lettore | Si possono ricostruire gli ingressi e il risultato anche su carta |

Fondo bruno quasi nero, tratto rame, carta avorio, azzurro e ocra per le due famiglie di elementi. Riprendere i colori da `assets/solidi.js`. La griglia resta appena percepibile. Per distinguere stati si usano anche posizione, contorno, altezza o simboli. Evitare bagliori, superfici lucide, ombre decorative e campiture che suggeriscano una grandezza quantitativa priva di scala.

## Eidra e le sue stazioni

La copertina e le tavole di Eidra condividono le costruzioni di `scripts/figure/eidra.mjs`. La rete orbitale, il canale, i registri e gli apparecchi si trovano in `scripts/figure/mneme.mjs`. La geometria serve a riconoscere i luoghi. Per confrontare quantità si torna al piano, come nei calendari del sommario. Il lettore del nastro e la sua illustrazione usano lo stesso codice di `informazione/archivio.js`.

## Produzione

1. Scegliere una chiave descrittiva. In `scripts/figure/` usare le primitive di `incisione.mjs` e registrare il disegno nel modulo del primo capitolo, degli altri capitoli o dei quaderni. `figure(alt, caption, art)` associa la descrizione, la didascalia e la funzione di disegno.
2. Scrivere nei due idiomi il testo alternativo, che espone la relazione visibile, e la didascalia, che ne spiega il significato. Un termine del corpus può rimanere in italiano. Tradurre le indicazioni grafiche. Calcolare i risultati con le stesse funzioni del laboratorio quando disponibili.
3. Collocare `{{figura:chiave}}` nei due manoscritti. Per i quaderni richiamare la chiave nel generatore. Numerazione, collegamento alla figura intera e dimensioni sono assegnati dal registro. Il formato interno è 720 × 250. Le copertine conservano le dimensioni originarie.
4. Eseguire `npm run inventory` e `npm run check`. Aprire la pagina a larghezza ridotta, a grandezza naturale e su carta. Controllare anche in inglese che le lettere non escano dalla cornice, che le cifre restino leggibili e che il bordo di una targhetta non si confonda con il profilo di un oggetto.
5. Confrontare la figura con il testo prima e dopo. Provare l’apertura da tastiera, l’ingrandimento, il tema chiaro e quello scuro. L’SVG è locale e autonomo. I limiti per riferimenti esterni, script ed eventi sono in [SECURITY.md](SECURITY.md).
