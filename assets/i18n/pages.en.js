import { links } from '../common/fonti.js';
export const englishPages = {
  guida: [
    'How to study',
    `
  <p>Pencil and paper will do to begin with. Open <a href="informazione/">Information, surprise and entropy</a>, and use the labs to repeat the calculations with other data. The first is <a href="#bit">the key in a drawer</a>.</p>
  <h2>The interactive book</h2>
  <p>The <a href="#libro">contents</a> list the eighteen chapters in the order of the annals. The eight quick links at the top lead to eight places in the book. After the delegates put their question in the seventeenth chapter, <a href="curiosita/">the messenger</a> brings the journey to a close.</p>
  <p>In the chapters, proofs follow the statements they establish. In the notebooks, the Machine and Mathematica, open the boxes one at a time or choose a reading level. <strong>Intuitive</strong> leaves the problem and example in view. <strong>Mathematical</strong> adds the calculations. <strong>Advanced</strong> also opens the derivations. Select an underlined symbol to see what it means.</p>
  <p>Before the exercises each chapter gathers <a href="informazione/#teoria">the theory in brief</a>, that is the definitions, the formulas and the list of calculations and proofs, each with a link to its place in the text.</p>
  <p>Each chapter has four exercises with hints and worked solutions. Your answers stay on the page while you read. The separate labs save your progress in this browser.</p>
  <h2>Tools and notebooks</h2><p>Explore eight models in <a href="macchina/">the inference machine</a>. Review <a href="mathematica/">Mathematica</a> or open the <a href="glossario/">glossary</a>. The <a href="#quaderni">six notebooks</a> extend the book with seventeen more experiments.</p>
  <h2>From text to deep networks</h2>
  <p>Each stage of the <a href="#percorso">LLM track</a> has six experiments. Try <a href="gpt/#banco">writing a sentence</a>. The tiny model was trained on Italian text. Compare “il cane del vicino” (the neighbour’s dog) with “i cani del vicino” (the neighbour’s dogs). See what happens to the probabilities of “abbaia” (barks) and “abbaiano” (bark). Try again with two modifiers.</p>
  <h2>The labs</h2>
  <p>The <a href="#laboratori">labs page</a> arranges them by chapter. Each one opens with the section of the book that explains its theory. The green outline follows the current stage. Select a symbol to jump to it. In the <a href="#rete">neural network</a>, select <strong>Backward</strong> to trace an error back to the first neuron.</p>
  <ul><li><strong>Step</strong> shows one operation. <strong>Back</strong> restores the preceding state.</li>
  <li><strong>Play</strong> runs the sequence. Adjust the speed, pause or move the slider.</li>
  <li><strong>Try it</strong> suggests an experiment. Change the inputs and compare the same step in two situations. If the new experiment is shorter, the slider stops at its last step.</li></ul>
  <h2>A suggested route</h2>
  <p>The first three chapters explain what <a href="informazione/">bits</a> measure, how much a <a href="inferenza/">clue</a> is worth and how a <a href="compressione/">prediction</a> shortens a message. Models begin with <a href="apprendimento/">a line that learns from its errors</a>, then with <a href="generazione/">a neural network</a>. <a href="serie/">Measurements in time</a> begin from a cistern.</p>
  <p>Each exercise explains how to reach the answer. A tick marks a correct answer saved in this browser.</p>`,
  ],
  fonti: [
    'References',
    `
  <p>Ars Inferendi uses original lessons and drawings. The references in each lesson point to further reading.</p>
  <h2>Claude E. Shannon</h2><p><a href="${links.shannon1948}"><em>A Mathematical Theory of Communication</em></a>, Bell System Technical Journal, 1948. Sources, entropy and communication in the presence of noise.</p>
  <h2>David J. C. MacKay</h2><p><a href="${links.mackay}"><em>Information Theory, Inference, and Learning Algorithms</em></a>, Cambridge University Press, 2003. Chapters 2, 3 and 6 connect probability, inference and compression. Chapters 8–11 cover noisy channels. Chapters 28, 41 and 44 connect inference and learning.</p>
  <h2>Yury Polyanskiy and Yihong Wu</h2><p><a href="${links.polyanskiyWu}"><em>Information Theory: From Coding to Learning</em></a>. 2022 manuscript. Section 2.6 relates the local behaviour of divergence to the scale on the <a href="inferenza/#fisher-rao">Vesper-3 dial</a>. Section 3.5 covers sufficient statistics and chapter 13 connects sequential prediction with universal compression.</p>
 <h2>Kevin P. Murphy · Volume I</h2><p><a href="${links.murphy1}"><em>Probabilistic Machine Learning: An Introduction</em></a>, MIT Press, 2022. Start with sections 6.1–6.3, then turn to chapters 8, 10, 11, 13, 18 and 21 for the models.</p>
  <h2>Kevin P. Murphy · Volume II</h2><p><a href="${links.murphy2}"><em>Probabilistic Machine Learning: Advanced Topics</em></a>, MIT Press, 2023. Chapter 5 explores KL divergence, entropy and mutual information. Chapter 8 presents the Kalman filter, chapter 9 messages on graphs, chapter 13 particles, chapter 22 autoregressive models and chapter 29 hidden states.</p>
  <h2>Dario Floreano and Claudio Mattiussi</h2><p><a href="${links.floreano}"><em>Bio-Inspired Artificial Intelligence: Theories, Methods, and Technologies</em></a>, MIT Press, 2008. Section 1.16 compares analogue and digital signals, chapter 3 introduces neurons and networks, chapters 1 and 7 search by selection.</p>
  <h2>Thomas Parr, Giovanni Pezzulo and Karl J. Friston</h2><p><a href="${links.parr2022}"><em>Active Inference: The Free Energy Principle in Mind, Brain, and Behavior</em></a>, MIT Press, 2022. Chapters 2 and 3 present free energy, chapter 7 the maze with the cue, chapter 10 the relations with the other theories of decision.</p>
  <h2>Series, chains and filters</h2><p>The articles by Yule, Hurst, Rabiner, Kalman and the other authors of measurements in time are listed at the end of the chapters on the <a href="serie/#letture">cistern</a>, the <a href="catena/#letture">hidden chain</a> and the <a href="rotta/#letture">shuttle</a>.</p>
  <h2>Architectures and assistants</h2><p>Each chapter ends with links to original research. See <a href="testo/#letture">tokenisation</a>, <a href="strati/#letture">representations</a>, <a href="memoria/#letture">memory</a>, <a href="transformer/#letture">attention</a>, <a href="gpt/#letture">generation</a>, <a href="scala/#letture">scaling</a> and <a href="assistente/#letture">assistants</a>.</p>`,
  ],
  licenza: [
    'Licence and reuse',
    `
  <p>Ars Inferendi · © 2026 Marzio De Corato</p>
  <div class="licence"><strong>CC BY-NC-SA 4.0 International</strong><p>Creative Commons Attribution – NonCommercial – ShareAlike</p></div>
  <p>This licence covers the project’s original text, lessons, examples, exercises, solutions, diagrams, animations, documentation, data, weights and code. You may copy, share and adapt them under the licence terms.</p>
  <h2>Conditions</h2><ul><li><strong>Attribution.</strong> Credit the author, keep applicable notices, link to the source and licence and identify changes, including previous ones. Avoid implying endorsement.</li>
  <li><strong>NonCommercial.</strong> Use must not be primarily intended for commercial advantage or monetary compensation. Commercial uses covered by exclusive rights require separate permission.</li>
  <li><strong>ShareAlike.</strong> Distribute adaptations under the same licence or a compatible licence approved by Creative Commons.</li></ul>
  <p>Do not add legal or technological restrictions on the freedoms granted by the licence. Statutory exceptions, limitations and the status of public domain material remain unaffected.</p>
  <h2>How to cite this project</h2><p>Marzio De Corato (2026), <a href="https://github.com/marzione00/Ars_Inferendi"><em>Ars Inferendi</em></a>. Licensed under <a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en">CC BY-NC-SA 4.0</a>. For an adaptation, specify what you changed.</p>
  <h2>Licence texts</h2><p>This page is a summary. Read the <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en">legal code</a>, <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en">Creative Commons deed</a> or <a href="../LICENSE" download>full English text</a>.</p>
  <h2>Third-party material</h2><p>The books in the <a href="#fonti">references</a> retain their own rights. The distribution includes third-party notices. The fonts use the SIL Open Font License 1.1.</p><p><a href="../assets/fonts/LICENZA-Chakra-Petch.txt">Chakra Petch</a> · <a href="../assets/fonts/LICENZA-IBM-Plex-Sans.txt">IBM Plex Sans</a> · <a href="../assets/fonts/LICENZA-IBM-Plex-Mono.txt">IBM Plex Mono</a></p>`,
  ],
  dati: [
    'Data and privacy',
    `
  <p>Calculations run on your device. The tiny GPT processes what you type on this page. The site neither sends it to external services nor saves it with your progress. Alongside examples from Eidra, the lessons use published historical data. You can follow the course without entering personal data.</p>
  <h2>Local storage</h2><p>Your browser remembers the theme, last lab and completed exercises across both languages. You can still explore the site if storage is unavailable.</p>
  <p><button id="clear">Clear progress</button> <span id="cleared" role="status"></span></p>
  <h2>External links</h2><p>The hosting provider receives ordinary page requests. External sites have their own privacy policies. Fonts and experiments are included with the project.</p>`,
  ],
};
