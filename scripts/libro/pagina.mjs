import { localize as t } from '../../assets/i18n/locale.js';
import { escapeText } from '../../assets/common/diagram.js';

export const lang = t('it', 'en');
export const prefix = t('', 'en/');
const root = t('../', '../../'),
  assets = root + 'assets/';
const nav = [
  ['bit', 'Fondamenti', 'Foundations'],
  ['bayes', 'Inferenza', 'Inference'],
  ['canale', 'Canali', 'Channels'],
  ['regressione', 'Modelli', 'Models'],
  ['gruppi', 'Strutture', 'Structures'],
  ['ieri', 'Tempo', 'Time'],
  ['rete', 'Reti', 'Networks'],
  ['percorso', 'LLM', 'LLM'],
];
const location = {
  informazione: 'bit',
  inferenza: 'bayes',
  compressione: 'bayes',
  comunicazione: 'canale',
  apprendimento: 'regressione',
  strutture: 'gruppi',
  serie: 'ieri',
  catena: 'ieri',
  rotta: 'ieri',
  generazione: 'rete',
  curiosita: '',
};
// Capitoli, quaderni e glossario condividono la testata e differiscono per modulo e foglio di stile.
const kinds = {
  chapter: ['libro'],
  notebook: ['atlante/studio', 'atlante/studio'],
  glossary: ['glossario/glossario', 'glossario/glossario'],
};

export function header({ path, title }, intro, kind = 'chapter') {
  const first = path === 'informazione',
    special = t('', root + 'informazione/');
  const active = kind === 'chapter' ? (location[path] ?? 'percorso') : null;
  const [script, sheet] = kinds[kind];
  const styles = [
    ...['common/fonts', 'common/theme', 'common/signature', 'home/home', 'ars'].map(
      (s) => assets + s,
    ),
    first ? special + 'capitolo' : root + 'informazione/capitolo',
    first ? special + 'macchina' : assets + 'libro',
    ...(path === 'inferenza' ? [assets + 'inferenza/banco'] : []),
  ];
  const module = first ? special + 'capitolo' : assets + script;
  const it = root + path + '/',
    en = root + 'en/' + path + '/';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-src 'none'; worker-src 'none'">
  <meta name="referrer" content="no-referrer">
  <link rel="alternate" hreflang="it" href="${it}">
  <link rel="alternate" hreflang="en" href="${en}">
  <script defer src="${assets}common/language.js"></script>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeText(title)} · Ars Inferendi</title>
  <meta name="description" content="${escapeText(intro).replaceAll('"', '&quot;')}">
  <meta name="theme-color" content="#0c0b09">
  <meta name="author" content="Marzio De Corato">
  <link rel="icon" href="${assets}images/mark.svg" type="image/svg+xml">
  <link rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">
  <script src="${assets}common/theme.js"></script>
  ${styles.map((href) => `<link rel="stylesheet" href="${href}.css">`).join('\n  ')}
  <script defer src="${assets}common/background.js"></script>
  <script type="module" src="${module}.js"></script>
${sheet ? `  <link rel="stylesheet" href="${assets}${sheet}.css">\n` : ''}</head>
<body id="inizio">
<a class="skip" href="#lettura">${t('Vai al testo', 'Skip to text')}</a>
<header class="top">
  <a class="brand" href="../#inizio"><img src="${assets}images/mark.svg" alt="" width="32" height="32"><span>Ars <strong>Inferendi</strong></span></a>
  <nav class="languages" aria-label="${t('Laboratori', 'Labs')}">
    ${nav.map(([key, i, e]) => `<a href="../#${key}"${active === key ? ' aria-current="location"' : ''}>${t(i, e)}</a>`).join('')}
  </nav>
  <nav class="locale" aria-label="${t('Lingua', 'Language')}">
    <a lang="it" hreflang="it" href="${it}" aria-label="Italiano"${t(' aria-current="page"', '')}>IT</a>
    <a lang="en" hreflang="en" href="${en}" aria-label="English"${t('', ' aria-current="page"')}>EN</a>
  </nav>
  <a class="tongue" href="../#guida">${t('Guida', 'Guide')}</a><button class="quiet js" id="theme">${t('Tema chiaro', 'Light theme')}</button>
</header>
<div id="avance" aria-hidden="true"></div>
<main class="page">`;
}
export const prefs = `<div class="prefs js">
        <label for="depth">${t('Livello di lettura', 'Reading level')}</label>
        <select id="depth">
          <option value="1">${t('Intuitivo', 'Intuitive')}</option>
          <option value="2" selected>${t('Matematico', 'Mathematical')}</option>
          <option value="3">${t('Avanzato', 'Advanced')}</option>
        </select>
        <p id="depth-note"></p>
        <button id="print">${t('Stampa la pagina', 'Print this page')}</button>
      </div>`;
export const footer = `<footer class="signature"><div>
  <p><strong>Marzio De Corato</strong> · ${t('Licenza', 'Licence')} <a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.${lang}">CC BY-NC-SA 4.0</a></p>
  <nav aria-label="${t('Informazioni sul sito', 'About the site')}"><a href="../glossario/">${t('Glossario', 'Glossary')}</a><a href="../#licenza">${t('Licenza e riuso', 'Licence and reuse')}</a><a href="../#fonti">${t('Bibliografia', 'References')}</a><a href="../#dati">${t('Dati e riservatezza', 'Data and privacy')}</a><a href="https://github.com/marzione00/Ars_Inferendi">${t('Codice del sito', 'Source code')}</a></nav>
</div></footer>
</body>
</html>
`;
