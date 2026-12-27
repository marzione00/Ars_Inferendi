import { symbol } from './pictures.js';
import { localize } from './i18n/locale.js';

// Gli indici negativi si contano a partire dalla fine della traccia.
const stage = (index, icon, it, en) => ({ index, icon, name: localize(it, en) });
const groups = {
  bit: [
    stage(0, 'drawers', 'Otto', 'Eight'),
    stage(1, 'choice', 'Quattro', 'Four'),
    stage(2, 'choice', 'Due', 'Two'),
    stage(3, 'lens', 'Chiave', 'Key'),
  ],
  entropia: [
    stage(0, 'coins', 'Lancio', 'Toss'),
    stage(1, 'readout', 'Sorpresa', 'Surprise'),
    stage(2, 'bars', 'Entropia', 'Entropy'),
  ],
  bayes: [
    stage(0, 'stack', 'Prove', 'Trials'),
    stage(1, 'lens', 'Scatti', 'Signals'),
    stage(2, 'bars', 'Quote', 'Shares'),
  ],
  compressione: [
    stage(0, 'signal', 'Bit 1', 'Bit 1'),
    stage(3, 'tokens', 'Bit 4', 'Bit 4'),
    stage(7, 'tokens', 'Bit 8', 'Bit 8'),
    stage(11, 'chip', 'Bit 12', 'Bit 12'),
  ],
  canale: [
    stage(0, 'stack', 'Copie', 'Copies'),
    stage(1, 'signal', 'Canale', 'Channel'),
    stage(2, 'choice', 'Voto', 'Vote'),
  ],
  mutua: [
    stage(0, 'gate', 'Motore', 'Engine'),
    stage(1, 'senses', 'Spia', 'Indicator'),
    stage(2, 'bars', 'Riduzione', 'Reduction'),
  ],
  regressione: [
    stage(0, 'dial', 'Sera 1', 'Evening 1'),
    stage(6, 'dial', 'Sera 2', 'Evening 2'),
    stage(12, 'dial', 'Sera 3', 'Evening 3'),
    stage(18, 'dial', 'Sera 4', 'Evening 4'),
  ],
  classificazione: [
    stage(0, 'coins', 'Inizio', 'Start'),
    stage(1, 'chip', 'Passo 1', 'Step 1'),
    stage(5, 'chip', 'Passo 5', 'Step 5'),
    stage(9, 'bars', 'Passo 9', 'Step 9'),
  ],
  alberi: [
    stage(0, 'table', 'Schede', 'Cards'),
    stage(1, 'choice', 'Soglia', 'Threshold'),
    stage(2, 'bars', 'Guadagno', 'Gain'),
  ],
  gruppi: [
    stage(0, 'table', 'Centri', 'Centres'),
    stage(1, 'cable', 'Schede', 'Cards'),
    stage(2, 'flow', 'Media', 'Mean'),
    stage(-1, 'lens', 'Stabilità', 'Stability'),
  ],
  oja: [
    stage(0, 'dial', 'Inizio', 'Start'),
    stage(1, 'chip', 'Marea 1', 'Tide 1'),
    stage(4, 'chip', 'Marea 4', 'Tide 4'),
    stage(8, 'chip', 'Marea 8', 'Tide 8'),
    stage(-1, 'lens', 'Marea 16', 'Tide 16'),
  ],
  corridoio: [
    stage(0, 'table', 'Partenza', 'Start'),
    stage(1, 'flow', 'Viaggio 1', 'Voyage 1'),
    stage(5, 'flow', 'Viaggio 5', 'Voyage 5'),
    stage(-1, 'lens', 'Viaggio 12', 'Voyage 12'),
  ],
  popolazione: [
    stage(0, 'table', 'Partenza', 'Start'),
    stage(1, 'flow', 'Gen. 10', 'Gen. 10'),
    stage(5, 'flow', 'Gen. 50', 'Gen. 50'),
    stage(-1, 'lens', 'Gen. 120', 'Gen. 120'),
  ],
  incrocio: [
    stage(0, 'table', 'Partenza', 'Start'),
    stage(3, 'flow', 'Gen. 6', 'Gen. 6'),
    stage(6, 'flow', 'Gen. 12', 'Gen. 12'),
    stage(-1, 'lens', 'Gen. 24', 'Gen. 24'),
  ],
  grafi: [
    stage(0, 'senses', 'Meteo', 'Weather'),
    stage(1, 'signal', 'Segnale', 'Signal'),
    stage(2, 'chip', 'Somma', 'Sum'),
    stage(3, 'bars', 'Stima', 'Estimate'),
  ],
  complessita: [
    stage(0, 'compare', 'Strategie', 'Strategies'),
    stage(1, 'chip', 'Costo', 'Cost'),
    stage(2, 'lens', 'Prova', 'Test'),
  ],
  rete: [
    stage(0, 'senses', 'Luce', 'Light'),
    stage(1, 'chip', 'Stadi', 'Stages'),
    stage(3, 'bars', 'Perdita', 'Loss'),
    stage(4, 'flow', 'Ritorno', 'Backward'),
    stage(6, 'gate', 'Nuovi pesi', 'New weights'),
  ],
  generazione: [
    stage(0, 'table', 'Taccuini', 'Notebooks'),
    stage(1, 'choice', 'Estrazione', 'Draw'),
    stage(-1, 'tokens', 'Striscia', 'Strip'),
  ],
  ngrammi: [
    stage(0, 'lens', 'Finestra', 'Window'),
    stage(1, 'books', 'Archivio', 'Archive'),
    stage(-1, 'table', 'Ultima riga', 'Last row'),
  ],
  smoothing: [
    stage(0, 'table', 'Conteggi', 'Counts'),
    stage(1, 'chip', 'Aggiunta', 'Add'),
    stage(2, 'bars', 'Quote', 'Shares'),
  ],
  bpe: [
    stage(0, 'tokens', 'Frase', 'Sentence'),
    stage(1, 'chip', 'Fusioni', 'Merges'),
    stage(-1, 'flow', 'Rilettura', 'Read back'),
  ],
  matrici: [
    stage(0, 'gate', 'Indice', 'Index'),
    stage(1, 'table', 'Riga 1', 'Row 1'),
    stage(2, 'table', 'Riga 2', 'Row 2'),
    stage(3, 'table', 'Riga 3', 'Row 3'),
  ],
  duplicati: [
    stage(0, 'books', 'Divisione', 'Split'),
    stage(1, 'table', 'Conteggi', 'Counts'),
    stage(2, 'compare', 'Costo', 'Cost'),
  ],
  perplessita: [
    stage(0, 'tokens', 'Inizio', 'Start'),
    stage(1, 'books', 'Contesto', 'Context'),
    stage(4, 'bars', 'Verbo', 'Verb'),
    stage(5, 'compare', 'Unità', 'Unit'),
  ],
  derivata: [
    stage(0, 'dial', 'Sinistra', 'Left'),
    stage(1, 'dial', 'Destra', 'Right'),
    stage(2, 'compare', 'Pendenze', 'Slopes'),
  ],
  xor: [
    stage(0, 'gate', 'Caso 1', 'Case 1'),
    stage(1, 'gate', 'Caso 2', 'Case 2'),
    stage(2, 'gate', 'Caso 3', 'Case 3'),
    stage(3, 'gate', 'Caso 4', 'Case 4'),
  ],
  mlp: [
    stage(0, 'gate', 'Ingresso', 'Input'),
    stage(1, 'table', 'Pesi', 'Weights'),
    stage(2, 'chip', 'ReLU', 'ReLU'),
    stage(3, 'readout', 'Uscita', 'Output'),
  ],
  softmax: [
    stage(0, 'table', 'Punteggi', 'Scores'),
    stage(1, 'chip', 'Esponenziali', 'Exponentials'),
    stage(2, 'bars', 'Quote', 'Shares'),
  ],
  ottimizzatori: [
    stage(0, 'table', 'Bersagli', 'Targets'),
    stage(1, 'flow', 'Gradiente', 'Gradient'),
    stage(2, 'gate', 'Peso', 'Weight'),
  ],
  vettori: [
    stage(0, 'table', 'Inizio', 'Start'),
    stage(1, 'chip', 'Passo 1', 'Step 1'),
    stage(5, 'network', 'Passo 5', 'Step 5'),
    stage(10, 'compare', 'Passo 10', 'Step 10'),
  ],
  rnn: [
    stage(0, 'tokens', 'Soggetto', 'Subject'),
    stage(1, 'memory', 'Passaggi', 'Steps'),
    stage(-1, 'readout', 'Stato finale', 'Final state'),
  ],
  bptt: [
    stage(0, 'memory', 'Inizio', 'Start'),
    stage(1, 'flow', 'Ritorno', 'Backward'),
    stage(6, 'bars', 'Sei passi', 'Six steps'),
    stage(7, 'gate', 'Limite', 'Limit'),
  ],
  lstm: [
    stage(0, 'memory', 'Memoria', 'Memory'),
    stage(1, 'gate', 'Passaggi', 'Steps'),
    stage(-1, 'readout', 'Uscita', 'Output'),
  ],
  gru: [
    stage(0, 'memory', 'Stato', 'State'),
    stage(1, 'gate', 'Passaggi', 'Steps'),
    stage(-1, 'compare', 'Confronto', 'Compare'),
  ],
  encoder: [
    stage(0, 'tokens', 'Nome', 'Noun'),
    stage(1, 'memory', 'Colore', 'Colour'),
    stage(2, 'chip', 'Aggettivo', 'Adjective'),
    stage(3, 'readout', 'Nome', 'Noun'),
  ],
  additiva: [
    stage(0, 'compare', 'Confronto', 'Compare'),
    stage(1, 'bars', 'Pesi', 'Weights'),
    stage(2, 'chip', 'Media', 'Mean'),
  ],
  qkv: [
    stage(0, 'tokens', 'Token', 'Token'),
    stage(1, 'chip', 'Query', 'Query'),
    stage(2, 'drawers', 'Chiave', 'Key'),
    stage(3, 'memory', 'Valore', 'Value'),
    stage(4, 'compare', 'Punti', 'Scores'),
  ],
  attenzione: [
    stage(0, 'dial', 'Scala', 'Scale'),
    stage(1, 'gate', 'Maschera', 'Mask'),
    stage(2, 'chip', 'Media 1', 'Mean 1'),
    stage(3, 'chip', 'Media 2', 'Mean 2'),
  ],
  causalita: [
    stage(0, 'memory', 'Uscita iniziale', 'Initial output'),
    stage(1, 'gate', 'Futuro modificato', 'Changed future'),
  ],
  teste: [
    stage(0, 'chip', 'Testa 1', 'Head 1'),
    stage(1, 'chip', 'Testa 2', 'Head 2'),
    stage(2, 'cable', 'Unione', 'Merge'),
    stage(3, 'bars', 'Test', 'Test'),
  ],
  blocco: [
    stage(0, 'tokens', 'Token', 'Token'),
    stage(2, 'network', 'Teste', 'Heads'),
    stage(3, 'cable', 'Somma 1', 'Sum 1'),
    stage(4, 'chip', 'Rete', 'Network'),
    stage(6, 'cable', 'Somma 2', 'Sum 2'),
  ],
  famiglie: [
    stage(0, 'table', 'Riga 1', 'Row 1'),
    stage(1, 'table', 'Riga 2', 'Row 2'),
    stage(2, 'table', 'Riga 3', 'Row 3'),
    stage(3, 'table', 'Riga 4', 'Row 4'),
  ],
  lessico: [
    stage(0, 'tokens', 'Testo', 'Text'),
    stage(1, 'drawers', 'Indici', 'Indices'),
    stage(2, 'readout', 'Lettura', 'Read'),
  ],
  bersagli: [
    stage(0, 'tokens', 'Inizio', 'Start'),
    stage(1, 'flow', 'Colonna 2', 'Column 2'),
    stage(-1, 'table', 'Fine', 'End'),
  ],
  forward: [
    stage(0, 'tokens', 'Token', 'Token'),
    stage(1, 'chip', 'Blocco 1', 'Block 1'),
    stage(2, 'chip', 'Blocco 2', 'Block 2'),
    stage(3, 'table', 'Norma', 'Norm'),
    stage(4, 'bars', 'Lessico', 'Vocabulary'),
  ],
  addestramento: [
    stage(0, 'table', 'Inizio', 'Start'),
    stage(1, 'chip', 'Passo 1', 'Step 1'),
    stage(3, 'chip', 'Passo 3', 'Step 3'),
    stage(5, 'compare', 'Passo 5', 'Step 5'),
  ],
  campionamento: [
    stage(0, 'bars', 'Pesi', 'Weights'),
    stage(1, 'dial', 'Regola', 'Rule'),
    stage(2, 'choice', 'Estrazione', 'Draw'),
  ],
  completa: [
    stage(0, 'compare', 'Confronto', 'Compare'),
    stage(1, 'tokens', 'Generazione', 'Generation'),
    stage(-1, 'readout', 'Fine', 'End'),
  ],
  dimensioni: [
    stage(0, 'table', 'Tabella', 'Table'),
    stage(1, 'cable', 'Attenzione', 'Attention'),
    stage(2, 'network', 'Rete', 'Network'),
    stage(3, 'chip', 'Lavoro', 'Compute'),
  ],
  rope: [
    stage(0, 'dial', 'Da 0', 'From 0'),
    stage(1, 'dial', 'Da 1', 'From 1'),
    stage(2, 'dial', 'Da 3', 'From 3'),
    stage(3, 'dial', 'Da 6', 'From 6'),
  ],
  cache: [
    stage(0, 'memory', 'Prefisso', 'Prefix'),
    stage(1, 'tokens', 'Token', 'Token'),
    stage(2, 'compare', 'Verifica', 'Check'),
  ],
  gqa: [
    stage(0, 'chip', 'Query 1', 'Query 1'),
    stage(2, 'chip', 'Query 3', 'Query 3'),
    stage(4, 'chip', 'Query 5', 'Query 5'),
    stage(6, 'chip', 'Query 7', 'Query 7'),
  ],
  esperti: [
    stage(0, 'tokens', 'Token 1', 'Token 1'),
    stage(2, 'network', 'Token 3', 'Token 3'),
    stage(4, 'network', 'Token 5', 'Token 5'),
    stage(5, 'readout', 'Token 6', 'Token 6'),
  ],
  quantizzazione: [
    stage(0, 'memory', 'Pesi', 'Weights'),
    stage(1, 'gate', 'Interi', 'Integers'),
    stage(2, 'flow', 'Ripristino', 'Restore'),
    stage(3, 'compare', 'Test', 'Test'),
  ],
  sft: [
    stage(0, 'gate', 'Maschera', 'Mask'),
    stage(1, 'chip', 'Modello', 'Model'),
    stage(2, 'flow', 'Correzioni', 'Updates'),
    stage(-1, 'bars', 'Esito', 'Outcome'),
  ],
  lora: [
    stage(0, 'memory', 'Base', 'Base'),
    stage(1, 'chip', 'Riduzione', 'Reduction'),
    stage(2, 'cable', 'Somma', 'Sum'),
  ],
  rlhf: [
    stage(0, 'choice', 'Preferenze', 'Preferences'),
    stage(1, 'bars', 'Ricompensa', 'Reward'),
    stage(2, 'compare', 'Bilancio', 'Balance'),
  ],
  dpo: [
    stage(0, 'memory', 'Riferimento', 'Reference'),
    stage(1, 'compare', 'Confronto', 'Compare'),
    stage(2, 'bars', 'Scelta', 'Choice'),
  ],
  rag: [
    stage(0, 'books', 'Archivio', 'Archive'),
    stage(1, 'tokens', 'Contesto', 'Context'),
    stage(2, 'lens', 'Verifica', 'Check'),
  ],
  verifica: [
    stage(0, 'readout', 'Testo', 'Text'),
    stage(1, 'books', 'Forma', 'Form'),
    stage(2, 'compare', 'Orario', 'Time'),
    stage(3, 'lens', 'Fonte', 'Source'),
    stage(4, 'choice', 'Esito', 'Outcome'),
  ],
  ieri: [
    stage(0, 'signal', 'Mattine', 'Mornings'),
    stage(1, 'bars', 'Legame', 'Bond'),
    stage(2, 'dial', 'Ampiezza', 'Spread'),
    stage(3, 'coins', 'Bit', 'Bits'),
  ],
  estranee: [
    stage(0, 'cable', 'Livelli', 'Levels'),
    stage(1, 'compare', 'Variazioni', 'Changes'),
    stage(2, 'bars', 'Confronto', 'Compare'),
  ],
  frazione: [
    stage(0, 'stack', 'Pesi', 'Weights'),
    stage(1, 'signal', 'Curva', 'Curve'),
    stage(2, 'lens', 'Lontano', 'Far back'),
    stage(3, 'bars', 'Media', 'Mean'),
  ],
  orizzonte: [
    stage(0, 'dial', 'Livello', 'Level'),
    stage(1, 'bars', 'Errore', 'Error'),
    stage(2, 'flow', 'Funziona', 'Works'),
    stage(3, 'signal', 'Bloccata', 'Stuck'),
  ],
  avanti: [
    stage(0, 'gate', 'Giorno 1', 'Day 1'),
    stage(3, 'signal', 'Giorno 4', 'Day 4'),
    stage(6, 'signal', 'Giorno 7', 'Day 7'),
    stage(9, 'gate', 'Giorno 10', 'Day 10'),
    stage(10, 'bars', 'Nastro', 'Tape'),
  ],
  indietro: [
    stage(0, 'tokens', 'Passato', 'Past'),
    stage(1, 'flow', 'Futuro', 'Future'),
    stage(2, 'compare', 'Unione', 'Union'),
    stage(3, 'bars', 'Nastro', 'Tape'),
  ],
  cammino: [
    stage(0, 'coins', 'Costi', 'Costs'),
    stage(1, 'flow', 'Storia', 'Story'),
    stage(2, 'choice', 'Giorni', 'Days'),
    stage(3, 'compare', 'Confronto', 'Compare'),
  ],
  regimi: [
    stage(0, 'signal', 'Livelli', 'Levels'),
    stage(1, 'choice', 'Anni', 'Years'),
    stage(2, 'flow', 'Passaggi', 'Changes'),
    stage(3, 'coins', 'Costo', 'Cost'),
  ],
  fusione: [
    stage(0, 'compare', 'Versioni', 'Versions'),
    stage(1, 'dial', 'Pesi', 'Weights'),
    stage(2, 'lens', 'Stima', 'Estimate'),
    stage(3, 'coins', 'Bit', 'Bits'),
  ],
  guadagno: [
    stage(0, 'signal', 'Letture', 'Readings'),
    stage(1, 'dial', 'Guadagno', 'Gain'),
    stage(2, 'memory', 'Memoria', 'Memory'),
    stage(3, 'lens', 'Stima', 'Estimate'),
  ],
  navetta: [
    stage(0, 'network', 'Misure', 'Readings'),
    stage(1, 'dial', 'Velocità', 'Speed'),
    stage(2, 'bars', 'Dubbio', 'Doubt'),
    stage(3, 'compare', 'Scarto', 'Deviation'),
  ],
  particelle: [
    stage(0, 'signal', 'Eco 1', 'Echo 1'),
    stage(1, 'signal', 'Eco 2', 'Echo 2'),
    stage(2, 'signal', 'Eco 3', 'Echo 3'),
    stage(3, 'signal', 'Eco 4', 'Echo 4'),
    stage(4, 'compare', 'Lati', 'Sides'),
  ],
  credenza: [
    stage(0, 'signal', 'Lampada', 'Lamp'),
    stage(1, 'dial', 'Credenza', 'Belief'),
    stage(2, 'bars', 'Costi', 'Costs'),
    stage(3, 'gate', 'Stufa', 'Stove'),
  ],
  parete: [
    stage(0, 'dial', 'Lettura', 'Reading'),
    stage(1, 'readout', 'Quaderno', 'Notebook'),
    stage(2, 'gate', 'Coperta', 'Blanket'),
    stage(3, 'compare', 'Confronto', 'Compare'),
  ],
  omeostasi: [
    stage(0, 'flow', 'Passaggi', 'Changes'),
    stage(1, 'signal', 'Settimane', 'Weeks'),
    stage(2, 'bars', 'Sorpresa', 'Surprise'),
  ],
  indizio: [
    stage(0, 'lens', 'Informazione', 'Information'),
    stage(1, 'coins', 'Preferenza', 'Preference'),
    stage(2, 'choice', 'Scelta', 'Choice'),
  ],
  almanacco: [
    stage(0, 'books', 'Informazione', 'Information'),
    stage(1, 'coins', 'Preferenza', 'Preference'),
    stage(2, 'bars', 'Curiosa', 'Curious'),
    stage(3, 'compare', 'Confronto', 'Compare'),
  ],
  abitudine: [
    stage(0, 'table', 'Partenza', 'Start'),
    stage(1, 'stack', 'Conto', 'Count'),
    stage(2, 'choice', 'Cambiamento', 'Change'),
    stage(3, 'readout', 'Ritorno', 'Return'),
  ],
};

export function stages(key, length) {
  const list = [];
  for (const { index, icon, name } of groups[key]) {
    const pos = index < 0 ? length + index : index;
    if (pos < 0 || pos >= length) continue;
    if (list.at(-1)?.pos === pos) list.pop();
    list.push({ pos, icon, name });
  }
  return list;
}
export function assembly(container, key, jump) {
  const nav = document.createElement('div');
  nav.className = 'assembly';
  nav.setAttribute('role', 'group');
  nav.setAttribute(
    'aria-label',
    localize('Vai a una fase dell’esperimento', 'Jump to an experiment stage'),
  );
  container.append(nav);
  let count = 0,
    steps = [];
  return (frames, pos) => {
    if (frames.length !== count) {
      count = frames.length;
      steps = Object.hasOwn(groups, key)
        ? stages(key, count)
        : frames.map((f, pos) => ({ pos, icon: f.icon ?? 'readout', name: f.short ?? f.name }));
      nav.replaceChildren(
        ...steps.map(({ pos: target, name, icon }) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.innerHTML = symbol(icon) + '<span>' + name + '</span>';
          button.onclick = () => jump(target);
          return button;
        }),
      );
    }
    const current = steps.findLastIndex((s) => s.pos <= pos);
    steps.forEach(({ pos: target, name }, i) => {
      const btn = nav.children[i];
      btn.title = localize('Passo ', 'Step ') + (target + 1) + ' · ' + frames[target].name;
      btn.setAttribute('aria-label', name + ' · ' + btn.title);
      if (i === current) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
      btn.classList.toggle('passed', i < current);
    });
  };
}
