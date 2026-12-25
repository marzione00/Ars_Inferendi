// La memoria locale può essere bloccata. La copia in memoria dura fino al ricaricamento.
export function createProgress(ids, getStorage = () => globalThis.localStorage) {
  const known = new Set(ids);
  const keys = { last: 'ars-inferendi-ultima', completed: 'ars-inferendi-risolti' };
  const maxLength = ids.join(',').length;
  function read(key) {
    try {
      const value = getStorage().getItem(key);
      if (typeof value === 'string' && value.length <= maxLength) return value;
    } catch {
      /* lettura privata o memoria disattivata */
    }
    return '';
  }
  function save(key, value) {
    try {
      getStorage().setItem(key, value);
    } catch {
      /* Rimane disponibile lo stato in memoria. */
    }
  }
  const candidate = read(keys.last);
  let last = known.has(candidate) ? candidate : '';
  const done = new Set(
    read(keys.completed)
      .split(',')
      .filter((id) => known.has(id)),
  );
  return {
    get last() {
      return last;
    },
    get size() {
      return done.size;
    },
    has: (id) => done.has(id),
    visit(id) {
      if (!known.has(id)) return;
      last = id;
      save(keys.last, id);
    },
    solve(id) {
      if (!known.has(id)) return;
      done.add(id);
      save(keys.completed, [...done].join(','));
    },
    reset() {
      last = '';
      done.clear();
      save(keys.last, '');
      save(keys.completed, '');
    },
  };
}
