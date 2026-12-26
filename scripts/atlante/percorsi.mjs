import { localize as t } from '../../assets/i18n/locale.js';

export { links } from '../../assets/common/fonti.js';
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
      ['inferenza/', t('Il relè di Helion-9', 'The Helion-9 relay')],
      ['macchina/#neuroni', t('I sei pesi', 'Six weights')],
    ],
    sources: [
      [
        'mml',
        'Deisenroth, Faisal & Ong · 2, 5–7',
        t(
          'Parti dai prodotti fra matrici. Poi confronta derivate, probabilità e ottimizzazione.',
          'Start with matrix products. Then compare derivatives, probability and optimisation.',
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
};
