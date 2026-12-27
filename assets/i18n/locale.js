// La lingua appartiene alla pagina. In Node la lingua predefinita è l'italiano.
export const isEnglish = globalThis.document?.documentElement?.lang === 'en';
export const locale = isEnglish ? 'en-GB' : 'it-IT';
export const localize = (it, en) => (isEnglish ? en : it);
// In inglese l'unità si accorda con il numero che la precede. In «bit/token» resta un simbolo.
export const agree = (text) =>
  isEnglish && typeof text === 'string'
    ? text.replace(
        /(\d[\d.,]*|∞)([ \u00a0]+)(bit|token)s?\b(?!\/)/g,
        (_, number, space, unit) => number + space + unit + (number === '1' ? '' : 's'),
      )
    : text;
export const openingQuote = localize('«', '“');
export const closingQuote = localize('»', '”');
// I numeri negativi mostrati al lettore portano il segno meno tipografico. Uno zero arrotondato
// per difetto lo perde.
export const minus = (number) =>
  String(number)
    .replace(/^-(?=0(?:[.,]0+)?$)/, '')
    .replace(/^-/, '−');
// Al massimo k decimali, con i separatori della lingua.
export const number = (x, k) =>
  minus(Number(x.toFixed(k)).toLocaleString(locale, { maximumFractionDigits: k }));
