import { links } from './common/fonti.js';
import { isEnglish } from './i18n/locale.js';
import { englishPages } from './i18n/pages.en.js';
const italianPages = {
  guida: [
    'Come studiare',
    `<p>Puoi cominciare senza conoscere formule o linguaggi di programmazione. Comincia dal capitolo <a href="informazione/">Informazione, sorpresa ed entropia</a>, e usa i laboratori per rifare i conti con altri dati. Il primo è <a href="#bit">la chiave in un cassetto</a>.</p>
 <h2>Il libro interattivo</h2>
 <p>Apri <a href="#libro">l’indice dei diciotto capitoli</a>. Scegli <strong>Intuitivo</strong> per cominciare dal racconto, <strong>Matematico</strong> per includere i calcoli o <strong>Avanzato</strong> per leggere anche le dimostrazioni. Puoi sempre aprire un singolo riquadro. Seleziona un simbolo nelle formule sottolineate per scoprirne il significato.</p>
 <p>Prima degli esercizi ogni capitolo raccoglie <a href="informazione/#teoria">la teoria in breve</a>, cioè le definizioni, le formule e l’elenco dei calcoli e delle dimostrazioni, ciascuno con il rinvio al punto del testo.</p>
 <p>Ogni capitolo contiene quattro esercizi con un suggerimento e la soluzione. Le risposte del libro rimangono nella pagina durante la lettura. Nei laboratori autonomi puoi invece conservare i progressi nel browser.</p>
 <h2>Strumenti e quaderni</h2><p>Osserva otto modelli nella <a href="macchina/">macchina dell’inferenza</a>. Per ripassare apri <a href="mathematica/">Mathematica</a> o il <a href="glossario/">glossario</a>. I <a href="#quaderni">sei quaderni</a> estendono il libro con altri diciassette esperimenti.</p><h2>Dal testo alle reti profonde</h2><p>Nel <a href="#percorso">percorso LLM</a> ogni tappa apre sei esperimenti. Per partire da una prova concreta, <a href="gpt/#banco">scrivi una frase</a>. Confronta «il cane del vicino» con «i cani del vicino». Poi osserva il risultato con due complementi.</p>
 <h2>I laboratori</h2>
 <p>La pagina dei <a href="#laboratori">laboratori</a> li raccoglie per capitolo. In testa a ciascuno si trova la sezione del libro che ne spiega la teoria. La cornice verde segue la fase in corso. Seleziona un simbolo per saltare a quella fase. Nella <a href="#rete">rete neurale</a>, ad esempio, scegli <strong>Ritorno</strong> per vedere come l’errore risale verso il primo neurone.</p>
 <ul><li><strong>Passo</strong> mostra una sola operazione. Con <strong>Indietro</strong> rivedi lo stato precedente.</li><li><strong>Avvia</strong> riproduce le operazioni in sequenza. Puoi cambiare velocità, mettere in pausa e spostarti con il cursore.</li><li><strong>Prova</strong> suggerisce un esperimento. Modifica i dati per confrontare lo stesso passaggio in due situazioni. Se il nuovo esperimento è più breve, il cursore si ferma al suo ultimo passo.</li></ul>
 <h2>Una strada per cominciare</h2>
 <p>I primi tre capitoli spiegano che cosa misurano i <a href="informazione/">bit</a>, quanto valga un <a href="inferenza/">indizio</a> e come una <a href="compressione/">previsione</a> accorci un messaggio. Ai modelli si arriva dalla <a href="apprendimento/">retta che impara dagli errori</a>, poi dalla <a href="generazione/">rete neurale</a>. Le <a href="serie/">misure nel tempo</a> cominciano da una cisterna.</p>
 <p>Ciascun esercizio spiega come arrivare alla risposta. Il segno di spunta indica una risposta corretta salvata nel browser.</p>`,
  ],
  fonti: [
    'Bibliografia',
    `<p>Le lezioni e i disegni di Ars Inferendi sono originali. I rimandi nelle schede indicano dove approfondire ciascun concetto.</p>
 <h2>Claude E. Shannon</h2><p><a href="${links.shannon1948}"><em>A Mathematical Theory of Communication</em></a>, Bell System Technical Journal, 1948. Sorgente, entropia e comunicazione in presenza di rumore.</p>
 <h2>David J. C. MacKay</h2><p><a href="${links.mackay}"><em>Information Theory, Inference, and Learning Algorithms</em></a>, Cambridge University Press, 2003. Nei capitoli 2, 3 e 6 si passa dalla probabilità alla codifica. I capitoli 8–11 riguardano il canale. I capitoli 28, 41 e 44 collegano inferenza e apprendimento.</p>
 <h2>Yury Polyanskiy e Yihong Wu</h2><p><a href="${links.polyanskiyWu}"><em>Information Theory: From Coding to Learning</em></a>. Manoscritto del 2022. Il § 2.6 collega il comportamento locale della divergenza alla misura che si legge sul <a href="inferenza/#fisher-rao">quadrante di Vesper-3</a>. Il § 3.5 tratta le statistiche sufficienti e il capitolo 13 la previsione sequenziale e la compressione universale.</p>
 <h2>Kevin P. Murphy · Volume I</h2><p><a href="${links.murphy1}"><em>Probabilistic Machine Learning: An Introduction</em></a>, MIT Press, 2022. Per iniziare studia le sezioni 6.1–6.3. Per la parte sui modelli consulta i capitoli 8, 10, 11, 13, 18 e 21.</p>
 <h2>Kevin P. Murphy · Volume II</h2><p><a href="${links.murphy2}"><em>Probabilistic Machine Learning: Advanced Topics</em></a>, MIT Press, 2023. Il capitolo 5 approfondisce divergenza KL, entropia e informazione mutua. L’8 presenta il filtro di Kalman, il 9 i messaggi nei grafi, il 13 le particelle, il 22 i modelli autoregressivi e il 29 gli stati nascosti.</p>
 <h2>Dario Floreano e Claudio Mattiussi</h2><p><a href="${links.floreano}"><em>Bio-Inspired Artificial Intelligence: Theories, Methods, and Technologies</em></a>, MIT Press, 2008. Il § 1.16 confronta segnali analogici e digitali, il capitolo 3 presenta i neuroni e le reti, i capitoli 1 e 7 la ricerca per selezione.</p>
 <h2>Thomas Parr, Giovanni Pezzulo e Karl J. Friston</h2><p><a href="${links.parr2022}"><em>Active Inference: The Free Energy Principle in Mind, Brain, and Behavior</em></a>, MIT Press, 2022. I capitoli 2 e 3 presentano l’energia libera, il 7 il labirinto con l’indizio, il 10 i rapporti con le altre teorie della decisione.</p>
 <h2>Serie, catene e filtri</h2><p>Gli articoli di Yule, Hurst, Rabiner, Kalman e degli altri autori delle misure nel tempo si trovano alla fine dei capitoli sulla <a href="serie/#letture">cisterna</a>, sulla <a href="catena/#letture">catena nascosta</a> e sulla <a href="rotta/#letture">navetta</a>.</p>
 <h2>Architetture e assistenti</h2><p>Le letture alla fine di ciascuna tappa collegano gli esempi agli articoli originali. Consulta le sezioni su <a href="testo/#letture">tokenizzazione</a>, <a href="strati/#letture">rappresentazioni</a>, <a href="memoria/#letture">memoria</a>, <a href="transformer/#letture">Transformer</a>, <a href="gpt/#letture">piccoli modelli</a>, <a href="scala/#letture">efficienza</a> e <a href="assistente/#letture">preferenze e recupero di fonti</a>.</p>`,
  ],
  licenza: [
    'Licenza e riuso',
    `<p>Ars Inferendi · © 2026 Marzio De Corato</p>
 <div class="licence"><strong>CC BY-NC-SA 4.0 Internazionale</strong><p>Creative Commons Attribuzione – NonCommerciale – CondividiAlloStessoModo</p></div>
 <p>La licenza copre testi, lezioni, esempi, esercizi, soluzioni, diagrammi, animazioni, documentazione, dati, pesi e codice originali del progetto. Puoi copiarli, condividerli e adattarli alle condizioni della licenza.</p>
 <h2>Le condizioni</h2><ul><li><strong>Attribuzione.</strong> Cita l’autore, conserva gli avvisi applicabili, indica la fonte e la licenza con un collegamento. Segnala le modifiche, comprese quelle già indicate, senza suggerire che l’autore approvi il tuo lavoro.</li><li><strong>Non commerciale.</strong> L’uso non deve avere come scopo prevalente un vantaggio commerciale o un compenso economico. Per usi commerciali coperti dai diritti esclusivi occorre un’autorizzazione separata.</li><li><strong>Condividi allo stesso modo.</strong> Se distribuisci un adattamento, applica la stessa licenza o una licenza compatibile ammessa da Creative Commons.</li></ul>
 <p>Non imporre ulteriori restrizioni legali o tecnologiche alle libertà della licenza. Restano valide le eccezioni di legge, le limitazioni e i diritti sui materiali di pubblico dominio.</p>
 <h2>Come citare il progetto</h2><p>Marzio De Corato (2026), <a href="https://github.com/marzione00/Ars_Inferendi"><em>Ars Inferendi</em></a>. Licenza <a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">CC BY-NC-SA 4.0</a>. Per un adattamento specifica anche quali parti hai modificato.</p>
 <h2>Testi della licenza</h2><p>Questa pagina è una sintesi. Consulta il <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.it">testo legale in italiano</a>, la <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it">scheda Creative Commons</a> o il <a href="LICENSE" download>testo integrale inglese</a>.</p>
 <h2>Materiali di terzi</h2><p>I libri indicati nella <a href="#fonti">bibliografia</a> conservano i propri diritti. Gli avvisi dei componenti di terzi sono conservati nei file della distribuzione. I caratteri sono distribuiti con la SIL Open Font License 1.1.</p><p><a href="assets/fonts/LICENZA-Chakra-Petch.txt">Chakra Petch</a> · <a href="assets/fonts/LICENZA-IBM-Plex-Sans.txt">IBM Plex Sans</a> · <a href="assets/fonts/LICENZA-IBM-Plex-Mono.txt">IBM Plex Mono</a></p>`,
  ],
  dati: [
    'Dati e riservatezza',
    `<p>I calcoli avvengono sul dispositivo. La frase digitata nel piccolo GPT viene elaborata nella pagina. Il sito non la invia a servizi esterni e non la salva fra i progressi. Le lezioni usano esempi inventati e non richiedono dati personali.</p><h2>Memoria locale</h2><p>Il browser conserva il tema, l’ultima lezione aperta e l’elenco degli esercizi risolti. Se la memoria locale non è disponibile puoi comunque esplorare il percorso.</p><p><button id="clear">Cancella i progressi</button> <span id="cleared" role="status"></span></p><h2>Collegamenti esterni</h2><p>Il gestore del sito riceve le normali richieste di accesso alle pagine. I siti esterni hanno le proprie informative. I caratteri e gli esperimenti sono inclusi nel progetto.</p>`,
  ],
};

export const pages = isEnglish ? englishPages : italianPages;
