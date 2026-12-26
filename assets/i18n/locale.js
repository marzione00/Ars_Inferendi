// La lingua appartiene alla pagina. In Node la lingua predefinita è l'italiano.
export const isEnglish = globalThis.document?.documentElement?.lang === 'en';
export const locale = isEnglish ? 'en-GB' : 'it-IT';
export const localize = (it, en) => (isEnglish ? en : it);
export const openingQuote = localize('«', '“');
export const closingQuote = localize('»', '”');
