# Come si costruisce Ars Inferendi

## Dalla sorgente alla pagina

Il libro ha due edizioni statiche. Un capitolo ha un indirizzo stabile, due manoscritti e un insieme comune di esperimenti. Il nome della cartella identifica il capitolo anche quando cambia il suo posto nel piano di lettura. Per le nuove pagine si consulta prima [l’inventario](INVENTORY.md).

| Responsabilità | Sorgente | Prodotto |
| --- | --- | --- |
| Ordine pubblico, titoli e laboratori | `assets/indice.js`, `assets/atlante/indice.js` | Percorsi e indirizzi delle due edizioni |
| Indice del libro e pagina dei laboratori | `index.html`, `en/index.html`, `assets/app.js` | Due ingressi autonomi |
| Corpo dei capitoli | `content/chapters/<percorso>/it.html` e `en.html` | Prosa, formule, esercizi e rimandi in posizione |
| Trattazione teorica | `content/theory/<percorso>/it.md` e `en.md` | Testo continuo, formule numerate in MathML, enunciati e dimostrazioni |
| Teoria in breve e rinvii | `scripts/libro/teoria.mjs` | Sezione `#teoria` dei capitoli e modulo `dist/assets/teoria.js`, generato |
| Corpo dei quaderni | `content/notebooks/<percorso>/it.html` e `en.html` | Le stesse direttive, con `{{fotogramma:…}}` per ogni laboratorio |
| Macchina e Mathematica | `scripts/atlante/` | Pagine costruite da sezioni, guide ed esercizi |
| Glossario e indici | `scripts/glossario/` | Una pagina per lingua, con un disegno o più passi per ogni voce |
| Cornice delle pagine di lettura | `scripts/libro/pagina.mjs` | Metadati, stili, navigazione, preferenze, licenza |
| Calcoli e interazione | `assets/` e `informazione/` | Risultati numerici e controlli locali |
| Copertine e figure | `scripts/tavole.mjs`, `scripts/atlante/`, `scripts/figure/` | SVG locali per lingua |
| Riferimenti | `assets/common/fonti.js` | Indirizzi condivisi, richiamati per chiave |
| Mappa di lavoro | `scripts/inventario.mjs` | `INVENTORY.md`, controllato in fase di test |

Capitoli e quaderni passano per lo stesso compilatore di manoscritti. La macchina e Mathematica sono composte dal generatore. Il modello di pagina e il meccanismo che registra i file sono comuni a tutti. I moduli sotto `assets/` possono essere importati dal generatore. Il browser non importa moduli da `scripts/`.

Il modello di Vesper-3 si trova in `assets/inferenza/calcoli.js`. Il generatore delle figure, i laboratori della pagina iniziale e i primi tre pannelli del secondo capitolo importano i calcoli dallo stesso modulo. Il pannello `fascicolo` distingue lo scatto isolato dal primo scatto e conserva la data di apertura quando si sposta il cursore. In `tests/inferenza.mjs` una seconda enumerazione moltiplica le probabilità giorno per giorno per verificare tutti i trenta calendari. Per il banco degli apprendisti, `assets/inferenza/geometria.js` calcola le leggi dei conteggi e la distanza. Le tavole e il pannello richiamano i medesimi disegni da `assets/inferenza/quadrante.js`.

## Compilazione

Dalla radice si esegue `npm run build` con Node.js 24. `scripts/build.mjs` prepara una directory temporanea, copia le risorse pubbliche e avvia un processo per lingua. L’isolamento evita che un catalogo già importato per l’italiano resti in memoria durante la produzione inglese. `scripts/libro/edizione.mjs` costruisce la mappa dei percorsi una volta sola. Due produttori che rivendicano lo stesso file causano un errore.

Durante la scrittura, `scripts/risorse.mjs` assegna agli URL dei moduli JavaScript, delle loro dipendenze, dei fogli di stile, delle tavole interne e delle copertine dei capitoli una revisione ricavata dai sorgenti. Così un nuovo testo può richiamare le etichette aggiornate anche se il browser ha in memoria quelle della pubblicazione precedente. Gli indirizzi dei capitoli restano stabili.

Le pagine finite non vengono riaperte per inserire materiale. La generazione delle due lingue deve completarsi prima di sostituire `dist/`. Questa cartella è riservata alla compilazione e viene ricreata a ogni esecuzione. Resta fuori da Git. L’addestramento dei pesi è un’operazione distinta.

## Contratto del manoscritto

La prima riga contiene la descrizione in un elemento `meta`. Seguono la copertina e la griglia di lettura. Il manoscritto è HTML editoriale fidato, soggetto a revisione come il codice. Il compilatore accetta i seguenti richiami.

| Richiamo | Effetto |
| --- | --- |
| `{{preferenze}}` | Comandi di lettura della lingua corrente |
| `{{trattazione:riga}}` | Parte della trattazione con quel nome, da `content/theory/` |
| `{{teoria}}` | «La teoria in breve», obbligatoria nei capitoli |
| `{{figura:gradini}}` | Disegno, testo alternativo, numero e didascalia |
| `{{nota:entropia}}` | Scheda In bit, nell’ordine dei laboratori del capitolo |
| `{{fotogramma:svm}}` | Risultato fisso di un laboratorio, richiesto nei quaderni per la lettura senza JavaScript |
| `{{confronto:bayes}}` | Righe calcolate dalla simulazione, nella figura del confronto |
| `{{indice-misure}}` e `{{misure}}` | Coppia richiesta nelle pagine con approfondimenti |
| `{{fonte:shannon1948}}` | URL del riferimento bibliografico, riutilizzabile |

## Trattazione teorica

Il file di un capitolo è diviso in sezioni. Una riga `# riga` apre quella che il manoscritto accoglie con `{{trattazione:riga}}`. Il nome è di norma quello della sezione del capitolo, che può accoglierne più d’una. `scripts/libro/trattazione.mjs` compone il testo e assegna i numeri, `scripts/libro/formule.mjs` traduce le formule in MathML. Un comando sconosciuto o un richiamo senza destinazione interrompono la compilazione.

| Scrittura | Effetto |
| --- | --- |
| `$x_i$` | Formula nel testo |
| `$$ … $$ {#nome}` | Formula a sé. Riceve un numero se il testo la richiama con `(@nome)`. Più righe si separano con `\\` e si allineano con `&` |
| `:::proposizione{#nome} Titolo` … `:::` | Enunciato numerato, richiamato con `[@nome]`. Sono ammessi anche `definizione`, `teorema` ed `esempio` |
| `:::dimostrazione` … `:::` | Dimostrazione, chiusa dal segno ∎ |
| `{{figura:nome}}` | Figura, su una riga propria |
| `0{,}841` | Decimale italiano. L’edizione inglese scrive `0.841` |

`tests/teoria.mjs` richiede che le due lingue abbiano le stesse sezioni, le stesse formule, gli stessi numeri e gli stessi rinvii, e ricalcola i valori citati nel testo.

## Glossario e indici

Le voci si trovano in `scripts/glossario/voci-*.mjs`. Ogni riga riporta identificatore, titoli, simbolo, sezioni in cui il termine viene spiegato, voci vicine, testo e didascalia nelle due lingue. I disegni stanno nei moduli accanto e usano le costruzioni di `forme.mjs`. Una voce che descrive un procedimento ha `steps`, cioè una didascalia per passo, al posto della didascalia unica. L’identificatore è anche l’ancora della pagina e resta stabile.

`indici.mjs` legge i manoscritti e ne ricava i titoli delle sezioni, l’indice analitico e l’indice dei nomi. Per un termine che compare nel testo in più forme si aggiunge un’espressione in `forms`, per una persona una riga in `people`. I vecchi indirizzi `mathematica/#voce-…` conducono alla voce corrispondente.

## Regole comuni ai manoscritti

Una chiave ignota o ripetuta, salvo le fonti riutilizzabili, interrompe il lavoro. La serie di figure e la loro geometria devono coincidere in italiano e inglese. La macchina e Mathematica scelgono la propria figura in `scripts/atlante/render.mjs`, dallo stesso registro di disegni.

## Verifica e manutenzione

1. Individuare la sorgente responsabile e i rimandi da conservare. Le chiavi di progresso, gli identificatori di laboratorio, le ancore e i nomi delle directory sono dati persistenti.
2. Cambiare insieme le due edizioni. Per la parte numerica scrivere un controllo indipendente prima di collegarla alla pagina.
3. Eseguire `npm run inventory` quando cambiano i contenuti censiti. Rivedere le differenze nella mappa. `npm run check` controlla anche che due compilazioni successive producano file identici.
4. Servire `dist/` via HTTP. Provare gli stessi indirizzi con e senza JavaScript, quindi il cambio lingua su un’ancora interna. Seguono le verifiche di [CONTRIBUTING.md](CONTRIBUTING.md) e [SECURITY.md](SECURITY.md).
