# Il disegno nel libro

## Una scena per ogni passaggio che richieda una figura

Scegliere prima il gesto che il lettore deve poter seguire. Nel telegrafo la pressione sul tasto cambia il segnale ricevuto. Nei calendari trenta celle mostrano il costo di segnalare l’eccezione. Nell’immagine della convoluzione fra la griglia e la risposta compare il filtro, in modo che si possa rifare a mano la sottrazione. Una figura è riuscita quando il lettore sa indicare quale elemento del conto è cambiato.

I moduli si trovano in `scripts/figure/`. Assi, curve, frecce, celle e numeri comuni stanno in `tratti.mjs`. I grafici sono calcolati durante la compilazione dalle funzioni che i moduli stessi contengono, e le popolazioni di mille nastri ne occupano la parte maggiore.

| Pagina | Figure | Modulo | Tinte |
| --- | --- | --- | --- |
| 01 · Informazione | 22 | `primo`, `fisica`, `mneme` | Azzurro per la pioggia, verde per l’asciutto |
| 02 · Inferenza | 19 | `vesper` per luoghi e apparecchi, `indizi` per i calcoli | Le stesse. Nel banco degli apprendisti distinguono le due tarature, e la parte comune degli istogrammi è color sabbia |
| 03 · Compressione | 11 | `deposito`, `capitoli` per il faro | Tinte comuni |
| 04 · Comunicazione | 11 | `faro`, `capitoli` per le tre copie | Rosso per le cifre alterate |
| 05 · Apprendimento | 10 | `vento` | Verde per le osservazioni, azzurro per la previsione, tratteggio per ciò che nessun dato conferma |
| 06 · Strutture | 10 | `centri` | Helion-9 e Nereide-7, oppure i due gruppi di temperature |
| 07 · Serie | 12 | `cisterna` | Azzurro per la valvola e i valori previsti, verde per ciò che non torna al segno |
| 08 · Catena | 12 | `tenda` | Azzurro per l’asciutto e il filtro, verde per la pioggia e il nastro intero, ruggine per gli stati nascosti |
| 09 · Rotta | 12 | `navetta` | Verde per le previsioni e le letture, azzurro per le stime |
| 10 · Generazione | 10 | `ritroso` | Rosso per il segnale d’errore, dischi pieni per le lampade accese |
| 11 · Testo | 10 | `dispacci` | Verde per le parole nuove e il loro prezzo |
| 12 · Strati | 10 | `manopole` | Azzurro per la spia accesa, verde per le manopole corrette |
| 13–17 | 10 ciascuno | `appunti`, `banchi`, `sosia`, `depositi`, `delegati`, con quattro tavole in `capitoli` | Verde per ciò che chiede o si corregge, azzurro per ciò che viene letto o resta fermo |
| 18 · Agire per sapere | 15 | `messaggera` | Azzurro per l’informazione e l’umido, verde per la preferenza e la stufa |
| Quaderni | 10 ciascuno | `margini`, `ombre`, `pupille` con una tavola in `quaderni`, `falsari`, `approdi`, `nastri` | In «Proiezioni» azzurro per le letture, verde per l’asse e le ombre |
| Macchina, Mathematica | 1 ciascuna | `quaderni` | Tinte comuni |

Dove una distinzione dipende dal colore, la ripete un tratteggio, una forma o un’etichetta. La densità delle figure segue la complessità delle operazioni. Una sequenza di trasformazioni merita più disegni nello stesso capitolo, disposti accanto al paragrafo corrispondente. Si evita di raccoglierli in una galleria separata.

## Grammatica grafica

| Compito | Forma adatta | Controllo |
| --- | --- | --- |
| Disporre oggetti, seguire una trasmissione, separare strati | Isometria con assi a 30° e quota verticale, secondo la convenzione di Ars Programmandi | I volumi non nascondono conteggi o collegamenti |
| Misurare, confrontare probabilità, leggere una matrice | Diagramma piano con assi, intestazioni e scala comune | Si possono confrontare due valori senza compensare la prospettiva |
| Seguire una trasformazione | Stati successivi allineati, frecce e oggetto riconoscibile | Una sola convenzione di lettura nella stessa sequenza |
| Studiare un esperimento | Esempio statico e animazione governata dal lettore | Si possono ricostruire gli ingressi e il risultato anche su carta |

Fondo bruno quasi nero, tratto verde scuro, carta avorio, azzurro e verde per le due famiglie di elementi. Riprendere i colori da `assets/solidi.js`. La griglia resta appena percepibile. Per distinguere stati si usano anche posizione, contorno, altezza o simboli. Evitare bagliori, superfici lucide, ombre decorative e campiture che suggeriscano una grandezza quantitativa priva di scala.

## I disegni del glossario

Misurano 480 × 300 e adoperano `scripts/glossario/forme.mjs`, con colonne, tavole di celle, nodi, rilievi e un quadro piano per le curve. Le grandezze stampate sono calcolate durante la compilazione o riprendono un risultato già verificato nel capitolo. Le colonne e i rilievi si dispongono da sé fra i margini. Quando i passi sono più d’uno, il piano d’appoggio rimane fermo e cambia soltanto ciò che il passo descrive.

## Eidra e le sue stazioni

La copertina e le tavole di Eidra condividono le costruzioni di `scripts/figure/eidra.mjs`. La rete orbitale, il canale, i registri e gli apparecchi si trovano in `scripts/figure/mneme.mjs`. La geometria serve a riconoscere i luoghi. Per confrontare quantità si torna al piano, come nei calendari del sommario. Il lettore del nastro e la sua illustrazione usano lo stesso codice di `informazione/archivio.js`.

## Produzione

1. Scegliere una chiave descrittiva. In `scripts/figure/` usare le primitive di `incisione.mjs` e registrare il disegno nel modulo della pagina, elencato in `indice.mjs`. `figure(alt, caption, art)` associa la descrizione, la didascalia e la funzione di disegno.
2. Scrivere nei due idiomi il testo alternativo, che espone la relazione visibile, e la didascalia, che ne spiega il significato. Un termine del corpus può rimanere in italiano. Tradurre le indicazioni grafiche. Calcolare i risultati con le stesse funzioni del laboratorio quando disponibili.
3. Collocare `{{figura:chiave}}` nei due manoscritti, di capitolo o di quaderno. Numerazione, collegamento alla figura intera e dimensioni sono assegnati dal registro. Il formato interno è 720 × 250. Le copertine conservano le dimensioni originarie.
4. Eseguire `npm run inventory` e `npm run check`. Aprire la pagina a larghezza ridotta, a grandezza naturale e su carta. Controllare anche in inglese che le lettere non escano dalla cornice, che le cifre restino leggibili e che il bordo di una targhetta non si confonda con il profilo di un oggetto.
5. Confrontare la figura con il testo prima e dopo. Provare l’apertura da tastiera, l’ingrandimento, il tema chiaro e quello scuro. L’SVG è locale e autonomo. I limiti per riferimenti esterni, script ed eventi sono in [SECURITY.md](SECURITY.md).
