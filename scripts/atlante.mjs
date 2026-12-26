import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import assert from 'node:assert/strict';

const check = process.argv.includes('--check');
const lang = process.argv[2];
if (!['it', 'en'].includes(lang)) {
  for (const locale of ['it', 'en'])
    execFileSync(
      process.execPath,
      [fileURLToPath(import.meta.url), locale, ...(check ? ['--check'] : [])],
      { stdio: 'inherit' },
    );
} else {
  globalThis.document = { documentElement: { lang } };
  const { annotate } = await import('./atlante/capitoli.mjs');
  annotate(check);
  const { volumes } = await import('../assets/atlante/indice.js');
  const { renderPage } = await import('./atlante/render.mjs');
  for (const [i, volume] of volumes.entries()) {
    for (const [file, source] of Object.entries(renderPage(volume, i))) {
      if (check)
        assert.ok(readFileSync(file, 'utf8') === source, 'Rigenera con npm run atlante · ' + file);
      else {
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, source);
      }
    }
  }
  console.log(lang + ' · ' + volumes.length + ' pagine e tavole');
}
