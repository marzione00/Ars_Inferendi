# Standard di sviluppo di Ars Inferendi

Questo documento è il riferimento operativo per modificare una lezione, aggiungere un capitolo e preparare una pubblicazione. Si applica a entrambe le edizioni. La [politica di sicurezza](SECURITY.md) descrive i vincoli di pubblicazione e la gestione delle segnalazioni.

Prima di iniziare consulta [inventario](INVENTORY.md), [piano del libro](CURRICULUM.md) e [architettura](ARCHITECTURE.md). Per le pagine di lettura segui le indicazioni su [prosa](EDITORIAL.md), [storia](HISTORY.md), [matematica](MATHEMATICS.md) e [illustrazioni](VISUAL.md).

## Preparare la modifica

Usa Node.js 24 come nel flusso Pages. Esegui i comandi dalla radice.

```sh
npm ci --ignore-scripts
npm run check
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Apri [Italiano](http://127.0.0.1:8000/) e [English](http://127.0.0.1:8000/en/). Il server deve esporre la distribuzione generata. I moduli ES richiedono un server HTTP.

Il sito usa soltanto risorse locali. Prettier è uno strumento di sviluppo con versione esatta e lockfile. `npm test` funziona con il solo Node. `npm run check` controlla anche la formattazione. Esegui `npm run format` per applicarla, poi ricontrolla le differenze.

## Dove intervenire

| Responsabilità | Sorgenti e contratto |
| --- | --- |
| Struttura del libro | `assets/indice.js` contiene percorsi e associazioni capitolo–laboratori. Ogni ID è stabile e compare in un solo capitolo. |
| Lettura senza JavaScript | `index.html` e `en/index.html` sono le home. I testi sono in `content/chapters/<percorso>/` e `content/notebooks/<percorso>/`, uno per lingua. Il modello di pagina comune si trova in `scripts/libro/pagina.mjs`. |
| Teoria | `content/theory/<percorso>/` contiene la trattazione, con le regole di scrittura in `ARCHITECTURE.md` e quelle di stile in `EDITORIAL.md`. |
| Lingua | `assets/i18n/locale.js` legge `html[lang]`. I cataloghi in `assets/i18n/` hanno lo stesso nome del modulo che li usa. La guida e le pagine di servizio sono in `assets/pages.js` e `assets/i18n/pages.en.js`. |
| Motore e teoria | `assets/experiments.js`, `assets/lessons.js` e `assets/prove.js` contengono i fondamenti. `informazione/calcoli.js` espone i calcoli specifici del primo capitolo. Le quantità in bit condivise sono in `assets/common/informazione.js`, le operazioni elementari in `assets/common/numeri.js`. |
| Laboratori avanzati | `assets/percorso/registro.js` valida e registra le schede. `assets/percorso/indice.js` importa i moduli. Le fasi selezionabili sono in `assets/fasi.js`. |
| GPT | `decoder.js` esegue il modello, `modello.js` prepara i dati e `banco.js` gestisce i controlli. Tutti e tre sono in `assets/percorso/`. |
| Presentazione | `assets/app.js` instrada la home. `assets/libro.js` monta i laboratori del libro. `assets/lettura.js` gestisce livelli, formule, stampa ed esercizi. `assets/common/` contiene i comportamenti condivisi. |
| Disegno | `assets/solidi.js`, `assets/pictures.js`, `assets/percorso/grafica.js`, `scripts/tavole.mjs` e `scripts/figure/`. I disegni di copertina sono generati per entrambe le lingue. |

## Regole di codice

1. Scrivi moduli ES con dipendenze esplicite. Mantieni i calcoli indipendenti dal DOM. Solo i controller leggono campi, scrivono nella pagina e gestiscono timer. Evita variabili globali mutabili. Ferma animazioni e timer quando la pagina cambia o il pannello esce dalla vista.
2. Usa nomi che descrivano il ruolo. Nomi brevi come `p`, `q` e `w` sono adatti alle funzioni che implementano la formula mostrata al lettore. Definisci significato, unità e intervallo vicino al punto d’uso. Se un’operazione serve in due controller, estrai un modulo comune.
3. Per nuove API con molti parametri usa un oggetto con campi nominati. Per ogni laboratorio separa ID, etichette, controllo, calcolo, spiegazione ed esercizio. Non ricavare mai l’indice corretto o il capitolo dalla punteggiatura di una traduzione o dall’ordine di importazione.
4. Usa UTF-8, LF e due spazi. `.editorconfig` e `.prettierrc.json` definiscono i dettagli. Il formatter copre JavaScript, CSS, script, test e manifest. Nell’HTML editoriale mantieni un paragrafo per blocco, gerarchia di titoli coerente e il minor numero possibile di contenitori. Commenta una scelta, un vincolo o un caso limite.
5. Evita nuove dipendenze a esecuzione. Valuta licenza, necessità, provenienza e costo di ogni strumento. Versioni e lockfile si aggiornano insieme. Non modificare a mano font, tavole esportate o pesi generati.

## Preparare una lezione bilingue

Individua il problema storico che motiva la lezione e il conto che il lettore dovrà saper ripetere. Scegli un esempio quotidiano e una piccola modifica che produca una conseguenza osservabile. Mostra una previsione prima del calcolo, il calcolo e l’interpretazione del risultato. Chiudi con un esercizio diverso dall’esempio guidato.

Nei capitoli la teoria è sempre in vista. Definizioni, enunciati, dimostrazioni ed esempi svolti si scrivono in `content/theory/`, e il manoscritto li accoglie con `{{trattazione:nome}}` prima della consegna del laboratorio. Una derivazione che interpreta il risultato della prova può seguirla, con un richiamo al calcolo appena fatto. Vedi la riga dei pesi e le sue pendenze nel capitolo 14.

Nei quaderni e nelle pagine della macchina e di Mathematica i conti stanno in riquadri che il lettore apre con il livello di lettura.

- **Intuitivo** presenta il problema, il diagramma, un caso concreto e il significato della misura.
- **Matematico** apre i calcoli numerici, con simboli selezionabili, unità e ipotesi dichiarate. Usa `details[data-depth="2"]`.
- **Avanzato** aggiunge derivazione, limiti, controesempio e riferimenti puntuali in `details[data-depth="3"]`.

Nei capitoli del libro prepara quattro esercizi, ciascuno con un solo pulsante `data-ok`, suggerimento e soluzione ragionata. Conserva ordine delle opzioni, simboli, dati e precisione tra le edizioni. Distingui sempre la sorpresa dell’esito, l’entropia della sorgente, il costo medio sul campione e il costo atteso del modello. Specifica quando il logaritmo è naturale e quando è in base due.

| Italiano | English |
| --- | --- |
| sorpresa, autoinformazione | surprise, self-information |
| entropia incrociata | cross-entropy |
| informazione mutua | mutual information |
| perdita, gradiente | loss, gradient |
| addestramento, validazione, prova | training, validation, test |
| testa di attenzione, maschera causale | attention head, causal mask |

### Esempio di catalogo

```js
import { localize } from './locale.js';

export const copy = {
  weatherQuestion: localize('Che tempo farà?', 'What will the weather be like?'),
  weatherAnswers: localize(['Pioggia', 'Sole'], ['Rain', 'Sunshine']),
};
```

Usa chiavi stabili che descrivano la funzione del testo. Preferisci frasi intere e parametri nominati per i messaggi con quantità variabili. Le unità inglesi si accordano con `agree`, i numeri negativi passano per `minus`, i decimali per `number`, tutte in `assets/i18n/locale.js`. Scrivi entrambe le versioni nello stesso intervento. Controlla titoli, descrizioni, testo alternativo, comandi, unità, suggerimenti, messaggi di errore, fonti ed etichette SVG. Per numeri mostrati a schermo usa la lingua del documento. Mantieni invariati i numeri usati dal programma.

Il modello incluso lavora su frasi in italiano. Le frasi di addestramento e test, i token, i prefissi, gli indici e i pesi sono dati. Traduci la spiegazione e affianca una glossa quando serve. Cambiare il corpus è una modifica del modello da valutare separatamente.

### Contratto di un esperimento

Studia `assets/percorso/strati.js` e il catalogo omonimo. Per i moduli avanzati registra un oggetto con `lab({ id, name, control, intro, question, instructions, formula, math, quiz, run })`.

- `control` è una tupla numerica `[etichetta, minimo, massimo, passo, iniziale, unità]` oppure `[etichetta, opzioni, indiceIniziale]`. L’indice predefinito è zero.
- `run(valore, seme)` restituisce una lista non vuota di fotogrammi. A parità di ingressi e seme deve poter ricostruire ogni stato. Ogni elemento espone `name`, `body`, `diagram` e `calc`. Il grafico e la didascalia derivano dallo stesso risultato. L’arrotondamento avviene solo in presentazione.
- `quiz` contiene `prompt`, `answers`, `correct` e `reason`. L’indice `correct` parte da zero e resta indipendente dalla lingua.
- In `assets/fasi.js`, `stage(indice, icona, italiano, inglese)` punta a un fotogramma. La prima fase inizia a zero. Gli indici negativi si contano dalla fine.
- Includi esempi limite, test numerici con tolleranza motivata e almeno un risultato verificabile a mano. Per campionamento e addestramento conserva il seme. Dichiara se una visualizzazione usa valori didattici o pesi addestrati.

### Confronti riproducibili

La [revisione didattica](docs/revisione-didattica.md) indica cosa verificare in ciascun capitolo. Per i confronti numerici, esponi i valori grezzi in `measures` nell’ultimo fotogramma. Non ricavarli dalle didascalie. Definisci i casi, la misura, la scala e le unità in `scripts/confronti.mjs`. Inserisci la figura `data-study` nella stessa sezione del laboratorio `data-lesson`. Nel punto in cui compaiono le righe usa il richiamo del confronto, per esempio `{{confronto:bayes}}`. Scrivi l’interpretazione nei due manoscritti.

Esegui `npm run build`. Il comando produce in `dist/` le due edizioni complete. Il testo resta leggibile senza JavaScript. Prova il comando **Verifica** da tastiera e torna indietro di un fotogramma. Dopo una modifica del modello, ricontrolla anche le conclusioni nel testo.

`tests/revisione.mjs` confronta le formule in blocchi `.eq` fra le edizioni. Traduci solo le etichette discorsive e registrale in `labels`. Separa con spazi le coordinate delle coppie, ad esempio `(1, 0)`. Per i decimali usa `0,1` in italiano e `0.1` in inglese. Verifica a parte formule in linea, tabelle, unità e ipotesi del modello.

## Macchina, Mathematica e quaderni

I 18 capitoli numerati e i 74 laboratori conservano i propri identificatori. I percorsi complementari si trovano in `assets/atlante/indice.js`. Per inserire un modello nel selettore della macchina, associa un ID presente nei calcoli, il nome nelle due lingue e il rimando al capitolo. La versione per la stampa riporta tutte le schede e il risultato dell’esempio iniziale.

| Modulo | Responsabilità |
| --- | --- |
| `assets/player.js` | Riproduzione comune, posizione, arresto, velocità e aggiornamento dei controlli. |
| `assets/atlante/rete.js` | Passaggio in avanti, derivate e singolo aggiornamento dei sei pesi. I pesi immutabili consentono il riavvolgimento. |
| `assets/atlante/popolazione.js` | Copia, incrocio e selezione di nastri binari. Serve ai due laboratori e alle figure del quaderno sulla selezione. |
| `assets/atlante/matematica.js`, `modelli.js` e `curve.js` | Esempi e diagrammi. I metodi ricevono un valore e restituiscono fotogrammi senza leggere il DOM. |
| `assets/atlante/studio.js` | Selezione della scheda e registro dei pesi. |
| `assets/glossario/` | Ricerca, filtri, parti della pagina e passi dei disegni nel glossario. La ricerca rimane locale. |
| `scripts/atlante/` | Testi ed esercizi della macchina e di Mathematica, approfondimenti, copertine dei percorsi. |
| `scripts/glossario/` | Voci, disegni e indici del glossario. La struttura è descritta in [ARCHITECTURE.md](ARCHITECTURE.md). |

Scrivi l’esperimento con `control` e `run(value, params)`. Ogni parametro aggiuntivo ha chiave, etichetta, minimo, massimo, passo e valore iniziale. I fotogrammi espongono anche `icon`, un eventuale titolo breve `short` e i risultati grezzi in `measures`. Le fasi provengono da `assets/fasi.js` se la traccia è condivisa con il libro. Per le nuove simulazioni viene creato un comando per ogni fotogramma. Mantieni almeno due fasi anche nei casi limite. Le traduzioni editoriali delle pagine generate sono affiancate nei relativi moduli e usano `localize`. Le formule comuni si scrivono una volta.

Questi otto percorsi condividono la cornice con i capitoli del libro. Esegui `npm run inventory` quando cambia la mappa. Il controllo `tests/build.mjs` verifica la riproducibilità e la corrispondenza delle figure nelle due lingue.

Per ogni nuova lezione includi un esempio a mano, una condizione limite, la grandezza osservata e le sue unità. Spiega quali pesi sono scelti a mano, quali provengono da un modello e quale operazione è isolata. Aggiungi un esempio numerico a `tests/atlante.mjs` e verifica il collegamento al glossario. Se la lezione introduce un termine nuovo, aggiungi la voce con il suo disegno. `tests/glossario.mjs` controlla rinvii, numeri e margini nelle due lingue. Per la rete confronta le sei derivate con differenze centrate sulla perdita in bit. Per i modelli generativi separa il termine KL, la perdita di classificazione e l’errore sul rumore. Un test numerico controlla l’implementazione. La revisione indipendente di testi, traduzioni e ipotesi richiede anche un lettore esterno.

### Schede In bit e approfondimenti

- Scrivi la domanda, il conto a mano e i capitoli di riferimento in `assets/misure/letture.js`. L’indice `vettori` di Mathematica riguarda una matrice invertibile, quello del capitolo sugli strati riguarda gli embedding. Mantieni separati i due esempi.
- Registra il percorso in `assets/misure/percorsi.js` e la simulazione in `assets/misure/indice.js`. Ogni caso riproducibile specifica etichetta, valore principale, parametri secondari da sostituire ai valori iniziali ed eventualmente l’indice del fotogramma. Quando manca l’indice si mostra l’ultimo fotogramma.
- Conserva i numeri a piena precisione in `measures`. Arrotonda solo nel disegno e nel testo. Specifica la variabile casuale, la distribuzione, la base del logaritmo e cosa si condiziona. Distingui la media teorica dalla misura sul campione. Una differenza di perdita empirica può avere segno negativo.
- Scrivi le due versioni del racconto, della derivazione e della prova con soluzione in `scripts/atlante/approfondimenti.mjs`. Usa le stesse ipotesi e le stesse formule. Collega l’esperimento a una sezione del libro e, se serve, all’articolo originale.
- Posiziona le note con `{{nota:id}}`. Se il capitolo ha approfondimenti, inserisci `{{indice-misure}}` nell’indice e `{{misure}}` nel corpo del capitolo. Il [contratto del manoscritto](ARCHITECTURE.md) descrive i richiami disponibili.
- Verifica un’identità indipendente in `tests/misure.mjs`, i casi limite, i comandi da tastiera, la tavola statica e la parità fra lingue. Per il Transformer confronta la proiezione modificata con un intervento equivalente sulle colonne di V. I pesi in comune con il resto del sito devono rimanere invariati.

## Disegni e accessibilità

Usa le variabili colore e i caratteri locali esistenti. Scegli una vista isometrica per oggetti e relazioni spaziali, un piano per scale, probabilità e confronti. Etichette, forme e testo devono comunicare anche senza colore. Associa una descrizione a ciascuna figura e un’etichetta a ogni controllo. Usa pulsanti nativi con focus visibile, espansioni accessibili e animazioni controllabili. Rispetta `prefers-reduced-motion`.

Aggiorna `scripts/tavole.mjs` per modificare il disegno o le scritte nelle copertine. Modifica le figure interne in `scripts/figure/`. Versiona le sorgenti e l’inventario. I prodotti di `npm run build` restano in `dist/`. `npm run addestra` riscrive i pesi. Usalo solo se intendi cambiare o riprodurre il modello e documenta gli effetti sui risultati e sulle tavole.

## Verifica prima di pubblicare

- [ ] Le due pagine hanno `lang`, collegamenti reciproci `hreflang`, navigazione IT/EN, identificatori e ancore corrispondenti. Prova un link diretto a una sezione. L’animazione riparte all’apertura dell’altra pagina.
- [ ] Una revisione editoriale confronta risultati, unità, spiegazioni, fonti, crediti e ordine delle risposte. Leggi ad alta voce l’esempio e verifica un calcolo a mano. Le prove numeriche non valutano la qualità della prosa.
- [ ] Prova tastiera, schermo stretto da 320 a 390 px, desktop, zoom, temi, stampa e movimento ridotto. Verifica lettura dei capitoli senza JavaScript, riproduzione, pausa, ripristino, esercizio e progressi con memoria disabilitata.
- [ ] Controlla l’assenza di violazioni CSP nella console e che la pagina carichi soltanto risorse previste. Segui [SECURITY.md](SECURITY.md).
- [ ] Lancia `npm run check` e `git diff --check`. Confronta il risultato delle due lingue e rivedi ogni file generato. Aggiorna i test che descrivono il numero di capitoli o laboratori se il percorso cresce.
- [ ] Mantieni CC BY-NC-SA 4.0, autore, collegamento alla licenza e avvisi di terzi. Aggiorna README, riferimenti e questo documento se cambia un contratto.

Il flusso `Pubblica` esegue `npm test` su `main` prima di distribuire il sito. La formattazione si controlla localmente. Dopo il rilascio, verifica sul sito pubblico le due home, una sezione interna, una simulazione e un cambio di lingua. In caso di regressione ripristina la versione funzionante con un commit di annullamento, riesegui i test e controlla la nuova distribuzione.

## English contributor checklist

Use Node.js 24. Run `npm ci --ignore-scripts` and `npm run check`. The build writes both editions to `dist/`. Serve that directory over HTTP. Edit the two manuscripts in `content/chapters/<path>/`, `content/theory/<path>/` or `content/notebooks/<path>/` together. Shared templates live in `scripts/libro/`, the sources of the machine and Mathematica in `scripts/atlante/`, the diagrams in `scripts/figure/`. Run `npm run inventory` after changing the catalogue. Keep paths and anchors stable. Use one numerical model and preserve the Italian training data.

Read the lesson from beginning to end, and a notebook at all three levels. Check the worked example, quiz, references, keyboard controls, motion settings and narrow layout. Rebuild with `npm run build`. Inspect the printed page and the static examples with JavaScript off. Test each **Inspect** button against its lab and review any numerical claims in the surrounding text. Preserve the licence and attribution. Follow [SECURITY.md](SECURITY.md) and review all changes before publication. Verify both live editions after deployment.
