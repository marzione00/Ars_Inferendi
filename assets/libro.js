import { mountClues } from './common/clues.js';
import { zoom } from './diagrammi.js';
import { banco } from './percorso/banco.js';
import { reader } from './lettura.js';
import { attach, stop } from './player.js';

for (const el of document.querySelectorAll('.compare, .lab')) attach(el);
mountClues(document.getElementById('indizi'));
banco(document.getElementById('mini-gpt'));
zoom(document);
reader(stop);
