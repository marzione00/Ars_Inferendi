import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Una revisione comune alle due lingue e a tutti i moduli, comprese le
// dipendenze indirette. L'ordine di lettura non deve dipendere dal filesystem.
export function resourceRevision() {
  const hash = createHash('sha256');
  for (const dir of [
    'assets',
    'informazione',
    'content/chapters',
    'content/theory',
    'scripts/figure',
    'scripts/glossario',
    'scripts/libro',
  ]) {
    const files = readdirSync(dir, { recursive: true }).filter((name) =>
      /\.(?:m?js|css|html|md)$/.test(name),
    );
    for (const name of files.sort()) {
      hash.update(dir + '/' + name.replaceAll('\\', '/') + '\0');
      hash.update(readFileSync(join(dir, name))).update('\0');
    }
  }
  hash.update(readFileSync('scripts/tavole.mjs'));
  return hash.digest('hex').slice(0, 16);
}

// I nomi su disco restano stabili. Solo gli URL locali ricevono la revisione.
// Anche il collegamento alla tavola a piena pagina deve aprire lo stesso SVG.
export function versionResources(file, source, revision) {
  if (file.endsWith('.html')) {
    return source.replace(
      /(?:\bsrc="[\w./-]+\.js|\bhref="[\w./-]+\.css|\b(?:href|src)="(?:fig-[a-z-]+|voce-[a-z0-9-]+|paesaggio|tavola)\.svg)(?=")/g,
      '$&?v=' + revision,
    );
  }
  if (file.endsWith('.js')) {
    return source.replace(
      /\b(?:from|import)\s*['"]\.\.?\/[\w./-]+\.js(?=['"])/g,
      '$&?v=' + revision,
    );
  }
  return source;
}
