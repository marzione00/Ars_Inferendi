import { links } from '../../assets/common/fonti.js';
import { localize as t } from '../../assets/i18n/locale.js';
import { escape } from '../../assets/solidi.js';
import { readings } from '../../assets/misure/letture.js';
import { experiments } from '../../assets/misure/indice.js';
import { routes } from '../../assets/misure/percorsi.js';

const guides = {
  pooling: {
    books: [8, 14, 32],
    ask: t(
      'Puoi buttare via quasi tutta l’immagine e rispondere ancora perfettamente?',
      'Can you discard most of an image and still answer perfectly?',
    ),
    story: t(
      'Un postino deve smistare dodici cartoline tra due cassette. Su sei il bordo è verticale, sulle altre orizzontale. Chi le ha disegnate ha variato anche la posizione e ha invertito il chiaro con lo scuro. Il postino vuole sapere in quale cassetta imbucarle. Un restauratore, invece, vuole l’originale. La stessa rete può bastare al primo e deludere il secondo.',
      'A postal worker sorts twelve postcards into two boxes. Six edges are vertical and six horizontal. The artist also moved the edge and reversed light and dark. The postal worker needs to know which box to use. A conservator wants the original back. The same network can satisfy one and disappoint the other.',
    ),
    task: t(
      'Al passo Gruppo cerca gli originali che si confondono con il numero 5. Confronta la finestra 1×1 con la 4×4, poi cambia soltanto la risposta del filtro.',
      'At Group, find the originals confused with number 5. Compare windows 1×1 and 4×4, then change only the filter response.',
    ),
    explain: t(
      'X identifica la cartolina, Y il suo orientamento e Z le due mappe prodotte dalla rete. Senza conoscere Z, scegliere una fra dodici costa log₂ 12 ≈ 3,585 bit. Con il valore assoluto e il massimo globale rimangono due firme, (1, 0) e (0, 1). Ognuna ammette sei originali. Restano log₂ 6 ≈ 2,585 bit da comunicare al restauratore. Il postino conosce già la risposta.',
      'X identifies the postcard, Y its orientation and Z the network’s pair of maps. Before seeing Z, choosing one of twelve costs log₂ 12 ≈ 3.585 bits. Absolute value and global maximum leave two signatures, (1, 0) and (0, 1). Each admits six originals. The conservator still needs log₂ 6 ≈ 2.585 bits. The postal worker already has the answer.',
    ),
    equation: 'H(X ∣ Z) = Σ_z (n_z / 12) log₂ n_z<br>I(Y; Z) = 1 − Σ_z (n_z / 12) H₂(v_z / n_z)',
    proof: t(
      'Raggruppa le immagini con la stessa firma z. Se sono n_z, di cui v_z verticali, la quota verticale vale v_z / n_z. H₂(p) è l’entropia di una scelta binaria con probabilità p e 1 − p. Pesa ogni gruppo per la sua massa. Ogni livello qui è deterministico, quindi I(X; Z) = H(Z). L’elaborazione successiva può solo unire gruppi, mai separare ingressi già confusi. Il conto è esatto per queste dodici immagini equiprobabili e questi filtri fissi.',
      'Group images by signature z. With n_z images including v_z vertical ones, the vertical fraction is v_z / n_z. H₂(p) is the binary entropy at probabilities p and 1 − p. Weight groups by their mass. Every layer here is deterministic, so I(X; Z) = H(Z). Later processing can only merge groups, never separate inputs already confused. This count is exact for these twelve equally likely images and fixed filters.',
    ),
    challenge: t(
      'Quale rete conserva più bit ma aiuta meno il postino?',
      'Which network keeps more bits but helps the postal worker less?',
    ),
    answer: t(
      'Con ReLU e massimo globale, (0, 0) riunisce i sei contrasti negativi. Gli altri due gruppi hanno tre membri ciascuno. L’uscita conserva 1,5 bit su X, ma solo 0,5 bit su Y. Il valore assoluto conserva un bit su X e tutto il bit su Y.',
      'With ReLU and global maximum, (0, 0) collects the six negative contrasts. Two other groups contain three each. The output keeps 1.5 bits about X but only 0.5 bits about Y. Absolute value keeps one bit about X and the entire bit about Y.',
    ),
  },
  ablazione: {
    books: [8, '15.4–15.5', 22],
    ref: [links.arxiv1706_03762, 'Vaswani et al. · Attention Is All You Need'],
    ask: t(
      'Se una testa guarda quasi solo «cane», è lei a far scegliere «abbaia»?',
      'If a head looks almost entirely at “cane”, does it make the model choose “abbaia”?',
    ),
    story: t(
      'Leggi «il cane del vicino». La testa all’ultima posizione assegna pesi ai posti già letti. Per capire se quel segnale conta, ripetiamo la stessa frase due volte, lasciando passare prima tutto il segnale e poi soltanto una frazione. Usiamo i pesi del piccolo GPT del capitolo successivo.',
      'Read “il cane del vicino” (the neighbour’s dog). A head at the last position assigns weights to the visible positions. To see whether its signal matters, run the same sentence twice, first letting everything through and then just a fraction. The weights come from the next chapter’s tiny Italian GPT.',
    ),
    task: t(
      'Confronta B1 · H1 e B2 · H2 sullo stesso prefisso. Muovi il guadagno fino a 1. Controlla se l’entropia al terzo passo cambia insieme alla previsione finale.',
      'Compare B1 · H1 and B2 · H2 on the same prefix. Move gain to 1. Check whether entropy in step three changes along with the final prediction.',
    ),
    explain: t(
      'Ci sono tre conti diversi. H(α) riguarda i cinque posti visibili, incluso l’inizio. H(P) riguarda i 26 possibili token successivi. La sorpresa S riguarda il solo verbo osservato. Nel primo esempio la testa B1 · H1 ha H(α) ≈ 0,277 bit. Spegnerla costa circa 1,51 bit in più su «abbaia». I due numeri rispondono a domande diverse.',
      'Keep three accounts separate. H(α) concerns the five visible positions including the start. H(P) concerns 26 possible next tokens. Surprise S concerns the observed verb alone. In the first example B1 · H1 has H(α) ≈ 0.277 bits. Turning it off adds about 1.51 bits to “abbaia”. The numbers answer different questions.',
    ),
    equation:
      'α = softmax(QKᵀ / √16 + M)<br>ΔS(y) = log₂ [P(y) / Q′(y)]<br>KL(P ∥ Q′) = Σ_y P(y) ΔS(y)',
    proof: t(
      'M impedisce di guardare a destra. Moltiplichiamo per il guadagno solo le sedici righe della proiezione di uscita associate alla testa scelta. Perciò il suo calcolo di α resta identico, ma i valori trasmessi e tutto il seguito possono cambiare. P è la previsione integra, Q′ quella modificata. Un singolo ΔS può essere negativo. La sua media sotto P è una KL non negativa. Questa prova misura sensibilità all’intervento su una frase. Non identifica una funzione universale della testa.',
      'M blocks looking ahead. Gain scales just the sixteen output projection rows belonging to the selected head. Its own α calculation stays identical, but transmitted values and downstream results can change. P is the intact prediction, Q′ the edited one. A single ΔS can be negative. Its average under P is a non-negative KL. The experiment measures sensitivity to an intervention on one sentence. It cannot identify a universal function for a head.',
    ),
    challenge: t(
      'Spegnere una testa può aiutare il verbo vero?',
      'Can switching off a head help the true verb?',
    ),
    answer: t(
      'Prova «i gatti dei vicini», blocco 2, testa 2, guadagno zero. ΔS è circa −0,0094 bit. La KL rimane positiva perché altre parole cambiano probabilità. Per valutare una rimozione permanente servirebbe un insieme di prova più ampio.',
      'Try “i gatti dei vicini”, block 2, head 2, gain zero. ΔS is about −0.0094 bits. KL stays positive because other words change probability. Judging permanent removal would require a larger test set.',
    ),
  },
  elbo: {
    books: [33, 6, '10, 21'],
    ref: [links.vae, 'Kingma & Welling · Auto-Encoding Variational Bayes'],
    ask: t(
      'Che cosa paga un VAE quando comprime una traccia?',
      'What does a VAE pay to compress a trace?',
    ),
    story: t(
      'Immagina di descrivere una moneta con una seconda moneta. Puoi copiarla quasi sempre, oppure lasciare la seconda del tutto indipendente. Più il codice rivela, più è facile ricostruire la prima. Sostituiamo il latente gaussiano del primo esperimento con un solo bit per poter enumerare ogni coppia.',
      'Describe a coin with a second coin. You could almost always copy it, or let the second be independent. The more the code reveals, the easier reconstruction becomes. Replace the first experiment’s Gaussian latent with one bit so we can enumerate every pair.',
    ),
    task: t(
      'Regola l’errore d del decoder finché la distanza dal costo di un bit scompare. Poi porta entrambi gli errori al 50%.',
      'Adjust decoder error d until the gap above one bit disappears. Then set both errors to 50%.',
    ),
    explain: t(
      'Il costo R misura la distanza media tra l’encoder q(z|x) e il prior p(z). Qui sia il prior sia la distribuzione aggregata dei codici sono equi. R coincide perciò con l’informazione mutua. Il costo D è la sorpresa media del dato sotto il decoder. Con e = 10% e d = 25%, nove volte su dieci paghi −log₂ 0,75 e una volta su dieci paghi due bit.',
      'Rate R measures mean divergence from encoder q(z|x) to prior p(z). Here both the prior and the aggregate code distribution are fair. R therefore equals mutual information. Distortion D is the average surprise of the data under the decoder. At e = 10% and d = 25%, nine times in ten you pay −log₂ 0.75 and once in ten you pay two bits.',
    ),
    equation:
      'R = 1 − H₂(e) · D = −(1−e) log₂(1−d) − e log₂ d<br>−ELBO = R + D = 1 + KL(Ber(e) ∥ Ber(d))',
    proof: t(
      'L’ELBO è un limite inferiore al logaritmo della probabilità del dato. Qui il modello genera X equo per ogni d, e Bayes dà al posteriore esatto probabilità d di disaccordo. Sottraendo H₂(e) da D ottieni la KL tra i due errori di Bernoulli. In generale R = I_q(X; Z) + KL(q(z) ∥ p(z)). La seconda parte si annulla qui per simmetria. Il costo è teorico, senza contare un formato di file.',
      'The ELBO is a lower bound on log evidence. Here the model generates fair X for every d, and Bayes gives the exact posterior a mismatch probability d. Subtract H₂(e) from D to get the KL between the two Bernoulli error laws. In general R = I_q(X; Z) + KL(q(z) ∥ p(z)). The second term vanishes here by symmetry. This is a theoretical cost without file formatting.',
    ),
    challenge: t(
      'Un limite esatto garantisce che il codice sia utile?',
      'Does a tight bound guarantee a useful code?',
    ),
    answer: t(
      'A 50% per entrambi, R = 0 e D = 1. Il limite è esatto eppure Z è indipendente da X. Anche al 10% per entrambi il totale è un bit, ma ora circa 0,531 bit passano nel codice.',
      'At 50% for both, R = 0 and D = 1. The bound is tight yet Z is independent of X. At 10% for both the total is also one bit, but now about 0.531 bits travel through the code.',
    ),
  },
  discriminatore: {
    books: [8, 6, 26],
    ref: [links.gan, 'Goodfellow et al. · Generative Adversarial Nets'],
    ask: t(
      'Puoi riconoscere una copia osservando soltanto la forma?',
      'Can you spot a copy just by looking at its shape?',
    ),
    story: t(
      'Su un tavolo arrivano pezzi da due atelier. Ogni singolo pezzo è plausibile. Eppure un falsario che produce quasi solo quadrati si tradisce. Chiamiamo C l’origine nascosta, reale o generata, e X la forma visibile. Il giudice conosce le frequenze esatte.',
      'Objects arrive from two workshops. Each one looks plausible. Yet a forger making almost exclusively squares leaves a clue. Let C be the hidden origin, real or generated, and X the visible shape. The judge knows the exact frequencies.',
    ),
    task: t(
      'Passa dal 50% al 100% di quadrati generati. Prima di aprire il passo Giudice prevedi che cosa rivela un cerchio e che cosa rivela un quadrato.',
      'Go from 50% to 100% generated squares. Before opening Judge, predict what a circle reveals and what a square reveals.',
    ),
    explain: t(
      'Su cento pezzi attesi con Q(□) = 90%, conta 25 quadrati veri e 45 falsi. Fra i 70 quadrati la quota vera è 25/70. Fra i 30 cerchi è 25/30. Prima di vedere un pezzo il giudice spende un bit sull’origine. Dopo spende in media circa 0,853 bit. La forma gli ha regalato circa 0,147 bit.',
      'Among a hundred expected items at Q(□) = 90%, count 25 real and 45 fake squares. Of the 70 squares, 25/70 are real. Of the 30 circles, 25/30 are real. Before seeing an item the judge spends one bit on origin. Afterwards the average is about 0.853 bits. Shape saves roughly 0.147 bits.',
    ),
    equation:
      'M = (P + Q)/2 · D*(x) = P(x)/(P(x)+Q(x))<br>I(C; X) = ½ KL(P ∥ M) + ½ KL(Q ∥ M) = JS(P,Q)',
    proof: t(
      'La forma, condizionata all’origine, segue P oppure Q. Senza l’etichetta segue M. La media del logaritmo del rapporto tra queste leggi dà la divergenza di Jensen–Shannon. Nell’ultima scena impostiamo q = σ(a). La derivata della JS rispetto ad a vale ½ q(1−q) log₂[q M(○)/((1−q) M(□))]. Aggiorniamo a di meno η volte questa derivata. È una discesa sull’obiettivo minimax con giudice ottimo, distinta dall’aggiornamento non saturante del primo esempio GAN.',
      'Shape conditional on origin follows P or Q. Without labels it follows M. Averaging the log ratio of these laws gives the Jensen–Shannon divergence. In the last scene let q = σ(a). The JS derivative with respect to a is ½ q(1−q) log₂[q M(○)/((1−q) M(□))]. Subtract η times this derivative from a. This descends the minimax objective with an optimal judge, distinct from the first GAN example’s non-saturating update.',
    ),
    challenge: t(
      'Se il generatore ignora i cerchi, il giudice è infallibile?',
      'If the generator ignores circles, is the judge infallible?',
    ),
    answer: t(
      'Un cerchio è certamente reale. Un quadrato è reale una volta su tre. Rimangono ¾ H₂(1/3) ≈ 0,689 bit di incertezza. Il generatore ha perso una modalità, ma le distribuzioni si sovrappongono ancora.',
      'A circle is certainly real. A square is real one time in three. Uncertainty of ¾ H₂(1/3) ≈ 0.689 bits remains. The generator lost a mode, but the distributions still overlap.',
    ),
  },
  inversa: {
    books: [9, 2, 25],
    ref: [
      links.arxiv2107_03006,
      'Austin et al. · Structured Denoising Diffusion Models in Discrete State-Spaces',
    ],
    ask: t(
      'Riavvolgere il rumore restituisce la fotografia di partenza?',
      'Does rewinding noise recover the starting picture?',
    ),
    story: t(
      'Pensa a una lampadina fotografata più volte. Fra due foto un interruttore può cambiarne lo stato. L’ultima foto è nitida, ma racconta sempre meno della prima. Qui conosciamo il processo e usiamo Bayes per ricostruire la distribuzione della foto precedente. Nei modelli di immagini questa distribuzione va appresa.',
      'Picture a lamp photographed repeatedly. A switch may flip it between shots. The last picture is sharp yet tells us less and less about the first. Here we know the process and use Bayes to recover the distribution of the previous shot. Image models must learn a reverse distribution.',
    ),
    task: t(
      'Osserva la memoria a 1, 6 e 20 passi. Nell’ultima scena fai scorrere u senza cambiare la probabilità di inversione. Individua il punto in cui cambia il predecessore.',
      'Inspect memory at 1, 6 and 20 steps. In the last scene move u with flip probability fixed. Locate where the predecessor changes.',
    ),
    explain: t(
      'Parti da cento lampadine, ottanta accese. Al primo passo con rumore al 10%, in media 72 restano accese e 2 si accendono. Di fronte a una luce accesa, la probabilità che lo fosse prima vale 72/74 ≈ 97,3%. Il canale in avanti è simmetrico. Quello inverso dipende dalla popolazione di partenza.',
      'Start with a hundred lamps, eighty on. After one step at 10% noise, on average 72 stay on and 2 turn on. Given an on lamp, the chance it was on before is 72/74 ≈ 97.3%. The forward channel is symmetric. The reverse one depends on the starting population.',
    ),
    equation: 'eₜ = [1 − (1−2e)ᵗ]/2 · pₜ = p₀(1−eₜ) + (1−p₀)eₜ<br>I(X₀; Xₜ) = H₂(pₜ) − H₂(eₜ)',
    proof: t(
      'La probabilità cumulata di disaccordo segue la ricorrenza eₜ₊₁ = e + (1−2e)eₜ. Sottrai 1/2 da entrambi i lati e ottieni una progressione geometrica. Dato X₀ resta soltanto il dubbio sull’inversione cumulata. Per invertire un passo moltiplica la probabilità precedente per la verosimiglianza della lettura e normalizza. Questa catena discreta isola il meccanismo della diffusione. Il modello gaussiano sopra usa un altro canale.',
      'Cumulative mismatch follows eₜ₊₁ = e + (1−2e)eₜ. Subtract 1/2 on both sides to get a geometric progression. Given X₀ the only uncertainty is the cumulative flip. To reverse a step multiply the previous probability by the likelihood of the observation and normalise. This discrete chain isolates the diffusion mechanism. The Gaussian model above uses another channel.',
    ),
    challenge: t(
      'Con rumore al 50%, cosa rimane della prima foto?',
      'At 50% noise what remains of the first picture?',
    ),
    answer: t(
      'Già al primo passo I = 0. Se inizialmente l’80% era acceso, anche dopo aver visto il pixel finale la probabilità iniziale resta 80%. Generare un nuovo esempio plausibile e identificare il singolo originale sono due compiti diversi.',
      'I = 0 after one step. If 80% started on, the initial probability stays at 80% even after seeing the last pixel. Generating a plausible example and identifying the individual original are different tasks.',
    ),
  },
  contesto: {
    books: ['4, 8', 15, 22],
    ask: t(
      'Se al modello resta soltanto «del vicino», quanto gli costa scegliere il verbo?',
      'If the model sees only “del vicino”, what does choosing the verb cost?',
    ),
    story: t(
      'Prova «il cane del vicino abbaia» e «i cani del vicino abbaiano». Copri il soggetto. Le ultime due parole visibili coincidono. Un lettore che riceve solo quelle non può adattare la previsione al numero del soggetto. Misuriamo il prezzo che paga il piccolo GPT sulle sue quattro frasi di test.',
      'Try “il cane del vicino abbaia” and “i cani del vicino abbaiano” (the neighbour’s dog barks or dogs bark). Cover the subject. The last two visible words coincide. A reader given only those cannot adapt the prediction to grammatical number. Measure the price paid by the tiny GPT on its four test sentences.',
    ),
    task: t(
      'Fissa il token 5 e lascia T = 1. Confronta cinque parole disponibili con due. Poi abbassa la temperatura. Controlla se una previsione più sicura costa meno sulla parola vera.',
      'Select token 5 at T = 1. Compare five available tokens with two. Then lower temperature. Does a more confident prediction cost less on the actual word?',
    ),
    explain: t(
      'Per valutare la frase riveliamo dopo ogni previsione la parola vera, anche quando il modello avrebbe scelto diversamente. Questo metodo si chiama teacher forcing. Nella prima frase con due token di storia, il modello prevede per sé circa 3,10 bit di sorpresa al verbo, ma su «abbaia» paga circa 7,37 bit. La prima è una media sulle sue ipotesi, la seconda il costo di un fatto osservato.',
      'To evaluate a sentence we reveal the true word after every prediction, even when the model would have chosen differently. This is teacher forcing. With two tokens of history in the first sentence the model expects about 3.10 bits of surprise at the verb but pays about 7.37 bits on “abbaia”. The first is a mean over its guesses and the second the cost of an observation.',
    ),
    equation: 'L = −(1/n) Σ_t log₂ Q(xₜ ∣ Bₜ) · PPL = 2ᴸ<br>H(Y ∣ B) − H(Y ∣ A, B) = I(Y; A ∣ B)',
    proof: t(
      'Bₜ è il contesto visibile al passo t. Chiama A la storia remota, B quella recente, Y il prossimo token. Con le vere distribuzioni, la riduzione media del costo è l’informazione mutua condizionata. Con un modello approssimato entrano anche le differenze di KL dai veri condizionali. Inoltre ogni taglio riavvia le posizioni. Il risultato su queste frasi è una differenza di perdita empirica, che può anche cambiare segno.',
      'Bₜ is the visible context at step t. Let A be distant history, B recent history and Y the next token. With true distributions the average cost reduction is conditional mutual information. Approximate models add differences in KL from the true conditionals. Each cut also resets positions. On these sentences the result is an empirical loss difference, which can even change sign.',
    ),
    challenge: t(
      'Quanto del sovraccosto della frase viene dal verbo?',
      'How much of the sentence penalty comes from the verb?',
    ),
    answer: t(
      'Nella prima frase a T = 1, la somma sale da circa 9,93 a 14,86 bit. Confronta la quinta coppia di barre con quella del punto. Il verbo costa circa 7,32 bit in più, il punto 0,89 in più. Sulla quarta parola però si risparmiano 3,28 bit. Il saldo è circa 4,93 bit.',
      'In the first sentence at T = 1 the sum rises from about 9.93 to 14.86 bits. Compare the fifth pair of bars with the full stop. The verb costs about 7.32 extra bits and the full stop 0.89 extra. But the fourth word saves 3.28 bits. The net increase is about 4.93 bits.',
    ),
  },
  bilancio: {
    books: [28, 6, 22],
    ask: t(
      'Quanto testo serve per ripagare un modello più preciso?',
      'How much text pays for a more precise model?',
    ),
    story: t(
      'Immagina che due archivi condividano il decoder tranne la matrice finale U. Prima invii U e poi un testo con le probabilità di quel modello. Una matrice più piccola viaggia una volta sola. Una previsione peggiore presenta il conto a ogni token.',
      'Imagine two archives sharing the decoder except for the final matrix U. First send U, then encode text with that model’s probabilities. A smaller matrix travels once. Worse prediction incurs a cost at every token.',
    ),
    task: t(
      'A due bit per peso confronta 10.000 e 60.000 token. Poi passa a quattro bit. Stima dove si incontrano i due costi totali.',
      'At two bits per weight compare 10,000 and 60,000 tokens. Then switch to four bits. Estimate where the total costs meet.',
    ),
    explain: t(
      'U contiene 832 pesi. In Float32 costa 26.624 bit. A due bit, con una scala da 32 bit, ne costa 1.696. Su 24 token di prova il modello ridotto paga circa 0,426 bit in più per token. La soglia stimata è quindi 24.928 diviso il sovraccosto medio, circa 58.600 token.',
      'U contains 832 weights. Float32 costs 26,624 bits. At two bits with a 32-bit scale it costs 1,696. Over 24 test tokens the reduced model pays about 0.426 extra bits per token. Divide 24,928 by that average penalty for an estimated threshold near 58,600 tokens.',
    ),
    equation: 'Lₜₒₜ = B(U) + N L · ΔL = Lᵦ − L₃₂<br>N* = [B(U₃₂) − B(Uᵦ)] / ΔL  (ΔL > 0)',
    proof: t(
      'È un confronto di descrizioni in due parti, nello spirito della minimum description length. Assumiamo precisione concordata, codici interi impacchettati e codifica ideale del testo. Le perdite sono misurate sul piccolo GPT. Il cursore N proietta quelle medie su un testo ipotetico. Non stiamo misurando la memoria occupata da JavaScript o le prestazioni di un LLM commerciale.',
      'This compares two-part descriptions in the spirit of minimum description length. Assume agreed precision, packed integer codes and ideal text coding. Losses are measured on the tiny GPT. The N slider projects these rates onto a hypothetical text. This does not measure JavaScript memory use or the performance of a commercial LLM.',
    ),
    challenge: t('Perché a tre bit manca la soglia?', 'Why is there no threshold at three bits?'),
    answer: t(
      'Su questo piccolo test il modello a tre bit risparmia anche sul testo, circa 0,015 bit per token. Entrambi i termini lo favoriscono. Per scegliere la precisione usa dati di validazione e verifica poi su un test indipendente.',
      'On this tiny test the three-bit model also saves about 0.015 bits per token on text. Both terms favour it. Select precision on validation data and check it on an independent test.',
    ),
  },
};

export const linksFor = (path) =>
  routes.filter(([page]) => page === path).map(([, id, , title]) => [id, title]);

function section([id, title], levels) {
  const g = guides[id],
    lab = experiments[id];
  const [, options, max, , initial] = lab.control;
  const trace = lab.run(Array.isArray(options) ? max : initial);
  const slide = trace.at(-1),
    i = routes.findIndex((r) => r[1] === id);
  const [, , label] = routes[i];
  const next = routes[(i + 1) % routes.length];
  return `<section id="${id}" class="deep-lab">
 <p class="eyebrow">${t('Misure in bit', 'Measurements in bits')} · 0${i + 1} / 07 · ${label}</p>
 <h2>${title}</h2><p><strong>${g.ask}</strong></p><p>${g.story}</p>
 <p class="prompt">${g.task}</p>
 <figure class="panel lab" data-deep="${id}">
 <div class="strip">${t('Esperimento', 'Experiment')} <span class="position"></span></div>
 <div class="deep-still"><p>${t('Esempio iniziale · ultimo passo', 'Default example · final step')}</p><svg role="img" aria-label="${escape(slide.name + ' · ' + slide.body).replaceAll('"', '&quot;')}" viewBox="0 0 520 230">${slide.diagram}</svg><p>${escape(slide.calc)}</p></div>
 <div class="playground js"></div>
 <figcaption class="js"><span>${t('Confronta i casi', 'Compare cases')}</span> <div class="tools">${lab.presets.map(([name]) => `<button type="button" data-preset>${escape(name)}</button>`).join('')}</div></figcaption>
 </figure>
 <details${levels ? ' data-depth="2"' : ''} open><summary>${t('Il conto a mano', 'Work it out by hand')}</summary><p>${g.explain}</p></details>
 <details${levels ? ' data-depth="3"' : ' open'}><summary>${t('Derivazione e limiti', 'Derivation and limits')}</summary><div class="eq">${g.equation}</div><p>${g.proof}</p></details>
 <details class="bit-note"><summary><span>${t('Prova tu', 'Your turn')}</span> ${g.challenge}</summary><p>${g.answer}</p></details>
 <p class="reading">${t('Principi', 'Principles')} · ${readings(g.books)}${g.ref ? `<br><a href="${g.ref[0]}">${escape(g.ref[1])}</a>` : ''}</p>
 <p><a href="../${next[0]}/#${next[1]}">${t('Prossima misura', 'Next measurement')} · ${next[2]} → ${next[3]}</a></p>
 </section>`;
}
/** Nelle pagine senza livelli di lettura, come i capitoli, i due conti sono aperti. */
export const sectionsFor = (path, levels = true) =>
  linksFor(path)
    .map((link) => section(link, levels))
    .join('\n');
