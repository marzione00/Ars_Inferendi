import { localize as t } from '../../assets/i18n/locale.js';

export const links = {
  mackay: 'https://www.inference.org.uk/mackay/itila/book.html',
  mml: 'https://mml-book.github.io/',
  dl: 'https://www.deeplearningbook.org/contents/convnets.html',
  ae: 'https://www.deeplearningbook.org/contents/autoencoders.html',
  res: 'https://arxiv.org/abs/1512.03385',
  vae: 'https://arxiv.org/abs/1312.6114',
  gan: 'https://arxiv.org/abs/1406.2661',
  ddpm: 'https://arxiv.org/abs/2006.11239',
  q: 'https://www.gatsby.ucl.ac.uk/~dayan/papers/cjch.pdf',
  pg: 'https://spinningup.openai.com/en/latest/spinningup/rl_intro3.html',
  rl: 'https://arxiv.org/abs/2203.02155',
  forest: 'https://scikit-learn.org/stable/modules/ensemble.html',
  gauss: 'https://scikit-learn.org/stable/modules/mixture.html',
  shannon: 'https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf',
  chain: 'https://www.deeplearningbook.org/contents/mlp.html',
  svm: 'https://scikit-learn.org/stable/modules/svm.html',
  pca: 'https://scikit-learn.org/stable/modules/decomposition.html',
};

export const guides = {
  macchina: {
    ask: t(
      'Come cambia un peso dopo una giornata di pioggia?',
      'How does one rainy day change a weight?',
    ),
    lead: t(
      'Segui il segnale dai sensori fino alla previsione. Apri il diario e guarda l’errore tornare indietro. Puoi usare gli stessi comandi con otto modelli, da Bayes al piccolo GPT.',
      'Follow the signal from the sensors to a forecast. Open the diary and watch the error travel back. Use the same controls for eight models, from Bayes to the tiny GPT.',
    ),
    caption: ['x → h → p', '∇L → W′'],
    related: [
      ['informazione/#macchina', t('La macchina a un peso', 'The one-weight machine')],
      ['mathematica/#gradiente', t('Regola della catena', 'Chain rule')],
      ['gpt/#banco', t('Banco del GPT', 'GPT workbench')],
    ],
    sources: [
      [
        'chain',
        'Goodfellow, Bengio & Courville · 6',
        t(
          'Segui il grafo di calcolo e la regola della catena nella sezione sulla retropropagazione.',
          'Trace the computational graph and chain rule in the section on backpropagation.',
        ),
      ],
      [
        'mackay',
        'MacKay · 2, 39',
        t(
          'Confronta la sorpresa di un evento con la previsione di un singolo neurone.',
          'Compare the surprise of an event with the prediction of one neuron.',
        ),
      ],
    ],
  },
  mathematica: {
    ask: t(
      'Come si passa da un dato a una previsione?',
      'How does a measurement become a prediction?',
    ),
    lead: t(
      'Sei strumenti matematici da consultare mentre leggi il libro. Parti dalle palline in un’urna, segui la pendenza di una curva e torna alla pioggia del primo capitolo.',
      'Six mathematical tools to use alongside the book. Start with balls in an urn, follow the slope of a curve and return to the rainy days of chapter one.',
    ),
    caption: ['p → −log₂ p', 'w → w − η∇L'],
    related: [
      ['informazione/', t('La sorpresa', 'Surprise')],
      ['inferenza/', t('Il forno di Bayes', 'Bayes’ bakery')],
      ['macchina/#neuroni', t('I sei pesi', 'Six weights')],
    ],
    sources: [
      [
        'mml',
        'Deisenroth, Faisal & Ong · 2, 5–7',
        t(
          'Parti dai prodotti fra matrici. Poi confronta derivate, probabilità e ottimizzazione.',
          'Start with matrix products. Then compare derivatives, probability and optimization.',
        ),
      ],
      [
        'shannon',
        'Shannon · 1948, §6',
        t(
          'Ritrova il passaggio dalle scelte equiprobabili alla media pesata delle sorprese.',
          'Trace the step from equally likely choices to a weighted average of surprises.',
        ),
      ],
      [
        'mackay',
        'MacKay · 2–3',
        t(
          'Ripeti il calcolo predittivo cambiando la distribuzione iniziale.',
          'Repeat the predictive calculation with a different prior.',
        ),
      ],
    ],
  },
  confini: {
    ask: t('Quale frutto rischiamo di classificare male?', 'Which fruit might we misclassify?'),
    lead: t(
      'Torniamo al cesto del capitolo 6. Il righello ha un po’ di gioco. Puoi lasciare più spazio fra le classi, chiedere a più alberi o insegnare a un nuovo albero a correggere i precedenti.',
      'Return to the fruit basket in chapter 6. The ruler wobbles. You could leave more room between classes, consult several trees or teach a new tree to correct its predecessors.',
    ),
    caption: ['SVM · d', 'F → F + ηr'],
    related: [
      ['strutture/#guadagno', t('Guadagno di informazione', 'Information gain')],
      ['macchina/#alberi', t('Il primo albero', 'The first tree')],
      ['mathematica/#gradiente', t('Gradienti', 'Gradients')],
    ],
    sources: [
      [
        'mml',
        'Deisenroth, Faisal & Ong · 12',
        t(
          'Passa dalla soglia sul righello alla distanza da un iperpiano.',
          'Move from a ruler threshold to distance from a hyperplane.',
        ),
      ],
      [
        'forest',
        'scikit-learn · Ensembles',
        t(
          'Confronta la media delle probabilità nelle foreste con il voto discreto dell’esempio e studia la costruzione sequenziale nel boosting.',
          'Compare probability averaging in forests with our discrete votes and examine sequential fitting in boosting.',
        ),
      ],
      [
        'svm',
        'scikit-learn · SVM',
        t(
          'Leggi come si stimano le probabilità a partire dai punteggi.',
          'Read how probabilities are estimated from scores.',
        ),
      ],
    ],
  },
  proiezioni: {
    ask: t(
      'Che cosa perdi riducendo due misure a una?',
      'What gets lost when two measurements become one?',
    ),
    lead: t(
      'Un corriere tiene due registri. Nel primo descrive le dimensioni dei pacchi. Nel secondo registra la posizione delle case. Ridurre le coordinate dei pacchi e stimare il quartiere di ogni casa richiedono due idee diverse di somiglianza.',
      'A courier keeps two records. One describes parcel dimensions. The other records house locations. Reducing the parcel coordinates and estimating each house’s neighbourhood require two different notions of similarity.',
    ),
    caption: ['x → uᵀx', 'x → P(Z | x)'],
    related: [
      ['strutture/#centri', 'K-means'],
      ['macchina/#gruppi', t('Sposta i centri', 'Move the centres')],
      ['mathematica/#vettori', t('Vettori', 'Vectors')],
    ],
    sources: [
      [
        'mml',
        'Deisenroth, Faisal & Ong · 10–11',
        t(
          'Confronta la derivazione geometrica della PCA con il modello probabilistico delle miscele.',
          'Compare geometric PCA with the probabilistic mixture model.',
        ),
      ],
      [
        'pca',
        'scikit-learn · PCA',
        t(
          'Controlla come si centrano le variabili e si misura la varianza spiegata.',
          'Check feature centering and explained variance.',
        ),
      ],
      [
        'gauss',
        'scikit-learn · Gaussian mixtures',
        t(
          'Esplora la forma delle componenti al variare della covarianza.',
          'Explore how covariance changes component shapes.',
        ),
      ],
    ],
  },
  visione: {
    ask: t(
      'Come riconosci un bordo quando cambia posizione?',
      'How can you recognize an edge when it moves?',
    ),
    lead: t(
      'Osserva una finestra in controluce. Un filtro percorre l’immagine, un blocco residuo conserva una via diretta e un autoencoder prova a ricostruire la scena usando meno coordinate.',
      'Look at a backlit window. A filter travels across it, a residual block keeps a direct path and an autoencoder tries to rebuild the scene using fewer coordinates.',
    ),
    caption: ['[−1, +1]', 'x → z → x̂'],
    related: [
      ['strati/', t('Strati e rappresentazioni', 'Layers and representations')],
      ['memoria/#lstm', 'LSTM'],
      ['transformer/#blocco', t('Residui nel Transformer', 'Residuals in a Transformer')],
    ],
    sources: [
      [
        'dl',
        'Goodfellow, Bengio & Courville · 9',
        t(
          'Osserva come la condivisione dei pesi permette di riutilizzare uno stesso filtro.',
          'See how weight sharing lets one filter travel across an image.',
        ),
      ],
      [
        'res',
        'He et al. · ResNet, §3',
        t(
          'Segui il ramo identità nella figura del blocco residuo.',
          'Trace the identity branch in the residual block diagram.',
        ),
      ],
      [
        'ae',
        'Goodfellow, Bengio & Courville · 14',
        t(
          'Confronta un codice lineare ridotto con la PCA.',
          'Compare an undercomplete linear code with PCA.',
        ),
      ],
    ],
  },
  sintesi: {
    ask: t(
      'Come inventare una foglia che non hai mai visto?',
      'How can you draw a leaf you have never seen?',
    ),
    lead: t(
      'Un archivio di foglie suggerisce tre esperimenti. Estrai un codice, prova a convincere un discriminatore o stima il rumore. Isoliamo un calcolo scalare per metodo e chiediamo che cosa misura davvero il costo.',
      'A leaf collection suggests three experiments. Draw a code, try to convince a discriminator or estimate noise. We isolate one scalar calculation per method and ask what the cost really measures.',
    ),
    caption: ['q(z | x) → z', 'xₜ → x̂₀'],
    related: [
      ['visione/#autoencoder', 'Autoencoder'],
      ['compressione/', t('Codici e previsioni', 'Codes and predictions')],
      ['gpt/', t('Generazione di testo', 'Text generation')],
    ],
    sources: [
      [
        'vae',
        'Kingma & Welling · Auto-Encoding Variational Bayes',
        t(
          'Confronta la riparametrizzazione con la divergenza gaussiana in appendice.',
          'Compare reparameterization with the Gaussian divergence in the appendix.',
        ),
      ],
      [
        'gan',
        'Goodfellow et al. · Generative Adversarial Networks',
        t(
          'Distingui il gioco minimax dall’obiettivo alternativo del generatore.',
          'Distinguish the minimax game from the alternative generator objective.',
        ),
      ],
      [
        'ddpm',
        'Ho, Jain & Abbeel · DDPM',
        t(
          'Segui la formula marginale e confronta gli algoritmi di addestramento e campionamento.',
          'Trace the marginal formula and compare training and sampling algorithms.',
        ),
      ],
    ],
  },
  azioni: {
    ask: t(
      'Una consegna facile oggi vale una deviazione domani?',
      'Is an easy delivery today worth a detour tomorrow?',
    ),
    lead: t(
      'Un corriere riceve un premio a ogni consegna. Per scegliere la strada deve tenere conto del futuro. Confronta il valore di un’azione con la probabilità di sceglierla e segui il collegamento fino alle preferenze umane negli LLM.',
      'A courier earns a reward for each delivery. Choosing a route requires considering the future. Compare the value of an action with its selection probability and follow the connection to human preferences in language models.',
    ),
    caption: ['Q(s, a)', 'π(a | s)'],
    related: [
      ['assistente/#preferenze', 'RLHF'],
      ['assistente/#lora', 'LoRA'],
      ['scala/#esperti', 'Mixture of Experts'],
      ['scala/#posizione', 'RoPE'],
      ['scala/#cache', 'KV cache'],
    ],
    sources: [
      [
        'q',
        'Watkins & Dayan · Q-learning',
        t(
          'Confronta l’aggiornamento della tabella con le ipotesi necessarie per la convergenza.',
          'Compare the table update with the assumptions needed for convergence.',
        ),
      ],
      [
        'pg',
        'OpenAI · Policy Optimization',
        t(
          'Segui la derivazione del gradiente e la sottrazione di una baseline.',
          'Follow the gradient derivation and the subtraction of a baseline.',
        ),
      ],
      [
        'rl',
        'Ouyang et al. · InstructGPT',
        t(
          'Nella prima figura individua dimostrazioni, confronti e aggiornamento della politica.',
          'Locate demonstrations, comparisons and policy updates in the first figure.',
        ),
      ],
    ],
  },
};
