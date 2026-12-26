// Il mese del trattato contiene una sola pioggia. L'indice 0 indica il primo giorno.
export const archiveDay = 12;
const days = 30;
const width = Math.ceil(Math.log2(days));
export function archiveCode(day) {
  if (!Number.isInteger(day) || day < 1 || day > days) throw new RangeError('day');
  return (day - 1).toString(2).padStart(width, '0');
}

// Condizionando sul totale di una pioggia, le trenta posizioni sono equiprobabili.
// Si contano solo i giorni reali. 11110 e 11111 non appartengono al calendario.
export function readArchive(day, length) {
  if (!Number.isInteger(length) || length < 0 || length > width) throw new RangeError('length');
  const prefix = archiveCode(day).slice(0, length);
  const candidates = Array.from({ length: days }, (_, i) => i + 1).filter((d) =>
    archiveCode(d).startsWith(prefix),
  );
  const allowed = candidates.filter((d) => d < 13).length;
  return {
    digits: prefix.padEnd(width, '·'),
    candidates,
    allowed,
    uncertainty: Math.log2(candidates.length),
  };
}
