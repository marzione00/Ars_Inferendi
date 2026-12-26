import { mountInquiry } from './inferenza/banco.js';
import { experiments } from './misure/indice.js';
import { mountClues } from './common/clues.js';
import { zoom } from './diagrammi.js';
import { banco } from './percorso/banco.js';
import { reader } from './lettura.js';
import { attach, stop } from './player.js';

for (const el of document.querySelectorAll('.compare, .lab'))
  attach(el, el.dataset.deep ? experiments[el.dataset.deep] : undefined);
mountClues(document.getElementById('indizi'));
banco(document.getElementById('mini-gpt'));
zoom(document);
if (document.getElementById('fascicolo')) mountInquiry(stop);
reader(stop);
